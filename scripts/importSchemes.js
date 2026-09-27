import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Load .env.local BEFORE importing firebaseAdmin.js
dotenv.config({
  path: path.resolve(process.cwd(), ".env.local"),
});

// IMPORTANT: dynamic import so firebaseAdmin.js sees the environment variables
const { adminDb } = await import("../src/lib/firebaseAdmin.js");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputPath = path.join(__dirname, "../data/cleanedSchemesWithEligibility.json");

const rawData = fs.readFileSync(inputPath, "utf-8");
const schemes = JSON.parse(rawData);

console.log(`Loaded ${schemes.length} schemes.`);

// Optional test limit
const limitArg = process.argv.find((arg) =>
  arg.startsWith("--limit=")
);

let schemesToImport = schemes;

if (limitArg) {
  const limit = Number(limitArg.split("=")[1]);

  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("Invalid --limit value.");
  }

  schemesToImport = schemes.slice(0, limit);

  console.log(
    `Test mode: importing ${schemesToImport.length} schemes.`
  );
}

function validateScheme(scheme, index) {
  const requiredFields = [
    "id",
    "name",
    "slug",
    "eligibilityText",
  ];

  for (const field of requiredFields) {
    if (!scheme[field]) {
      throw new Error(
        `Scheme at index ${index} is missing required field: ${field}`
      );
    }
  }
}

const BATCH_SIZE = 400;

let importedCount = 0;

for (let i = 0; i < schemesToImport.length; i += BATCH_SIZE) {
  const chunk = schemesToImport.slice(i, i + BATCH_SIZE);

  const batch = adminDb.batch();

  for (const scheme of chunk) {
    validateScheme(scheme, i);

    const schemeRef = adminDb
      .collection("schemes")
      .doc(scheme.id);

    const schemeData = {
      id: scheme.id,
      name: scheme.name,
      slug: scheme.slug,

      description: scheme.description || "",
      benefits: scheme.benefits || "",

      eligibilityText: scheme.eligibilityText || "",
      eligibility: scheme.eligibility || {},

      application: scheme.application || "",

      documents: scheme.documents || [],

      level: scheme.level || "",

      categories: scheme.categories || [],
      tags: scheme.tags || [],

      source: scheme.source || {
        name: "Kaggle - Indian Government Schemes",
        originalSource: "myScheme",
        datasetUrl:
          "https://www.kaggle.com/datasets/jainamgada45/indian-government-schemes",
      },

      status: "active",

      importMetadata: {
        sourceType: "dataset",
        importedAt: new Date().toISOString(),
      },
    };

    batch.set(schemeRef, schemeData, {
      merge: true,
    });
  }

  await batch.commit();

  importedCount += chunk.length;

  console.log(
    `Imported ${importedCount}/${schemesToImport.length} schemes...`
  );
}

console.log("\nImport completed successfully.");
console.log(`Total schemes imported: ${importedCount}`);
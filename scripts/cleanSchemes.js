const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");



const INPUT_FILE = path.join(
  __dirname,
  "../data/updated_data.csv"
);

const OUTPUT_FILE = path.join(
  __dirname,
  "../data/cleanedSchemes.json"
);


function cleanText(value) {
  if (value === undefined || value === null) {
    return "";
  }

  return String(value)
    .replace(/^\uFEFF/, "")
    .replace(/\uFEFF/g, "")
    .replace(/\u200B/g, "")
    .replace(/\u200C/g, "")
    .replace(/\u200D/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function toArray(value) {
  const cleaned = cleanText(value);

  if (!cleaned) {
    return [];
  }

  return cleaned
    .split(",")
    .map(item => cleanText(item))
    .filter(item => item.length > 0);
}

function createId(slug, index) {
  const cleanedSlug = cleanText(slug);

  if (cleanedSlug) {
    return cleanedSlug
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-");
  }

  return `scheme-${index + 1}`;
}

function removeDuplicates(array) {
  return [...new Set(array)];
}

const schemes = [];

console.log("Starting scheme dataset cleaning...");
console.log(`Reading: ${INPUT_FILE}`);

fs.createReadStream(INPUT_FILE)
  .pipe(csv())
  .on("data", row => {
    schemes.push(row);
  })

  .on("end", () => {
    console.log(`\nRaw records found: ${schemes.length}`);

    const cleanedSchemes = [];
    const seenSlugs = new Set();

    let duplicateCount = 0;
    let invalidCount = 0;
    schemes.forEach((scheme, index) => {

      const name = cleanText(scheme.scheme_name);
      const slug = cleanText(scheme.slug);

      if (!name || !slug) {
        invalidCount++;

        console.log(
          `Skipping invalid record at row ${index + 2}`
        );

        return;
      }

      const normalizedSlug = slug.toLowerCase();

      if (seenSlugs.has(normalizedSlug)) {
        duplicateCount++;

        console.log(
          `Duplicate found: ${name} (${slug})`
        );

        return;
      }

      seenSlugs.add(normalizedSlug);


      const cleanedScheme = {

        id: createId(slug, index),

        name: name,
        slug: slug,

        description: cleanText(
          scheme.details
        ),
        benefits: cleanText(
          scheme.benefits
        ),
        eligibilityText: cleanText(
          scheme.eligibility
        ),
        eligibility: {},

        application: cleanText(
          scheme.application
        ),

        // Documents
        documents: toArray(
          scheme.documents
        ),

        // Central / State
        level: cleanText(
          scheme.level
        ),

        // Categories
        categories: removeDuplicates(
          toArray(
            scheme.schemeCategory
          )
        ),

        // Search tags
        tags: removeDuplicates(
          toArray(
            scheme.tags
          )
        ),

        // Dataset provenance
        source: {
          name: "Kaggle - Indian Government Schemes",
          originalSource: "myScheme"
        }
      };


      // ----------------------------------------------
      // Additional validation
      // ----------------------------------------------

      if (!cleanedScheme.description) {
        console.log(
          `Warning: Missing description - ${name}`
        );
      }

      if (!cleanedScheme.eligibilityText) {
        console.log(
          `Warning: Missing eligibility - ${name}`
        );
      }

      if (!cleanedScheme.benefits) {
        console.log(
          `Warning: Missing benefits - ${name}`
        );
      }


      cleanedSchemes.push(
        cleanedScheme
      );
    });


    // --------------------------------------------------
    // Write JSON
    // --------------------------------------------------

    fs.writeFileSync(
      OUTPUT_FILE,
      JSON.stringify(
        cleanedSchemes,
        null,
        2
      ),
      "utf-8"
    );


    // --------------------------------------------------
    // Summary
    // --------------------------------------------------

    console.log("\n=================================");
    console.log("DATA CLEANING COMPLETE");
    console.log("=================================");

    console.log(
      `Raw records:       ${schemes.length}`
    );

    console.log(
      `Clean records:     ${cleanedSchemes.length}`
    );

    console.log(
      `Duplicates:        ${duplicateCount}`
    );

    console.log(
      `Invalid records:   ${invalidCount}`
    );

    console.log(
      `Output file:       ${OUTPUT_FILE}`
    );

    console.log("=================================\n");
  })

  .on("error", error => {
    console.error(
      "\nError while reading CSV:"
    );

    console.error(error);
  });


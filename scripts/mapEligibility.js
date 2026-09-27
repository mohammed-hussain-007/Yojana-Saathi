import fs from "fs";
import path from "path";

const inputPath = path.resolve(
  process.cwd(),
  "data",
  "cleanedSchemes.json"
);

const outputPath = path.resolve(
  process.cwd(),
  "data",
  "cleanedSchemesWithEligibility.json"
);

const reviewPath = path.resolve(
  process.cwd(),
  "data",
  "eligibilityReview.json"
);

function normalizeText(value) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value)
    .replace(/\s+/g, " ")
    .trim();
}

function cleanNumber(value) {
  if (value === null || value === undefined) {
    return null;
  }

  const number = Number(
    String(value)
      .replace(/₹/g, "")
      .replace(/Rs\.?/gi, "")
      .replace(/INR/gi, "")
      .replace(/,/g, "")
      .trim()
  );

  return Number.isFinite(number) ? number : null;
}

function addUnique(array, value) {
  if (!array.includes(value)) {
    array.push(value);
  }
}

/*
|--------------------------------------------------------------------------
| AGE
|--------------------------------------------------------------------------
*/

function extractAge(text, eligibility) {
  const normalized = text.toLowerCase();

  let match = normalized.match(
    /(?:age|aged|between)\s*(?:of\s*)?(\d{1,3})\s*(?:to|-|–|—)\s*(\d{1,3})/
  );

  if (match) {
    const min = Number(match[1]);
    const max = Number(match[2]);

    if (min >= 0 && max >= min && max <= 120) {
      eligibility.age = {
        min,
        max,
      };
    }

    return;
  }

  match = normalized.match(
    /(?:minimum|min\.?|at least)\s*(?:age\s*)?(\d{1,3})/
  );

  if (match) {
    const min = Number(match[1]);

    if (min >= 0 && min <= 120) {
      eligibility.age = {
        min,
        max: null,
      };
    }
  }

  match = normalized.match(
    /(?:maximum|max\.?|up to|below|under|less than)\s*(?:age\s*)?(\d{1,3})/
  );

  if (match) {
    const max = Number(match[1]);

    if (max >= 0 && max <= 120) {
      eligibility.age = {
        ...(eligibility.age || {}),
        min: eligibility.age?.min ?? null,
        max,
      };
    }
  }
}

/*
|--------------------------------------------------------------------------
| INCOME
|--------------------------------------------------------------------------
*/

function extractIncome(text, eligibility) {
  const normalized = text
    .toLowerCase()
    .replace(/₹\s*/g, "₹")
    .replace(/rs\.?\s*/gi, "₹");

  /*
   * Examples:
   * annual income below ₹2,50,000
   * family income less than Rs. 250000
   * income up to 300000
   */

  const amountPattern =
    "(?:₹\\s*)?(\\d[\\d,]*(?:\\.\\d+)?)\\s*(lakh|lakhs|lac|lacs|crore|crores)?";

  let match = normalized.match(
    new RegExp(
      `(?:annual|yearly|family|household)?\\s*income[^₹\\d]{0,40}(?:below|under|less than|not more than|up to|maximum|max)\\s*${amountPattern}`,
      "i"
    )
  );

  if (match) {
    const amount = convertIndianAmount(match[1], match[2]);

    if (amount !== null) {
      eligibility.annualIncome = {
        min: eligibility.annualIncome?.min ?? null,
        max: amount,
      };

      return;
    }
  }

  match = normalized.match(
    new RegExp(
      `(?:annual|yearly|family|household)?\\s*income[^₹\\d]{0,40}(?:above|over|more than|minimum|min)\\s*${amountPattern}`,
      "i"
    )
  );

  if (match) {
    const amount = convertIndianAmount(match[1], match[2]);

    if (amount !== null) {
      eligibility.annualIncome = {
        min: amount,
        max: eligibility.annualIncome?.max ?? null,
      };
    }
  }
}

function convertIndianAmount(value, unit) {
  const number = cleanNumber(value);

  if (number === null) {
    return null;
  }

  const normalizedUnit = String(unit || "").toLowerCase();

  if (
    normalizedUnit === "lakh" ||
    normalizedUnit === "lakhs" ||
    normalizedUnit === "lac" ||
    normalizedUnit === "lacs"
  ) {
    return number * 100000;
  }

  if (
    normalizedUnit === "crore" ||
    normalizedUnit === "crores"
  ) {
    return number * 10000000;
  }

  return number;
}

/*
|--------------------------------------------------------------------------
| GENDER
|--------------------------------------------------------------------------
*/

function extractGender(text, eligibility) {
  const normalized = text.toLowerCase();
  const values = [];

  if (
    /\b(women|woman|female|girl|girls|lady|ladies)\b/i.test(
      normalized
    )
  ) {
    addUnique(values, "female");
  }

  if (
    /\b(men|man|male|boy|boys)\b/i.test(
      normalized
    )
  ) {
    addUnique(values, "male");
  }

  if (
    /\b(all genders|both genders|irrespective of gender)\b/i.test(
      normalized
    )
  ) {
    return;
  }

  if (values.length > 0) {
    eligibility.gender = values;
  }
}

/*
|--------------------------------------------------------------------------
| CATEGORY
|--------------------------------------------------------------------------
*/

function extractCategory(text, eligibility) {
  const normalized = text.toLowerCase();
  const values = [];

  if (/\b(scheduled caste|sc)\b/i.test(normalized)) {
    addUnique(values, "SC");
  }

  if (/\b(scheduled tribe|st)\b/i.test(normalized)) {
    addUnique(values, "ST");
  }

  if (
    /\b(other backward classes|other backward class|obc)\b/i.test(
      normalized
    )
  ) {
    addUnique(values, "OBC");
  }

  if (
    /\b(economically weaker section|economically weaker sections|ews)\b/i.test(
      normalized
    )
  ) {
    addUnique(values, "EWS");
  }

  if (/\b(general category|general)\b/i.test(normalized)) {
    addUnique(values, "General");
  }

  if (values.length > 0) {
    eligibility.category = values;
  }
}

/*
|--------------------------------------------------------------------------
| DISABILITY
|--------------------------------------------------------------------------
*/

function extractDisability(text, eligibility) {
  const normalized = text.toLowerCase();

  if (
    /\b(persons?|people|applicants?)\s+with\s+disabilit/i.test(
      normalized
    ) ||
    /\bdisabled persons?\b/i.test(normalized) ||
    /\bpersons? with benchmark disabilit/i.test(normalized)
  ) {
    eligibility.disablityStatus = true;
    return;
  }

  if (
    /\b(non[-\s]?disabled|without disabilit)/i.test(
      normalized
    )
  ) {
    eligibility.disablityStatus = false;
  }
}

/*
|--------------------------------------------------------------------------
| STATE
|--------------------------------------------------------------------------
*/

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

function extractState(text, eligibility) {
  const values = [];

  for (const state of INDIAN_STATES) {
    if (
      text.toLowerCase().includes(
        state.toLowerCase()
      )
    ) {
      addUnique(values, state);
    }
  }

  if (values.length > 0) {
    eligibility.state = values;
  }
}

/*
|--------------------------------------------------------------------------
| OCCUPATION
|--------------------------------------------------------------------------
*/

function extractOccupation(text, eligibility) {
  const normalized = text.toLowerCase();
  const values = [];

  const occupationRules = [
    {
      value: "Farmer",
      patterns: [
        /\bfarmers?\b/,
        /\bagriculturists?\b/,
        /\bcultivators?\b/,
      ],
    },
    {
      value: "Student",
      patterns: [
        /\bstudents?\b/,
        /\bscholar\b/,
        /\bscholars\b/,
      ],
    },
    {
      value: "Self-employed",
      patterns: [
        /\bself[-\s]?employed\b/,
      ],
    },
    {
      value: "Entrepreneur",
      patterns: [
        /\bentrepreneurs?\b/,
        /\bstart[-\s]?ups?\b/,
      ],
    },
    {
      value: "Worker",
      patterns: [
        /\bworkers?\b/,
        /\blabou?rs?\b/,
      ],
    },
    {
      value: "Fisher",
      patterns: [
        /\bfishermen\b/,
        /\bfisherfolk\b/,
        /\bfisheries workers?\b/,
      ],
    },
  ];

  for (const rule of occupationRules) {
    for (const pattern of rule.patterns) {
      if (pattern.test(normalized)) {
        addUnique(values, rule.value);
        break;
      }
    }
  }

  if (values.length > 0) {
    eligibility.occupation = values;
  }
}

/*
|--------------------------------------------------------------------------
| EDUCATION
|--------------------------------------------------------------------------
*/

function extractEducation(text, eligibility) {
  const normalized = text.toLowerCase();

  const values = [];

  if (
    /\bgraduate\b|\bgraduation\b|\bbachelor/i.test(
      normalized
    )
  ) {
    addUnique(values, "Graduate");
  }

  if (
    /\bpost[-\s]?graduate\b|\bmaster'?s\b/i.test(
      normalized
    )
  ) {
    addUnique(values, "Post Graduate");
  }

  if (
    /\b12th\b|\bhigher secondary\b|\bintermediate\b/i.test(
      normalized
    )
  ) {
    addUnique(values, "12th");
  }

  if (
    /\b10th\b|\bsecondary school\b/i.test(
      normalized
    )
  ) {
    addUnique(values, "10th");
  }

  if (values.length > 0) {
    eligibility.educationLevel = values;
  }
}

/*
|--------------------------------------------------------------------------
| MAIN MAPPER
|--------------------------------------------------------------------------
*/

function mapEligibility(scheme) {
  const textParts = [
    scheme.eligibilityText,
    scheme.description,
    scheme.name,
  ];

  const text = normalizeText(
    textParts.filter(Boolean).join(" ")
  );

  const eligibility = {};
  const warnings = [];

  if (!text) {
    warnings.push(
      "No eligibility text or description available."
    );

    return {
      eligibility: null,
      warnings,
    };
  }

  extractAge(text, eligibility);
  extractIncome(text, eligibility);
  extractGender(text, eligibility);
  extractCategory(text, eligibility);
  extractDisability(text, eligibility);
  extractState(text, eligibility);
  extractOccupation(text, eligibility);
  extractEducation(text, eligibility);

  if (Object.keys(eligibility).length === 0) {
    warnings.push(
      "No structured eligibility criteria could be confidently extracted."
    );
  }

  /*
   * We intentionally do not mark ambiguous schemes as
   * universally eligible.
   */

  return {
    eligibility:
      Object.keys(eligibility).length > 0
        ? eligibility
        : null,
    warnings,
  };
}

/*
|--------------------------------------------------------------------------
| PROCESS DATASET
|--------------------------------------------------------------------------
*/

function main() {
  if (!fs.existsSync(inputPath)) {
    throw new Error(
      `Input file not found: ${inputPath}`
    );
  }

  const raw = fs.readFileSync(
    inputPath,
    "utf-8"
  );

  const schemes = JSON.parse(raw);

  if (!Array.isArray(schemes)) {
    throw new Error(
      "cleanedSchemes.json must contain an array."
    );
  }

  const reviewItems = [];

  let mappedCount = 0;
  let unmappedCount = 0;

  const processedSchemes = schemes.map(
    (scheme, index) => {
      const result = mapEligibility(scheme);

      if (result.eligibility) {
        mappedCount++;
      } else {
        unmappedCount++;

        reviewItems.push({
          index,
          id: scheme.id ?? null,
          name: scheme.name ?? null,
          eligibilityText:
            scheme.eligibilityText ?? null,
          warnings: result.warnings,
        });
      }

      return {
        ...scheme,
        eligibility: result.eligibility,
        eligibilityMapping: {
          status: result.eligibility
            ? "mapped"
            : "manual_review",
          warnings: result.warnings,
        },
      };
    }
  );

  fs.writeFileSync(
    outputPath,
    JSON.stringify(
      processedSchemes,
      null,
      2
    ),
    "utf-8"
  );

  fs.writeFileSync(
    reviewPath,
    JSON.stringify(
      reviewItems,
      null,
      2
    ),
    "utf-8"
  );

  console.log("");
  console.log("======================================");
  console.log("Eligibility Mapping Complete");
  console.log("======================================");
  console.log(`Total schemes: ${schemes.length}`);
  console.log(`Mapped: ${mappedCount}`);
  console.log(`Manual review: ${unmappedCount}`);
  console.log("");
  console.log(
    `Output: ${outputPath}`
  );
  console.log(
    `Review: ${reviewPath}`
  );
  console.log("======================================");
}

main();
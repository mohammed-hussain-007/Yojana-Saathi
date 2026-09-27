
import { checkEligibility } from "../src/lib/eligibility.js";

const profile = {
  dateOfBirth: "2002-01-15",
  annualIncome: 150000,
  gender: "Female",
  state: "Maharashtra",
  district: "Pune",
  category: "General",
  occupation: "Student",
  employmentStatus: "Unemployed",
  maritalStatus: "Single",
  educationLevel: "Graduate",
  residenceType: "Urban",
  disablityStatus: false,
};


const scheme = {
  id: "test-scheme",

  name: "Test Scholarship",

  status: "active",

  eligibility: {
    age: {
      min: 18,
      max: 30,
    },

    annualIncome: {
      max: 250000,
    },

    gender: [
      "Female",
    ],

    state: [
      "Maharashtra",
    ],

    category: [
      "General",
    ],

    occupation: [
      "Student",
    ],
  },
};


const result =
  checkEligibility(
    profile,
    scheme
  );


console.log(
  JSON.stringify(
    result,
    null,
    2
  )
);


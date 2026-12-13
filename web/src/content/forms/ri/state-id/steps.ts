import { defineSteps } from "#lib/forms/defineForm";
import { q } from "#lib/forms/questions";
import { isValidUsPhoneNumber } from "#lib/utils/usPhoneNumber";

/** Feet and inches separated by a slash, such as 5/9. */
const HEIGHT_PATTERN = /^\d+\/\d+$/;

// Every user-facing string below is the DMV PDF's own label, only recased,
// until the wording is rewritten by hand.
export default defineSteps([
  {
    id: "transaction-type",
    title: "Transaction type", // TODO: rewrite wording by hand
    // TODO: hand-write a hint that Update is the usual choice when changing a name or gender marker on an existing ID
    description:
      "TODO: hand-write a hint that Update is the usual choice when changing a name or gender marker on an existing ID",
    questions: [
      q.radioGroup("realIdChoice", {
        label: "Real ID credential opt-in/opt out box", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          realId: "Real ID credential",
          // TODO: rewrite wording by hand
          nonRealId: "Non Real ID credential",
        },
      }),
      q.radioGroup("credentialType", {
        label: "Transaction type", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          license: "License",
          // TODO: rewrite wording by hand
          identificationCard: "Identification card",
          // TODO: rewrite wording by hand
          permit: "Permit",
        },
      }),
      // The LI-1 has one row of actions for licenses and identification cards,
      // with an out-of-state box, and another for permits, without one.
      q.radioGroup("licenseAction", {
        when: (data) =>
          data.credentialType === "license" ||
          data.credentialType === "identificationCard",
        label: "License / identification card", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          new: "New",
          // TODO: rewrite wording by hand
          renew: "Renew",
          // TODO: rewrite wording by hand
          duplicate: "Duplicate",
          // TODO: rewrite wording by hand
          outOfState: "Out-of-state",
          // TODO: rewrite wording by hand
          update: "Update",
        },
      }),
      q.shortText("licenseUpdateDescription", {
        when: (data) =>
          data.credentialType !== "permit" && data.licenseAction === "update",
        label: "Update", // TODO: rewrite wording by hand
      }),
      q.radioGroup("permitAction", {
        when: (data) => data.credentialType === "permit",
        label: "Permit", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          new: "New",
          // TODO: rewrite wording by hand
          renew: "Renew",
          // TODO: rewrite wording by hand
          duplicate: "Duplicate",
          // TODO: rewrite wording by hand
          update: "Update",
        },
      }),
      q.shortText("permitUpdateDescription", {
        when: (data) =>
          data.credentialType === "permit" && data.permitAction === "update",
        label: "Update", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "applicant-information",
    title: "Applicant's information", // TODO: rewrite wording by hand
    questions: [
      q.name("newName"),
      q.shortText("suffix", {
        label: "Suffix", // TODO: rewrite wording by hand
      }),
      q.memorableDate("dateOfBirth", {
        label: "Date of birth", // TODO: rewrite wording by hand
      }),
      q.radioGroup("newGender", {
        label: "Gender", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          Male: "M",
          // TODO: rewrite wording by hand
          Female: "F",
          // TODO: rewrite wording by hand
          X: "X",
        },
      }),
      q.shortText("socialSecurityNumber", {
        label: "Social Security number", // TODO: rewrite wording by hand
      }),
      q.shortText("existingLicenseNumber", {
        label: "RI driver's license # / R.I. ID # / permit #", // TODO: rewrite wording by hand
      }),
      q.email("email", {
        label: "Email address", // TODO: rewrite wording by hand
      }),
      q.phone("phoneNumber", {
        label: "Telephone", // TODO: rewrite wording by hand
        validate: (value) =>
          value === "" || isValidUsPhoneNumber(value)
            ? null
            : "Enter a 10-digit US phone number.", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "address",
    title: "Street address", // TODO: rewrite wording by hand
    questions: [
      q.address("residence", { address2: true }),
      q.checkbox("isMailingAddressDifferentFromResidence", {
        label: "Mailing address (if different from residence)", // TODO: rewrite wording by hand
      }),
      q.subsection([q.address("mailing", { address2: true })], {
        when: (data) => data.isMailingAddressDifferentFromResidence === true,
        title: "Mailing address (if different from residence)", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "military",
    title: "Active military", // TODO: rewrite wording by hand
    questions: [
      q.yesNo("isActiveMilitary", {
        label: "Active military", // TODO: rewrite wording by hand
      }),
      q.yesNo("isDisabledVeteran", {
        label: "100% disabled veteran", // TODO: rewrite wording by hand
      }),
      q.yesNo("hasVeteranDesignation", {
        label: "Veteran designation", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "place-of-birth",
    title: "Place of birth", // TODO: rewrite wording by hand
    questions: [
      q.comboBox("birthplaceCountry", {
        label: "Country", // TODO: rewrite wording by hand
        placeholder: "Select a country",
      }),
      q.comboBox("birthplaceState", {
        when: (data) => data.birthplaceCountry === "US",
        label: "State / province", // TODO: rewrite wording by hand
        placeholder: "Select a state",
      }),
      q.shortText("birthplaceCity", {
        label: "City", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "physical-information",
    title: "Physical information", // TODO: rewrite wording by hand
    questions: [
      q.shortText("height", {
        label: "Height: ft./in.", // TODO: rewrite wording by hand
        validate: (value) =>
          value === "" || HEIGHT_PATTERN.test(value)
            ? null
            : "Enter feet and inches separated by a slash, such as 5/9.", // TODO: rewrite wording by hand
      }),
      q.shortText("weight", {
        label: "Weight: lbs.", // TODO: rewrite wording by hand
      }),
      q.radioGroup("eyeColor", {
        label: "Eye color", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          brown: "Brown",
          // TODO: rewrite wording by hand
          green: "Green",
          // TODO: rewrite wording by hand
          gray: "Gray",
          // TODO: rewrite wording by hand
          dichromatic: "Dichromatic",
          // TODO: rewrite wording by hand
          blue: "Blue",
          // TODO: rewrite wording by hand
          pink: "Pink",
          // TODO: rewrite wording by hand
          hazel: "Hazel",
        },
      }),
      q.radioGroup("hairColor", {
        label: "Hair color", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          black: "Black",
          // TODO: rewrite wording by hand
          brown: "Brown",
          // TODO: rewrite wording by hand
          white: "White",
          // TODO: rewrite wording by hand
          bald: "Bald",
          // TODO: rewrite wording by hand
          blonde: "Blonde",
          // TODO: rewrite wording by hand
          red: "Red",
          // TODO: rewrite wording by hand
          gray: "Gray",
        },
      }),
    ],
  },
  {
    id: "general-questions",
    title: "General questions", // TODO: rewrite wording by hand
    questions: [
      q.yesNo("isUsCitizen", {
        label: "Are you a U.S. citizen?", // TODO: rewrite wording by hand
      }),
      q.subsection(
        [
          q.shortText("immigrationDocumentNumber", {
            label:
              "Passport / employment authorization / resident alien card #", // TODO: rewrite wording by hand
          }),
        ],
        { when: (data) => data.isUsCitizen === false },
      ),
      q.yesNo("isOrganDonor", {
        label:
          "Do you want to register (or continue to be registered) as an Organ and Tissue Donor?", // TODO: rewrite wording by hand
      }),
      q.checkbox("shouldNotUseInformationForVoterRegistration", {
        label: "Do not use my information for voter registration", // TODO: rewrite wording by hand
      }),
      q.shortText("politicalParty", {
        label: "Party", // TODO: rewrite wording by hand
      }),
      q.yesNo("isWearingContactsOrGlasses", {
        label: "Do you wear contacts/glasses for driving?", // TODO: rewrite wording by hand
      }),
    ],
  },
]);

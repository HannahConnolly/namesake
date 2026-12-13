import { defineSteps } from "#lib/forms/defineForm";
import { q } from "#lib/forms/questions";
import { isValidUsPhoneNumber } from "#lib/utils/usPhoneNumber";

/** Feet and inches separated by a slash, such as 5/9. */
const HEIGHT_PATTERN = /^\d+\/\d+$/;

// Every user-facing string below is the DMV PDF's own label, used verbatim
// until the wording is rewritten by hand.
export default defineSteps([
  {
    id: "applicant-information",
    title: "APPLICANT'S INFORMATION", // TODO: rewrite wording by hand
    questions: [
      q.name("newName"),
      q.memorableDate("dateOfBirth", {
        label: "DATE OF BIRTH", // TODO: rewrite wording by hand
      }),
      q.radioGroup("newGender", {
        label: "GENDER", // TODO: rewrite wording by hand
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
        label: "SOCIAL SECURITY NUMBER", // TODO: rewrite wording by hand
      }),
      q.shortText("existingLicenseNumber", {
        label: "RI DRIVER'S LICENSE # / R.I. ID # / PERMIT #", // TODO: rewrite wording by hand
      }),
      q.email("email", {
        label: "EMAIL ADDRESS", // TODO: rewrite wording by hand
      }),
      q.phone("phoneNumber", {
        label: "TELEPHONE", // TODO: rewrite wording by hand
        validate: (value) =>
          value === "" || isValidUsPhoneNumber(value)
            ? null
            : "Enter a 10-digit US phone number.", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "address",
    title: "STREET ADDRESS", // TODO: rewrite wording by hand
    questions: [
      q.address("residence", { address2: true }),
      q.checkbox("isMailingAddressDifferentFromResidence", {
        label: "MAILING ADDRESS (IF DIFFERENT FROM RESIDENCE)", // TODO: rewrite wording by hand
      }),
      q.subsection([q.address("mailing", { address2: true })], {
        when: (data) => data.isMailingAddressDifferentFromResidence === true,
        title: "MAILING ADDRESS (IF DIFFERENT FROM RESIDENCE)", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "military",
    title: "ACTIVE MILITARY", // TODO: rewrite wording by hand
    questions: [
      q.yesNo("isActiveMilitary", {
        label: "ACTIVE MILITARY", // TODO: rewrite wording by hand
      }),
      q.yesNo("isDisabledVeteran", {
        label: "100% DISABLED VETERAN", // TODO: rewrite wording by hand
      }),
      q.yesNo("hasVeteranDesignation", {
        label: "VETERAN DESIGNATION", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "place-of-birth",
    title: "PLACE OF BIRTH", // TODO: rewrite wording by hand
    questions: [
      q.comboBox("birthplaceCountry", {
        label: "COUNTRY", // TODO: rewrite wording by hand
        placeholder: "Select a country",
      }),
      q.comboBox("birthplaceState", {
        when: (data) => data.birthplaceCountry === "US",
        label: "STATE / PROVINCE", // TODO: rewrite wording by hand
        placeholder: "Select a state",
      }),
      q.shortText("birthplaceCity", {
        label: "CITY", // TODO: rewrite wording by hand
      }),
    ],
  },
  {
    id: "physical-information",
    title: "PHYSICAL INFORMATION", // TODO: rewrite wording by hand
    questions: [
      q.shortText("height", {
        label: "HEIGHT: FT./IN.", // TODO: rewrite wording by hand
        validate: (value) =>
          value === "" || HEIGHT_PATTERN.test(value)
            ? null
            : "Enter feet and inches separated by a slash, such as 5/9.", // TODO: rewrite wording by hand
      }),
      q.shortText("weight", {
        label: "WEIGHT: LBS.", // TODO: rewrite wording by hand
      }),
      q.radioGroup("eyeColor", {
        label: "EYE COLOR", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          brown: "BROWN",
          // TODO: rewrite wording by hand
          green: "GREEN",
          // TODO: rewrite wording by hand
          gray: "GRAY",
          // TODO: rewrite wording by hand
          dichromatic: "DICHROMATIC",
          // TODO: rewrite wording by hand
          blue: "BLUE",
          // TODO: rewrite wording by hand
          pink: "PINK",
          // TODO: rewrite wording by hand
          hazel: "HAZEL",
        },
      }),
      q.radioGroup("hairColor", {
        label: "HAIR COLOR", // TODO: rewrite wording by hand
        options: {
          // TODO: rewrite wording by hand
          black: "BLACK",
          // TODO: rewrite wording by hand
          brown: "BROWN",
          // TODO: rewrite wording by hand
          white: "WHITE",
          // TODO: rewrite wording by hand
          bald: "BALD",
          // TODO: rewrite wording by hand
          blonde: "BLONDE",
          // TODO: rewrite wording by hand
          red: "RED",
          // TODO: rewrite wording by hand
          gray: "GRAY",
        },
      }),
    ],
  },
  {
    id: "general-questions",
    title: "GENERAL QUESTIONS", // TODO: rewrite wording by hand
    questions: [
      q.yesNo("isUsCitizen", {
        label: "Are you a U.S. citizen?", // TODO: rewrite wording by hand
      }),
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

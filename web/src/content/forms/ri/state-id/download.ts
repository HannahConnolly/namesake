import genderDesignation from "#content/pdfs/ri/gender-designation-on-a-license-or-identification-card";
import li1 from "#content/pdfs/ri/li1-application-for-license-identification-card-and-permit";
import { defineDownload } from "#lib/forms/defineForm";
import type { FormData } from "#lib/forms/questions";
import { formatDateMMDDYYYY } from "#lib/utils/formatDateMMDDYYYY";
import { formatFullName } from "#lib/utils/formatFullName";
import { joinParts } from "#lib/utils/joinParts";
import { formatNationalPhoneNumber } from "#lib/utils/usPhoneNumber";

const GENDER_OPTIONS = { Male: "M", Female: "F", X: "X" } as const;

/** The PDF's gender radio options are the single letters M, F and X. */
const toGenderOption = (gender: FormData["newGender"]) =>
  gender ? GENDER_OPTIONS[gender] : undefined;

/** Radio groups named for a yes/no question take their own option names. */
const toRadioOption = (
  answer: boolean | string | string[] | undefined,
  yesOption: string,
  noOption: string,
) =>
  typeof answer === "boolean" ? (answer ? yesOption : noOption) : undefined;

export default defineDownload({
  title: "Rhode Island State ID", // TODO: rewrite wording by hand
  instructions: [],
  pdfs: [
    {
      pdf: li1,
      fill: (data) => ({
        // Transaction type: left for the person to check at the DMV.
        isRealIdCredential: undefined,
        isNonRealIdCredential: undefined,
        isLicense: undefined,
        isIdentificationCard: undefined,
        isLicenseNew: undefined,
        isLicenseRenew: undefined,
        isLicenseDuplicate: undefined,
        isLicenseOutOfState: undefined,
        isLicenseUpdate: undefined,
        licenseUpdateDescription: undefined,
        isPermit: undefined,
        isPermitNew: undefined,
        isPermitRenew: undefined,
        isPermitDuplicate: undefined,
        isPermitUpdate: undefined,
        permitUpdateDescription: undefined,
        isKnowledgeExamLanguageEnglish: undefined,
        isKnowledgeExamLanguageSpanish: undefined,
        isKnowledgeExamLanguagePortuguese: undefined,
        isKnowledgeExamLanguageOther: undefined,
        isMotorcycleLicense: undefined,
        // A. Applicant's information
        lastName: data.newLastName,
        firstName: data.newFirstName,
        middleName: data.newMiddleName,
        suffix: undefined,
        dateOfBirth: formatDateMMDDYYYY(data.dateOfBirth),
        gender: toGenderOption(data.newGender),
        socialSecurityNumber: data.socialSecurityNumber,
        existingLicenseNumber: data.existingLicenseNumber,
        email: data.email,
        immigrationDocumentNumber: undefined,
        residenceStreetAddress: data.residenceStreetAddress,
        residenceStreetAddress2: data.residenceStreetAddress2,
        residenceCity: data.residenceCity,
        residenceState: data.residenceState,
        residenceZipCode: data.residenceZipCode,
        // The PDF has one field for the street address and apartment.
        mailingStreetAddress: joinParts(
          data.mailingStreetAddress,
          data.mailingStreetAddress2,
        ),
        mailingCity: data.mailingCity,
        mailingState: data.mailingState,
        mailingZipCode: data.mailingZipCode,
        // The form prints an empty "(    )" before this box, so skip the +1
        // and parentheses that the answer is stored with.
        phoneNumber: formatNationalPhoneNumber(data.phoneNumber),
        isActiveMilitaryTrue: data.isActiveMilitary === true,
        isActiveMilitaryFalse: data.isActiveMilitary === false,
        isDisabledVeteran: toRadioOption(data.isDisabledVeteran, "YES", "NO_3"),
        hasVeteranDesignation: toRadioOption(
          data.hasVeteranDesignation,
          "YES_2",
          "NO_4",
        ),
        // B. Place of birth
        birthplaceCountry: data.birthplaceCountry,
        birthplaceState: data.birthplaceState,
        birthplaceCity: data.birthplaceCity,
        // C. Physical information
        height: data.height,
        weight: data.weight,
        isEyeColorBrown: data.eyeColor === "brown",
        isEyeColorGreen: data.eyeColor === "green",
        isEyeColorGray: data.eyeColor === "gray",
        isEyeColorDichromatic: data.eyeColor === "dichromatic",
        isEyeColorBlue: data.eyeColor === "blue",
        isEyeColorPink: data.eyeColor === "pink",
        isEyeColorHazel: data.eyeColor === "hazel",
        isHairColorBlack: data.hairColor === "black",
        isHairColorBrown: data.hairColor === "brown",
        isHairColorWhite: data.hairColor === "white",
        isHairColorBald: data.hairColor === "bald",
        isHairColorBlonde: data.hairColor === "blonde",
        isHairColorRed: data.hairColor === "red",
        isHairColorGray: data.hairColor === "gray",
        // D. General questions
        isUsCitizenTrue: data.isUsCitizen === true,
        isUsCitizenFalse: data.isUsCitizen === false,
        isOrganDonorTrue: data.isOrganDonor === true,
        isOrganDonorFalse: data.isOrganDonor === false,
        politicalParty: data.politicalParty,
        shouldNotUseInformationForVoterRegistration:
          data.shouldNotUseInformationForVoterRegistration === true,
        isWearingContactsOrGlassesTrue:
          data.isWearingContactsOrGlasses === true,
        isWearingContactsOrGlassesFalse:
          data.isWearingContactsOrGlasses === false,
        // Transferring a license from another state
        transferredLicenseState: undefined,
        transferredLicenseNumber: undefined,
        transferredLicenseExpiration: undefined,
        transferredLicenseEndorsements: undefined,
        transferredLicenseRestrictions: undefined,
        // F. Voluntary termination of a license
        voluntaryTerminationReason: undefined,
        terminatedLicenseNumber: undefined,
        terminatedLicenseExpiration: undefined,
        isLicensePhysicallySurrendered: undefined,
        // G. Signature
        hasConsentedToDisclosure: undefined,
      }),
    },
    {
      pdf: genderDesignation,
      fill: (data) => ({
        lastName: data.newLastName,
        firstName: data.newFirstName,
        middleName: data.newMiddleName,
        suffix: undefined,
        dateOfBirth: formatDateMMDDYYYY(data.dateOfBirth),
        existingLicenseNumber: data.existingLicenseNumber,
        socialSecurityNumber: data.socialSecurityNumber,
        residenceStreetAddress: data.residenceStreetAddress,
        residenceStreetAddress2: data.residenceStreetAddress2,
        residenceCity: data.residenceCity,
        residenceState: data.residenceState,
        residenceZipCode: data.residenceZipCode,
        fullName: formatFullName(data, "newName"),
        gender: toGenderOption(data.newGender),
      }),
    },
  ],
});

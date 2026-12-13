/** Auto-generated from li1-application-for-license-identification-card-and-permit.pdf — do not edit */

export type Fields = {
  isRealIdCredential: "checkbox";
  isNonRealIdCredential: "checkbox";
  isLicense: "checkbox";
  isIdentificationCard: "checkbox";
  isLicenseNew: "checkbox";
  isLicenseRenew: "checkbox";
  isLicenseDuplicate: "checkbox";
  isLicenseOutOfState: "checkbox";
  isLicenseUpdate: "checkbox";
  licenseUpdateDescription: "text";
  isPermit: "checkbox";
  isPermitNew: "checkbox";
  isPermitRenew: "checkbox";
  isPermitDuplicate: "checkbox";
  isPermitUpdate: "checkbox";
  permitUpdateDescription: "text";
  isKnowledgeExamLanguageEnglish: "checkbox";
  isKnowledgeExamLanguageSpanish: "checkbox";
  isKnowledgeExamLanguagePortuguese: "checkbox";
  isKnowledgeExamLanguageOther: "checkbox";
  isMotorcycleLicense: "checkbox";
  lastName: "text";
  firstName: "text";
  middleName: "text";
  suffix: "text";
  dateOfBirth: "text";
  gender: "radio";
  socialSecurityNumber: "text";
  existingLicenseNumber: "text";
  email: "text";
  immigrationDocumentNumber: "text";
  residenceStreetAddress: "text";
  residenceStreetAddress2: "text";
  residenceCity: "text";
  residenceState: "text";
  residenceZipCode: "text";
  mailingStreetAddress: "text";
  mailingCity: "text";
  mailingState: "text";
  mailingZipCode: "text";
  phoneNumber: "text";
  isActiveMilitaryTrue: "checkbox";
  isActiveMilitaryFalse: "checkbox";
  isDisabledVeteran: "radio";
  hasVeteranDesignation: "radio";
  birthplaceCountry: "text";
  birthplaceState: "text";
  birthplaceCity: "text";
  height: "text";
  weight: "text";
  isEyeColorBrown: "checkbox";
  isEyeColorGreen: "checkbox";
  isEyeColorGray: "checkbox";
  isEyeColorDichromatic: "checkbox";
  isHairColorBlack: "checkbox";
  isHairColorBrown: "checkbox";
  isHairColorWhite: "checkbox";
  isHairColorBald: "checkbox";
  isEyeColorBlue: "checkbox";
  isEyeColorPink: "checkbox";
  isEyeColorHazel: "checkbox";
  isHairColorBlonde: "checkbox";
  isHairColorRed: "checkbox";
  isHairColorGray: "checkbox";
  isUsCitizenTrue: "checkbox";
  isUsCitizenFalse: "checkbox";
  isOrganDonorTrue: "checkbox";
  isOrganDonorFalse: "checkbox";
  politicalParty: "text";
  shouldNotUseInformationForVoterRegistration: "checkbox";
  isWearingContactsOrGlassesTrue: "checkbox";
  isWearingContactsOrGlassesFalse: "checkbox";
  transferredLicenseState: "text";
  transferredLicenseNumber: "text";
  transferredLicenseExpiration: "text";
  transferredLicenseEndorsements: "text";
  transferredLicenseRestrictions: "text";
  voluntaryTerminationReason: "text";
  terminatedLicenseNumber: "text";
  terminatedLicenseExpiration: "text";
  isLicensePhysicallySurrendered: "radio";
  hasConsentedToDisclosure: "radio";
};

/** Fields present in the PDF but excluded from the schema */
export const pdfExcludedFields = [
  "5 Do you wear contactsglasses for driving",
  "AAPPLICANTS INFORMATION COMPLETE ALL FIELDS",
  "ACTIVE MILITARY YES NO",
  "BPLACE OF BIRTH COMPLETE ALL FIELDS",
  "CPHYSICAL INFORMATION COMPLETE ALL FIELDS",
  "DATE",
  "DATE MMDDYYYY",
  "DGENERAL QUESTIONS COMPLETE ALL FIELDS",
  "MOTORCYCLE LICENSE complete sections A B C D G",
  "NO_6",
  "NO_7",
  "REAL ID CREDENTIAL NON REAL ID CREDENTIAL REAL ID CREDENTIAL OPTINOPT OUT BOX Please select desired credential type Note Non REAL ID Credentials will have NOT FOR FEDERAL IDENTIFICATION on the card",
  "STATE 2",
  "YES_4",
  "YES_5",
  "laws of that state Customer must initial the line to the right of this statement to acknowledge that they have read this statement Please sign initials on the",
] as const;

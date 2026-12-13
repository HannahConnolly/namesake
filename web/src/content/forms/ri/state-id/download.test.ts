import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PDF } from "@libpdf/core";
import { describe, expect, it } from "vitest";
import type { FormData } from "#lib/forms/questions";
import download from "./download";

const [{ fill: fillLi1 }, { fill: fillGender }] = download.pdfs;

const li1Path = join(
  process.cwd(),
  "src/content/pdfs/ri/li1-application-for-license-identification-card-and-permit/li1-application-for-license-identification-card-and-permit.pdf",
);

describe("LI-1 gender", () => {
  it.each([
    ["Male", "M"],
    ["Female", "F"],
    ["X", "X"],
  ] as const)("fills %s as the %s option", (newGender, option) => {
    const data: FormData = { newGender };
    expect(fillLi1(data).gender).toBe(option);
    expect(fillGender(data).gender).toBe(option);
  });

  it("leaves gender blank when unanswered", () => {
    expect(fillLi1({}).gender).toBeUndefined();
  });
});

describe("LI-1 veteran radios", () => {
  it("fills yes answers", () => {
    const result = fillLi1({
      isDisabledVeteran: true,
      hasVeteranDesignation: true,
    });
    expect(result.isDisabledVeteran).toBe("YES");
    expect(result.hasVeteranDesignation).toBe("YES_2");
  });

  it("fills no answers", () => {
    const result = fillLi1({
      isDisabledVeteran: false,
      hasVeteranDesignation: false,
    });
    expect(result.isDisabledVeteran).toBe("NO_3");
    expect(result.hasVeteranDesignation).toBe("NO_4");
  });
});

describe("LI-1 transaction type", () => {
  const checked = (data: FormData) =>
    Object.entries(fillLi1(data))
      .filter(
        ([name, value]) =>
          name.match(/^is(Real|NonReal|License|Identification|Permit)/) &&
          value === true,
      )
      .map(([name]) => name)
      .sort();

  it("checks nothing without an answer", () => {
    expect(checked({})).toEqual([]);
    expect(fillLi1({}).licenseUpdateDescription).toBeUndefined();
    expect(fillLi1({}).permitUpdateDescription).toBeUndefined();
  });

  it.each([
    ["new", "isLicenseNew"],
    ["renew", "isLicenseRenew"],
    ["duplicate", "isLicenseDuplicate"],
    ["outOfState", "isLicenseOutOfState"],
    ["update", "isLicenseUpdate"],
  ] as const)("checks a license and %s", (licenseAction, box) => {
    expect(checked({ credentialType: "license", licenseAction })).toEqual(
      ["isLicense", box].sort(),
    );
  });

  it("checks an identification card with the license row's action", () => {
    expect(
      checked({
        credentialType: "identificationCard",
        licenseAction: "update",
      }),
    ).toEqual(["isIdentificationCard", "isLicenseUpdate"]);
  });

  it.each([
    ["new", "isPermitNew"],
    ["renew", "isPermitRenew"],
    ["duplicate", "isPermitDuplicate"],
    ["update", "isPermitUpdate"],
  ] as const)("checks a permit and %s", (permitAction, box) => {
    expect(checked({ credentialType: "permit", permitAction })).toEqual(
      ["isPermit", box].sort(),
    );
  });

  it("ignores a stale action from another credential type", () => {
    expect(checked({ credentialType: "permit", licenseAction: "new" })).toEqual(
      ["isPermit"],
    );
    expect(checked({ credentialType: "license", permitAction: "new" })).toEqual(
      ["isLicense"],
    );
  });

  it("checks Real ID and non Real ID", () => {
    expect(checked({ realIdChoice: "realId" })).toEqual(["isRealIdCredential"]);
    expect(checked({ realIdChoice: "nonRealId" })).toEqual([
      "isNonRealIdCredential",
    ]);
  });

  it("fills the update description only for the chosen update", () => {
    expect(
      fillLi1({
        credentialType: "license",
        licenseAction: "update",
        licenseUpdateDescription: "Name",
        permitUpdateDescription: "stale",
      }),
    ).toMatchObject({
      licenseUpdateDescription: "Name",
      permitUpdateDescription: undefined,
    });
    expect(
      fillLi1({
        credentialType: "permit",
        permitAction: "update",
        permitUpdateDescription: "Name",
        licenseUpdateDescription: "stale",
      }),
    ).toMatchObject({
      permitUpdateDescription: "Name",
      licenseUpdateDescription: undefined,
    });
    expect(
      fillLi1({
        credentialType: "license",
        licenseAction: "new",
        licenseUpdateDescription: "stale",
      }).licenseUpdateDescription,
    ).toBeUndefined();
  });
});

describe("suffix", () => {
  it("fills the suffix on both PDFs", () => {
    const data: FormData = { suffix: "Jr." };
    expect(fillLi1(data).suffix).toBe("Jr.");
    expect(fillGender(data).suffix).toBe("Jr.");
  });

  it("leaves the suffix blank when unanswered", () => {
    expect(fillLi1({}).suffix).toBeUndefined();
    expect(fillGender({}).suffix).toBeUndefined();
  });
});

describe("immigration document number", () => {
  const number = "X1234567";

  it("fills it for non-citizens", () => {
    const result = fillLi1({
      isUsCitizen: false,
      immigrationDocumentNumber: number,
    });
    expect(result.immigrationDocumentNumber).toBe(number);
  });

  it("leaves it blank for citizens, even with a stale answer", () => {
    expect(
      fillLi1({ isUsCitizen: true, immigrationDocumentNumber: number })
        .immigrationDocumentNumber,
    ).toBeUndefined();
    expect(
      fillLi1({ immigrationDocumentNumber: number }).immigrationDocumentNumber,
    ).toBeUndefined();
  });
});

describe("LI-1 PDF radio groups", () => {
  const radios = async () => {
    const doc = await PDF.load(new Uint8Array(readFileSync(li1Path)));
    const form = doc.getForm();
    if (!form) throw new Error("LI-1 has no form");
    return { doc, form, fields: form.getFields() };
  };

  it("fills every option so only its own box is on", async () => {
    const { form, fields } = await radios();
    for (const field of fields.filter((f) => f.type === "radio")) {
      const options = (
        field as unknown as { getOptions(): string[] }
      ).getOptions();
      for (const option of options) {
        form.fill({ [field.name]: option });
        const states = field
          .getWidgets()
          .map((w) => (w.dict.get("AS") as { value: string }).value);
        expect(states.filter((s) => s !== "Off")).toEqual([option]);
      }
    }
  });

  it("gives every radio widget an Off and an on appearance", async () => {
    const { doc, fields } = await radios();
    type Dict = {
      get(key: string): unknown;
      keys(): Iterable<{ value: string }>;
    };
    const resolve = (value: unknown) =>
      (typeof (value as Dict).keys === "function"
        ? value
        : doc.getObject(value as never)) as Dict;
    for (const field of fields.filter((f) => f.type === "radio")) {
      const options = (
        field as unknown as { getOptions(): string[] }
      ).getOptions();
      for (const widget of field.getWidgets()) {
        const normal = resolve(resolve(widget.dict.get("AP")).get("N"));
        const keys = [...normal.keys()].map((k) => k.value);
        expect(keys, field.name).toContain("Off");
        expect(keys.length, field.name).toBe(2);
        expect(
          keys.filter((k) => k !== "Off").every((k) => options.includes(k)),
          field.name,
        ).toBe(true);
      }
    }
  });
});

describe("LI-1 telephone", () => {
  it("writes a plain 10-digit number after the printed parentheses", () => {
    expect(fillLi1({ phoneNumber: "+1 (866) 488-7386" }).phoneNumber).toBe(
      "866-488-7386",
    );
  });

  it("leaves the telephone blank when unanswered", () => {
    expect(fillLi1({}).phoneNumber).toBeUndefined();
  });
});

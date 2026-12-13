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

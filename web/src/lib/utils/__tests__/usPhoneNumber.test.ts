import { describe, expect, it } from "vitest";
import {
  formatNationalPhoneNumber,
  isValidUsPhoneNumber,
} from "../usPhoneNumber";

describe("isValidUsPhoneNumber", () => {
  it.each([
    "8664887386",
    "18664887386",
    "+18664887386",
    "+1 (866) 488-7386",
    "(866) 488-7386",
    "866-488-7386",
    "866.488.7386",
    "1 866 488 7386",
  ])("accepts %s", (value) => {
    expect(isValidUsPhoneNumber(value)).toBe(true);
  });

  it.each([
    "",
    "abc",
    "866-488-738a",
    "866488738",
    "86648873864",
    "+1 (866) 488-738",
    "+44 20 7946 0958",
    "0664887386",
    "8660887386",
    "866/488/7386",
    "866-488-7386 x12",
  ])("rejects %j", (value) => {
    expect(isValidUsPhoneNumber(value)).toBe(false);
  });
});

describe("formatNationalPhoneNumber", () => {
  it("formats the stored mask as plain dashed digits", () => {
    expect(formatNationalPhoneNumber("+1 (866) 488-7386")).toBe("866-488-7386");
    expect(formatNationalPhoneNumber("18664887386")).toBe("866-488-7386");
  });

  it("returns undefined for missing or invalid numbers", () => {
    expect(formatNationalPhoneNumber(undefined)).toBeUndefined();
    expect(formatNationalPhoneNumber("")).toBeUndefined();
    expect(formatNationalPhoneNumber("+1 (866) 488")).toBeUndefined();
  });
});

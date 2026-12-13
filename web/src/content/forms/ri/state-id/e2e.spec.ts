import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Headings and labels are the DMV PDF's own wording, so they change along with
// the strings in `steps.ts` once those are rewritten by hand.
test("Rhode Island State ID", async ({ page }, testInfo) => {
  await test.step("Title", async () => {
    await page.goto("/forms/ri/state-id");

    await expect(page).toHaveTitle(/State ID: Rhode Island/);

    await expect(
      page.getByRole("heading", { name: "State ID: Rhode Island" }),
    ).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({
      page,
    }).analyze();

    await testInfo.attach("accessibility-scan-results", {
      body: JSON.stringify(accessibilityScanResults, null, 2),
      contentType: "application/json",
    });

    expect(accessibilityScanResults.violations).toHaveLength(0);

    await expect(page.getByText("Helps fill out 2 documents")).toBeVisible();
    await expect(page.getByText("Responses are securely stored")).toBeVisible();

    await page.getByRole("button", { name: "Start" }).click();
  });

  await test.step("Transaction type", async () => {
    await expect(
      page.getByRole("heading", { name: "Transaction type" }),
    ).toBeVisible();
    await page
      .getByRole("radiogroup", { name: /Real ID credential opt/ })
      .getByText("Non Real ID credential", { exact: true })
      .click();
    const action = page.getByRole("radiogroup", {
      name: "License / identification card",
    });
    await expect(action).toBeHidden();
    await page
      .getByRole("radiogroup", { name: "Transaction type" })
      .getByText("License", { exact: true })
      .click();
    await expect(action.getByText("Out-of-state")).toBeVisible();
    await action.getByText("Update", { exact: true }).click();
    await page.getByRole("textbox", { name: "Update" }).fill("Name change");
    await page.getByRole("button", { name: "Continue" }).click();
  });

  await test.step("Applicant's information", async () => {
    await expect(
      page.getByRole("heading", { name: /Applicant.s information/i }),
    ).toBeVisible();
    await page.getByRole("textbox", { name: "First name" }).fill("Marsha");
    await page.getByRole("textbox", { name: "Middle name" }).fill("P");
    await page
      .getByRole("textbox", { name: "Last or family name" })
      .fill("Johnson");
    await page.getByRole("textbox", { name: "Suffix" }).fill("Jr.");
    await page
      .getByRole("spinbutton", { name: "month, Date of birth" })
      .pressSequentially("01011970");
    await page
      .getByRole("radiogroup", { name: "Gender" })
      .getByText("X", { exact: true })
      .click();
    await page
      .getByRole("textbox", { name: "Social Security number" })
      .fill("123-45-6789");
    await page
      .getByRole("textbox", { name: /RI driver.s license/i })
      .fill("1234567");
    await page
      .getByRole("textbox", { name: "Email address" })
      .fill("test@email.com");
    const telephone = page.getByRole("textbox", { name: "Telephone" });
    const telephoneError = page.getByText("Enter a 10-digit US phone number.");
    for (const invalid of ["555", "5551234", "0551234567", "5550234567"]) {
      await telephone.fill(invalid);
      await page.getByRole("button", { name: "Continue" }).click();
      await expect(telephoneError).toBeVisible();
      await expect(
        page.getByRole("heading", { name: /Applicant.s information/i }),
      ).toBeVisible();
    }
    await telephone.fill("12345678901");
    // The error goes away on blur, which moves the button up.
    await telephone.blur();
    await expect(telephoneError).toBeHidden();
    await page.getByRole("button", { name: "Continue" }).click();
  });

  await test.step("Address", async () => {
    await expect(
      page.getByRole("heading", { name: "Street address" }),
    ).toBeVisible();
    await page
      .getByRole("searchbox", { name: "Street address" })
      .fill("100 Main St");
    await page.getByRole("textbox", { name: "City" }).fill("Providence");

    const stateCombobox = page.getByRole("combobox", { name: "State" });
    await stateCombobox.fill("rhode is");
    await stateCombobox.press("ArrowDown");
    await stateCombobox.press("Enter");

    await page.getByRole("textbox", { name: "ZIP" }).fill("02903");
    await page.getByRole("button", { name: "Continue" }).click();
  });

  await test.step("Active military", async () => {
    await expect(
      page.getByRole("heading", { name: "Active military" }),
    ).toBeVisible();
    for (const name of [
      "Active military",
      "100% disabled veteran",
      "Veteran designation",
    ]) {
      await page
        .getByRole("radiogroup", { name })
        .getByText("No", { exact: true })
        .click();
    }
    await page.getByRole("button", { name: "Continue" }).click();
  });

  await test.step("Place of birth", async () => {
    await expect(
      page.getByRole("heading", { name: "Place of birth" }),
    ).toBeVisible();
    const countryCombobox = page.getByRole("combobox", { name: "Country" });
    await countryCombobox.fill("united states");
    await countryCombobox.press("ArrowDown");
    await countryCombobox.press("Enter");

    const stateCombobox = page.getByRole("combobox", {
      name: "State / province",
    });
    await stateCombobox.fill("rhode is");
    await stateCombobox.press("ArrowDown");
    await stateCombobox.press("Enter");

    await page.getByRole("textbox", { name: "City" }).fill("Providence");
    await page.getByRole("button", { name: "Continue" }).click();
  });

  await test.step("Physical information", async () => {
    await expect(
      page.getByRole("heading", { name: "Physical information" }),
    ).toBeVisible();
    const height = page.getByRole("textbox", { name: "Height" });
    const heightError = page.getByText(
      "Enter feet and inches separated by a slash, such as 5/9.",
    );
    for (const invalid of ["59", "5-9", "5/", "/9", "tall"]) {
      await height.fill(invalid);
      await page.getByRole("button", { name: "Continue" }).click();
      await expect(heightError).toBeVisible();
      await expect(
        page.getByRole("heading", { name: "Physical information" }),
      ).toBeVisible();
    }
    await height.fill("5/9");
    await page.getByRole("textbox", { name: "Weight" }).fill("150");
    await page
      .getByRole("radiogroup", { name: "Eye color" })
      .getByText("Brown", { exact: true })
      .click();
    await page
      .getByRole("radiogroup", { name: "Hair color" })
      .getByText("Black", { exact: true })
      .click();
    await page.getByRole("button", { name: "Continue" }).click();
  });

  await test.step("General questions", async () => {
    await expect(
      page.getByRole("heading", { name: "General questions" }),
    ).toBeVisible();
    const immigrationNumber = page.getByRole("textbox", {
      name: /Passport \/ employment authorization/,
    });
    const citizen = page.getByRole("radiogroup", {
      name: "Are you a U.S. citizen?",
    });
    await expect(immigrationNumber).toBeHidden();
    await citizen.getByText("No", { exact: true }).click();
    await expect(immigrationNumber).toBeVisible();
    await citizen.getByText("Yes", { exact: true }).click();
    await expect(immigrationNumber).toBeHidden();
    for (const name of [
      "Are you a U.S. citizen?",
      "Do you want to register (or continue to be registered) as an Organ and Tissue Donor?",
      "Do you wear contacts/glasses for driving?",
    ]) {
      await page
        .getByRole("radiogroup", { name })
        .getByText("Yes", { exact: true })
        .click();
    }
    await page.getByRole("textbox", { name: "Party" }).fill("Independent");
    await page.getByRole("button", { name: "Continue" }).click();
  });

  await test.step("Review your information", async () => {
    await expect(
      page.getByRole("heading", { name: "Review your information" }),
    ).toBeVisible();
    await expect(page.getByText("New last name: Johnson")).toBeVisible();
    await expect(page.getByText("Email address: test@email.com")).toBeVisible();
    await expect(page.getByText("Residence city: Providence")).toBeVisible();
  });

  await test.step("Finish, download, and complete", async () => {
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Finish and Download" }).click();
    const download = await downloadPromise;
    expect(download).toBeDefined();
    expect(download.suggestedFilename()).toBe("Rhode Island State ID.pdf");

    await expect(
      page.getByRole("heading", { name: "Form complete!" }),
    ).toBeVisible();
  });
});

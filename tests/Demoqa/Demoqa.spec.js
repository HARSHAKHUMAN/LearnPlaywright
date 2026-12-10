import { test, expect } from "@playwright/test";
import demoData from "../../test-data/Demoqa/demoqadata.json";

test("Verify practice form submission", async ({ page }) => {
  await page.goto("https://demoqa.com/automation-practice-form");

  await page.getByPlaceholder("First Name").fill(demoData.firstName);
  await page.getByPlaceholder("Last Name").fill(demoData.lastName);
  await page.getByPlaceholder("name@example.com").fill(demoData.email);
  await page.getByText(demoData.gender, { exact: true }).click();
  await page.getByPlaceholder("Mobile Number").fill(demoData.mobile);
  await page.locator("#dateOfBirthInput").fill(demoData.dateOfBirth);

  for (const subject of demoData.subjects) {
    await page.locator("#subjectsInput").fill(subject);
    await page.getByRole("option", { name: subject, exact: true }).click();
  }

  for (const hobby of demoData.hobbies) {
    await page.getByText(hobby, { exact: true }).click();
  }

  await page.getByPlaceholder("Current Address").fill(demoData.currentAddress);

  await page.locator("#state").click();
  await page.getByText(demoData.state, { exact: true }).click();
  await page.locator("#city").click();
  await page.getByText(demoData.city, { exact: true }).click();

  await page.getByRole("button", { name: "Submit" }).click();

  const modal = page.getByRole("dialog");
  await expect(modal).toContainText("Thanks for submitting the form");
  await expect(modal).toContainText(
    `${demoData.firstName} ${demoData.lastName}`
  );
  await expect(modal).toContainText(demoData.email);
  await expect(modal).toContainText(demoData.gender);
  await expect(modal).toContainText(demoData.mobile);
  await expect(modal).toContainText(demoData.currentAddress);
  await expect(modal).toContainText(demoData.subjects.join(", "));
  await expect(modal).toContainText(demoData.hobbies.join(", "));
  await expect(modal).toContainText(`${demoData.state} ${demoData.city}`);
});
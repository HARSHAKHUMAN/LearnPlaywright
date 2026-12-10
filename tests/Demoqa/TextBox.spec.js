import { test, expect } from "@playwright/test";
import textBoxData from "../../test-data/Demoqa/textboxdata.json";

test("Verify text box submission", async ({ page }) => {
  await page.goto("https://demoqa.com/text-box");

  await page.getByPlaceholder("Full Name").fill(textBoxData.fullName);
  await page.getByPlaceholder("name@example.com").fill(textBoxData.email);
  await page.getByPlaceholder("Current Address").fill(textBoxData.currentAddress);
  await page.locator("#permanentAddress").fill(textBoxData.permanentAddress);
  await page.getByRole("button", { name: "Submit" }).click();

  const output = page.locator("#output");
  await expect(output.locator("#name")).toContainText(textBoxData.fullName);
  await expect(output.locator("#email")).toContainText(textBoxData.email);
  await expect(output.locator("#currentAddress")).toContainText(
    textBoxData.currentAddress
  );
  await expect(output.locator("#permanentAddress")).toContainText(
    textBoxData.permanentAddress
  );
});

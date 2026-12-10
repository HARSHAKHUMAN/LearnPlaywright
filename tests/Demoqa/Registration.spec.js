import { test, expect } from "@playwright/test";
import registrationData from "../../test-data/Demoqa/registrationdata.json";

test("Verify registration is blocked until reCAPTCHA is verified", async ({ page }) => {
  await page.goto("https://demoqa.com/register");

  await page.getByRole("textbox", { name: "First Name" }).fill(registrationData.firstName);
  await page.getByRole("textbox", { name: "Last Name" }).fill(registrationData.lastName);
  await page.getByRole("textbox", { name: "UserName" }).fill(registrationData.username);
  await page.getByRole("textbox", { name: "Password" }).fill(registrationData.password);

  await expect(page.getByRole("textbox", { name: "First Name" })).toHaveValue(
    registrationData.firstName
  );
  await expect(page.getByRole("textbox", { name: "Last Name" })).toHaveValue(
    registrationData.lastName
  );
  await expect(page.getByRole("textbox", { name: "UserName" })).toHaveValue(
    registrationData.username
  );

  await page.getByRole("button", { name: "Register" }).click();
  await expect(page.getByText("Please verify reCaptcha to register!")).toBeVisible();
});

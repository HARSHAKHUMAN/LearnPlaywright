import { test, expect } from "@playwright/test";
import registrationData from "../../test-data/Demoqa/registrationdata.json";

test("Verify login fields use registration data", async ({ page }) => {
  await page.goto("https://demoqa.com/login");

  const username = page.getByRole("textbox", { name: "UserName" });
  const password = page.getByRole("textbox", { name: "Password" });

  await username.fill(registrationData.username);
  await password.fill(registrationData.password);

  await expect(username).toHaveValue(registrationData.username);
  await expect(password).toHaveValue(registrationData.password);
});

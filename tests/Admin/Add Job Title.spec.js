import { test, expect } from '@playwright/test';
//import logindata from "../../test-data/login.json";
import { faker } from '@faker-js/faker';

test('verify add job title', async ({ page }) => {
  test.setTimeout(60000);
  const jobTitle = faker.person.jobTitle();

  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    { waitUntil: 'domcontentloaded', timeout: 60000 }
  );
  await page.getByPlaceholder('Username').fill(process.env.App_Username);
  await page.getByPlaceholder('Password').fill(process.env.App_Password);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.locator('span').filter({ hasText: 'Job' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Job Titles' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('.oxd-form-row input.oxd-input').fill(jobTitle);
  await page.getByPlaceholder('Type description here').fill(faker.person.jobDescriptor());
  await page.getByPlaceholder('Add note').fill(faker.lorem.paragraph());
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Successfully Saved')).toBeVisible();

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList');
  await expect(page.getByRole('heading', { name: 'Job Titles' })).toBeVisible();
  await expect(page.getByText(jobTitle, { exact: true })).toBeVisible({ timeout: 15000 });
});
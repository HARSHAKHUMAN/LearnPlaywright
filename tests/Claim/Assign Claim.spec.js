import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('assign and verify a claim request', async ({ page }) => {
  test.setTimeout(120000);

  const username = process.env.App_Username;
  const password = process.env.App_Password;
  if (!username || !password) {
    throw new Error('App_Username and App_Password must be set.');
  }

  const remarks = `QA dummy claim ${faker.lorem.words(3)} ${faker.string.alphanumeric(8)}`;

  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    { waitUntil: 'domcontentloaded', timeout: 60000 }
  );
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({
    timeout: 30000,
  });

  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/claim/assignClaim'
  );
  await expect(
    page.getByRole('heading', { name: 'Create Claim Request' })
  ).toBeVisible({ timeout: 30000 });

  const employeeInput = page.getByPlaceholder('Type for hints...');
  await employeeInput.fill('a');
  const employeeOption = page.getByRole('option').first();
  await expect(employeeOption).toBeVisible({ timeout: 30000 });
  await expect(employeeOption).not.toHaveText(/Searching|No Records Found/, {
    timeout: 30000,
  });
  await employeeOption.click();

  await page.locator('.oxd-select-text').nth(0).click();
  await page.getByRole('option', { name: 'Travel Allowance' }).click();
  await page.locator('.oxd-select-text').nth(1).click();
  await page.getByRole('option', { name: 'United States Dollar' }).click();
  await page.getByRole('textbox').last().fill(remarks);
  await page.getByRole('button', { name: 'Create' }).click();

  await expect(page).toHaveURL(/\/claim\/assignClaim\/id\/\d+$/);
  const details = page.locator('input[disabled]');
  await expect(details.nth(0)).toHaveValue(/\S+/);
  await expect(details.nth(2)).toHaveValue('Travel Allowance');
  await expect(details.nth(3)).toHaveValue('Initiated');
  await expect(details.nth(4)).toHaveValue('United States Dollar');
  await expect(page.locator('textarea[disabled]')).toHaveValue(remarks);
});

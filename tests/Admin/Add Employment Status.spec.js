import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('verify add employment status', async ({ page }) => {
  test.setTimeout(120000);

  const username = process.env.App_Username;
  const password = process.env.App_Password;
  if (!username || !password) {
    throw new Error('App_Username and App_Password must be set.');
  }

  const employmentStatus = `QA Status ${faker.string.alphanumeric(8)}`;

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
    'https://opensource-demo.orangehrmlive.com/web/index.php/admin/employmentStatus'
  );
  await expect(
    page.getByRole('heading', { name: 'Employment Status' })
  ).toBeVisible({ timeout: 30000 });
  await page.getByRole('button', { name: /Add/ }).click();
  await page.locator('.oxd-form-row input.oxd-input').fill(employmentStatus);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByText('Successfully Saved')).toBeVisible({
    timeout: 30000,
  });
  await expect(
    page.getByRole('row').filter({ hasText: employmentStatus })
  ).toBeVisible({ timeout: 30000 });
});

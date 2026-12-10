import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('create and delete an education record', async ({ page }) => {
  test.setTimeout(120000);

  const username = process.env.App_Username;
  const password = process.env.App_Password;
  if (!username || !password) {
    throw new Error('App_Username and App_Password must be set.');
  }

  const educationName = `QA Education ${faker.string.alphanumeric(8)}`;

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
    'https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewEducation'
  );
  await expect(page.getByRole('heading', { name: 'Education' })).toBeVisible({
    timeout: 30000,
  });
  await page.getByRole('button', { name: /Add/ }).click();
  await expect(page).toHaveURL(/\/admin\/saveEducation$/);

  await page.locator('.oxd-form-row input.oxd-input').fill(educationName);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Successfully Saved')).toBeVisible({
    timeout: 30000,
  });

  const educationRow = page
    .getByRole('row')
    .filter({ hasText: educationName });
  await expect(educationRow).toBeVisible({ timeout: 30000 });
  await educationRow.getByRole('button').first().click();
  await page.getByRole('button', { name: /Yes, Delete/ }).click();

  await expect(page.getByText('Successfully Deleted')).toBeVisible({
    timeout: 30000,
  });
  await expect(educationRow).toHaveCount(0);
});

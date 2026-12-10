import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

const nationalitiesUrl =
  'https://opensource-demo.orangehrmlive.com/web/index.php/admin/nationality';

async function login(page) {
  const username = process.env.App_Username;
  const password = process.env.App_Password;
  if (!username || !password) {
    throw new Error('App_Username and App_Password must be set.');
  }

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
}

async function addNationality(page, name) {
  await page.goto(nationalitiesUrl);
  await expect(page.getByRole('heading', { name: 'Nationalities' })).toBeVisible({
    timeout: 30000,
  });
  await page.getByRole('button', { name: /Add/ }).click();
  await expect(page).toHaveURL(/\/admin\/saveNationality$/);
  await page.locator('.oxd-form-row input.oxd-input').fill(name);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Successfully Saved')).toBeVisible({
    timeout: 30000,
  });
  await page.goto(nationalitiesUrl);

  const row = page.getByRole('row').filter({ hasText: name });
  await expect(row).toBeVisible({ timeout: 30000 });
  return row;
}

async function deleteNationality(page, name) {
  const row = page.getByRole('row').filter({ hasText: name });
  await expect(row).toBeVisible({ timeout: 30000 });
  await row.getByRole('button').first().click();
  await page.getByRole('button', { name: /Yes, Delete/ }).click();
  await expect(page.getByText('Successfully Deleted')).toBeVisible({
    timeout: 30000,
  });
  await expect(row).toHaveCount(0);
}

test('adds a nationality', async ({ page }) => {
  test.setTimeout(120000);
  await login(page);

  const name = `AAA QA Nationality ${faker.string.alphanumeric(8)}`;
  await addNationality(page, name);

  await deleteNationality(page, name);
});

test('edits a nationality', async ({ page }) => {
  test.setTimeout(120000);
  await login(page);

  const originalName = `AAA QA Nationality ${faker.string.alphanumeric(8)}`;
  const editedName = `${originalName} Edited`;
  const row = await addNationality(page, originalName);
  await row.getByRole('button').nth(1).click();

  const nameInput = page.locator('.oxd-form-row input.oxd-input');
  await nameInput.click();
  await nameInput.press('Meta+A');
  await page.keyboard.type(editedName);
  await nameInput.press('Tab');
  await expect(nameInput).toHaveValue(editedName);

  const updateResponse = page.waitForResponse(
    (response) =>
      response.request().method() === 'PUT' &&
      /\/api\/v2\/admin\/nationalities\/\d+$/.test(response.url())
  );
  await page.getByRole('button', { name: 'Save' }).click();
  expect((await updateResponse).ok()).toBeTruthy();

  await page.goto(nationalitiesUrl);
  await expect(
    page.getByRole('row').filter({ hasText: editedName })
  ).toBeVisible({ timeout: 30000 });

  await deleteNationality(page, editedName);
});

test('deletes a nationality', async ({ page }) => {
  test.setTimeout(120000);
  await login(page);

  const name = `AAA QA Nationality ${faker.string.alphanumeric(8)}`;
  await addNationality(page, name);
  await deleteNationality(page, name);
});

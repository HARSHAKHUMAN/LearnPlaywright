import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('create and edit a Buzz post', async ({ page }) => {
  test.setTimeout(120000);

  const username = process.env.App_Username;
  const password = process.env.App_Password;
  if (!username || !password) {
    throw new Error('App_Username and App_Password must be set.');
  }

  const originalPost = `QA edit test ${faker.string.alphanumeric(8)}: ${faker.lorem.sentence()}`;
  const editedPost = `${originalPost} [Edited: ${faker.lorem.words(3)} ${faker.string.alphanumeric(8)}]`;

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
    'https://opensource-demo.orangehrmlive.com/web/index.php/buzz/viewBuzz'
  );
  await expect(page.getByRole('heading', { name: 'Buzz' })).toBeVisible({
    timeout: 30000,
  });

  await page.getByPlaceholder("What's on your mind?").fill(originalPost);
  await page.getByRole('button', { name: 'Post', exact: true }).click();

  const post = page
    .locator('.oxd-grid-item')
    .filter({ hasText: originalPost })
    .last();
  await expect(post).toBeVisible({ timeout: 30000 });
  await post.getByRole('button').first().click();
  await post.getByText('Edit Post', { exact: true }).click();

  const editDialog = page.getByRole('dialog');
  await editDialog.locator('textarea').fill(editedPost);
  await editDialog.getByRole('button', { name: 'Post', exact: true }).click();

  await expect(page.getByText('Successfully Updated')).toBeVisible({
    timeout: 30000,
  });
  await expect(page.getByText(editedPost, { exact: true })).toBeVisible({
    timeout: 30000,
  });
});

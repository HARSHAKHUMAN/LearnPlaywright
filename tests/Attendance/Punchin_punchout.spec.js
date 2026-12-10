import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import loginData from '../../test-data/login.json';

test('verify attendance punch in and punch out', async ({ page }) => {
  test.setTimeout(180000);

  const punchInNote = `Test punch in ${faker.string.alphanumeric(8)}`;
  const punchOutNote = `Test punch out ${faker.string.alphanumeric(8)}`;

  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    { waitUntil: 'domcontentloaded', timeout: 60000 }
  );
  await page.getByPlaceholder('Username').fill(loginData.username);
  await page.getByPlaceholder('Password').fill(loginData.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Time' }).click();
  const attendanceMenu = page
    .getByRole('navigation', { name: 'Topbar Menu' })
    .getByText('Attendance', { exact: true });
  await attendanceMenu.click();
  await page.getByRole('menuitem', { name: 'Punch In/Out' }).click();

  await expect(page.getByRole('heading', { name: 'Punch In' })).toBeVisible({
    timeout: 30000,
  });
  const dateInput = page.getByPlaceholder('yyyy-dd-mm');
  const timeInput = page.getByPlaceholder('hh:mm');
  await dateInput.fill(await dateInput.inputValue());
  await timeInput.fill(await timeInput.inputValue());
  await page.getByPlaceholder('Type here').fill(punchInNote);
  const punchInButton = page.getByRole('button', { name: 'In' });
  await expect(punchInButton).toBeEnabled({ timeout: 15000 });
  await punchInButton.click();

  await expect(page.getByRole('heading', { name: 'Punch Out' })).toBeVisible({
    timeout: 30000,
  });
  await expect(page.getByText(punchInNote)).toBeVisible();
  await dateInput.fill(await dateInput.inputValue());
  await timeInput.fill(await timeInput.inputValue());
  await page.getByPlaceholder('Type here').fill(punchOutNote);
  const punchOutButton = page.getByRole('button', { name: 'Out' });
  await expect(punchOutButton).toBeEnabled({ timeout: 15000 });
  await punchOutButton.click();

  await expect(page.getByRole('heading', { name: 'Punch In' })).toBeVisible({
    timeout: 30000,
  });
  await attendanceMenu.click();
  await page.getByRole('menuitem', { name: 'My Records' }).click();

  const record = page
    .getByRole('row')
    .filter({ hasText: punchInNote })
    .filter({ hasText: punchOutNote });
  await expect(record).toBeVisible({ timeout: 30000 });
});
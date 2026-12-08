import { test, expect } from '@playwright/test';

import { faker } from '@faker-js/faker';

test('Verify admin can add pay grades', async ({ page }) => {
    test.setTimeout(60000)

    //Lunching the URL
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded', timeout: 60000 }
    )

    //to enter username
    await page.getByRole('textbox', { name: 'Username' }).fill(process.env.App_Username)
    //to enter password
    await page.getByPlaceholder('Password').fill(process.env.App_Password)
    //Click on login button
    await page.getByRole('button', { name: 'Login' }).click()

    //Click on Admin
    await page.getByText('Admin').click()

    //Click on Job
    //await page.getByRole('button', { name: 'Job' }).click()
    await page.getByText('Job', { exact: true }).click()

    //Click on Pay Grades
    await page.getByRole('menuitem', { name: 'Pay Grades' }).click()

    //Click on Add button
    await page.getByRole('button', { name: ' Add' }).click()

    //Enter pay grade name
    await page.locator('.oxd-form-row input.oxd-input').fill(`Grade ${faker.string.numeric(3)}`)

    //Click on Save button
    await page.getByRole('button', { name: 'Save' }).click()

    //Verify pay grade is added successfully 
    await expect(page.getByRole('heading', { name: 'Edit Pay Grade' })).toBeVisible({ timeout: 15000 })
})
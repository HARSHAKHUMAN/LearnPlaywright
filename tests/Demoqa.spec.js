import {test, expect} from "@playwright/test"

import Demodata from "../test-data/demoqadata.json"

test("Verify form Data", async ({page}) =>{

    await page.goto("https://demoqa.com/text-box")

    await page.locator('//input[@placeholder="Full Name"]').fill(Demodata.fullname)
    await page.locator('//input[@id="userEmail"]').fill(Demodata.email)
    await page.locator('//textarea[@id="currentAddress"]').fill(Demodata.currentaddress)
    await page.locator('//textarea[@id="permanentAddress"]').fill(Demodata.permanentaddress)
    await page.locator('//button[@id="submit"]').click()

    await expect(page.locator('//p[@id="name"]')).toContainText(Demodata.fullname)
    //await expect(page.locator('//p[@id="name"]')).toContainText("Harsha")
    await expect(page.locator('//p[@id="email"]')).toContainText(Demodata.email)
    await expect(page.locator('//p[@id="currentAddress"]')).toContainText(Demodata.currentaddress)
    await expect(page.locator('//p[@id="permanentAddress"]')).toContainText(Demodata.permanentaddress)



})
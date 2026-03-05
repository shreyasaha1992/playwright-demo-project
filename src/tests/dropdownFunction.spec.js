import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testConfig } from '../utils/config';

test('Validate dropdown functions', async ({ page }) => {

    await page.goto(testConfig.BASEURL);
    const loginPage = new LoginPage(page);

    //await expect (page.getByText('You logged into a secure area!')).toBeVisible();

    const homepage = await loginPage.LogintoWebsite(testConfig.USERNAME, testConfig.PASSWORD);
    await homepage.verifyHomePage();

    const demosLocator = page.locator('#examples-dropdown');
    await demosLocator.click();
    const listItem = page.locator("//ul[@class='dropdown-menu show']");
    await listItem.filter({ hasText : 'Apps'}).click();
    await expect (page.getByText('Dropdown List')).toBeVisible();
    await page.locator("//a[@href='/dropdown'][normalize-space()='Try it out']").click();
    //await page.waitForTimeout(9000);

    const firstDropdown = page.locator ("#dropdown");
    await firstDropdown.selectOption("Option 2");

    const secondDropDown = page.locator (".form-control");
    await secondDropDown.selectOption("50");

    const thirdDropdown = page.locator ("#country");
    await thirdDropdown.pressSequentially("Ind");
    await page.waitForTimeout(9000);
});
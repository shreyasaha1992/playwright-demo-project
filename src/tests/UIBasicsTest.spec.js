import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage.js';
import {testConfig} from '../utils/config.js';
//const {testConfig} = require('../utils/config.js');

test('check url', async ({page})=>
{
    await page.goto(testConfig.BASEURL);
    const loginPage = new LoginPage(page);
    
    //await expect (page.getByText('You logged into a secure area!')).toBeVisible();

    const homepage = await loginPage.LogintoWebsite(testConfig.USERNAME, testConfig.PASSWORD);
    await homepage.verifyHomePage();
});
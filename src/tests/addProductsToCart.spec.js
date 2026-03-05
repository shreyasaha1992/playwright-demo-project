import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage.js';
import {testConfig} from '../utils/config.js';

test ('Verify AddToCart functionality', async ({page})=>
{
    await page.goto(testConfig.BASEURL);
    const loginPage = new LoginPage(page);
    
    //await expect (page.getByText('You logged into a secure area!')).toBeVisible();

    const homepage = await loginPage.LogintoWebsite(testConfig.USERNAME, testConfig.PASSWORD);
    await homepage.verifyHomePage();

    const demosLocator = page.locator ('#examples-dropdown');
    await demosLocator.click();

    const listItem = page.locator("//ul[@class='dropdown-menu show']");
    // const listItemOne = listItem.getByRole('listitem');
    // const count = await listItemOne.count();
    // for (let i=0; i< count; ++i){
    //     console.log(await listItemOne.nth(i).textContent());
    //     const text = await listItemOne.nth(i).textContent();
    //     if (text.includes ('Apps'))
    //         {
    //         await listItemOne.nth(i).click();
    //         break;
    //         }
    // }

    await listItem.filter({ hasText : 'Apps'}).click();
    await expect (page.getByText('Ecommerce BookStore')).toBeVisible();
    
    await page.locator("//a[@href='/bookstore'][normalize-space()='Try it out']").click();
    //await page.waitForTimeout(10000);
    //await expect (page.getByRole('heading', { name: 'The DevOps Handbook' })).toBeVisible();

    const books = page.locator(".card-product-user");
    const bookToSelectName = "Agile Testing";
    await page.locator(".card-product-user h5").first().waitFor();

    const bookCount = await books.count();

    for (let i=0; i< bookCount; i++)
    {
        if (await books.nth(i).locator("h5").textContent() === bookToSelectName)
        {
            console.log("Cursor is here");
            await books.nth(i).locator("text = Add To Cart").click();
            break;
        }
    }
    await page.locator("[alt='Cart']").click();
    await page.locator("table td").first().waitFor();
    const boolean = await page.locator(`td:has-text('${bookToSelectName}')`).isVisible();
    expect (boolean).toBeTruthy();
});
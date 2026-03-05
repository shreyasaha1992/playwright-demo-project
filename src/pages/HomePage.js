import {expect} from '@playwright/test';
export class HomePage {

    constructor(page)
    {
        this.page=page;
        this.homePageSelector = page.getByRole('heading', { name: 'Secure Area page for Automation Testing Practice' });
    }

    async verifyHomePage()
    {
        await expect (this.homePageSelector).toBeVisible();
    }
}
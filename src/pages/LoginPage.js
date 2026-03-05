import { HomePage } from "./HomePage";

export class LoginPage{

    constructor(page)
    {
        this.page = page;
        this.usernameTextbox = page.locator('#username')
        this.passwordTextBox = page.locator('#password')
        this.loginButton = page.locator('#submit-login')
    }
    async LogintoWebsite(username, password)
    {
        await this.usernameTextbox.fill(username);
        await this.passwordTextBox.fill(password);
        await this.loginButton.click();
        const homepage = new HomePage(this.page);
        return homepage;
    }
     
     
}
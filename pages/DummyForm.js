export class DummyForm{

    constructor (page){
        this.page = page;
        this.email = page.locator("//input[@type='email']");
        this.password = page.locator("//input[@name='Password']");
        this.company = page.locator("(//input[@name='company'])[1]");
        this.mobileNum = page.locator("(//input[@name='mobile number'])[1]");
        this.country = page.locator("//*[text()='Country']/input");
        this.submit = page.locator("//button[text()='Submit']");
         
    }
    async NavigateToApp(url){
    await this.page.goto(url);
}
    async UserEmail(fn){
        await this.email.click();
        await this.email.fill(fn);
        await this.page.screenshot({path: 'screenshots/email.png'});
    }
    async UserPassword(ps){
        await this.password.fill(ps);
        await this.page.screenshot({path: 'screenshots/pass.png'});
    }
    async UserCompany(cp){
        await this.company.fill(cp);
        await this.page.screenshot({path: 'screenshots/company.png'});
    }
    async UserMobileNum(mn){
        await this.mobileNum.fill(mn);
        await this.page.screenshot({path: 'screenshots/mobilenumber.png'});
    }
    async UserCountry(cy){
        await this.country.fill(cy);
        await this.page.screenshot({path: 'screenshots/country.png'});
    }
    async SubmitBtn(){
        await this.submit.click();
        await this.page.screenshot({path: 'screenshots/last.png'});
    }
}
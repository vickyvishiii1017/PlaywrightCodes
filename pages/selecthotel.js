export class HotelSelection{
    constructor(page){
        this.page = page;
        this.selectBtn = page.locator("//input[@type='radio']");
        this.continueTxtBox = page.locator("//input[@id='continue']");
    }
    async SubmitBtn(){
        await this.selectBtn.click();
    }
    async ContinueBtn(){
        await this.continueTxtBox.click();
    }
}
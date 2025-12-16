export class LoginPage{

constructor (page){

   this.page = page;
   this.userNameTxt = page.locator("//input[@id='username']");
   this.passwordTxt = page.locator("//input[@id='password']");
   this.loginBtn = page.locator("//input[@type='Submit']");
}

async NavigateToApp(){
    await this.page.goto("https://adactinhotelapp.com/");
}
async enterUserName(username){
   await this.userNameTxt.fill(username);
}
async enterPassword(pass){
    await this.passwordTxt.fill(pass);
}
async loginButton(){
    await this.loginBtn.click();
}
}
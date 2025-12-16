import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";

import { LoginPage } from "../../pages/loginPage.js";
import { SearchHotel } from "../../pages/searchHotel.js";

setDefaultTimeout(60 * 1000);
Before(async function(){
    await this.launchBrowser();
    // this.login = new LoginPage(this.page);
    // this.search_Hotel = new SearchHotel(this.page);
})

After(async function(){
    await this.closeBrowser();
})
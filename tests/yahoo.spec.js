import {test} from'@playwright/test';

test("yahoo ",async ({page})=>{
    await page.goto("https://www.yahoo.com/");
    const trend = await page.locator("//div[@class='hd']//following-sibling::div//descendant::span[text()='9.']//following-sibling::span");
    const trenstxt = await trend.all();
    console.log((trenstxt));
    
})
//table/tbody/tr/td/descendant::span[contains(text(),'Kohli ')]//ancestor::td//following-sibling::td[5]
/*
import {test,expect} from "@playwright/test"
"//table/tbody//tr//td//span[contains(text(),'V K')]/ancestor::td/following-sibling::td[5]"

test("espn",async({page})=>{
    let palyer_name="Tendulkar";
    let attr="Runs";
    await page.goto("https://www.espncricinfo.com/records/most-runs-in-career-83548");
    let headers=await page.locator("//table/thead//td").allTextContents();
    console.log(headers);
    let attr_in=headers.indexOf(attr);
    console.log(attr_in)
    let result=await page.locator(//table/tbody//tr//td//span[contains(text(),'${palyer_name}')]/ancestor::td/following-sibling::td[${attr_in}]).textContent();
    console.log(result)
    
    
})*/
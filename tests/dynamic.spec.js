import {test} from'@playwright/test';

test('relationship', async ({page})=>{

    await page.goto("https://www.flipkart.com/")

    // preceding-sibling
    const white = await page.locator("//div[text()='White']//preceding-sibling::input[@type='checkbox']");
   
    // white to black using ancestor,following=sibling,descendant
    const wtob = await page.locator('//div[text()="White"]//ancestor::div[@title="White"]//following-sibling::div[@title="Black"]//descendant::div[text()="Black"]')
    
    // XL to S using parent,precedding-sibling,child
//a[text()='XL']//parent::li//preceding-sibling::li[@id="swatch-0-size"]//child::a
})
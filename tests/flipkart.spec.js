import {test} from'@playwright/test';

test("flipkart testing",async ({page})=>{

    await page.goto("https://www.flipkart.com/");
   const flipFash = await page.locator("//span[text()='Fashion']").hover();
   const flipTshirt = await page.locator(`//a[text()="Men's T-Shirts"]`).click();

   await page.waitForTimeout(2000);
   const totalCont = await page.locator("//div[@class='hZ3P6w']");
   const totaltxt = await totalCont.count();
   console.log("total_Product_Count :",totaltxt);
   
})
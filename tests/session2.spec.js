import {test} from'@playwright/test';

test("session handling",async ({browser})=>{
    const context = await browser.newContext();
    // const contwo = await browser.newContext();
    const page = await context.newPage();
    const pagetwo = await context.newPage();

    await page.goto("https://www.amazon.in/");
    const searchbtn = await page.locator("//input[@id='twotabsearchtextbox']");
    await searchbtn.fill("realme");
    const searchclickbtn = await page.locator("//input[contains(@id,'submit-button')]");
    await searchclickbtn.click();
    await page.waitForLoadState();

    await pagetwo.waitForLoadState();
    await pagetwo.goto("https://www.flipkart.com/");
    const searchbtntwo = await pagetwo.locator('//input[@type="text"]');
    await searchbtntwo.fill("iphone");
    const searchclickbtntwo = await pagetwo.locator('//button[@type="submit"]');
    await searchclickbtntwo.click();
})
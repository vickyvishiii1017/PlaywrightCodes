import {test} from'@playwright/test';

test("window handling", async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.amazon.in/");
    const searchbtn = await page.locator("//input[@id='twotabsearchtextbox']");
    await searchbtn.fill("iphone");
    const searchclickbtn = await page.locator("//input[contains(@id,'submit-button')]");
    await searchclickbtn.click();

    const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        page.locator("(//h2[contains(@aria-label,'iPhone')])[1]").click()
    ])

    await newPage.waitForLoadState();
    await page.bringToFront();
    await newPage.screenshot({path:"screenshot/amazon.png"});
})
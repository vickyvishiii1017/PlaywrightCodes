import{expect, test} from "@playwright/test";

test("Browser Launch", async({page})=>{

    await page.goto("https://www.instagram.com/");
    const title = await page.title();
    console.log(title);

    await expect(title).toBe("Instagram");
    await expect(page).toHaveTitle("Instagram");

    const url = await page.url();
    console.log(url);
    
    await expect(url).toContain("insta");
    await expect(page).toHaveURL("https://www.instagram.com/");
     
})
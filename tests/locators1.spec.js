/*import{test} from '@playwright/test';

test('google',async({page})=>{

    await page.goto("https://www.google.com/");
    const searchGoogle = await page.locator('//textarea[@id="APjFqb"]');
    await searchGoogle.fill('hi google');
    const imageGoogle = await page.locator("//a[text()='Images']");
    await imageGoogle.click();
    const indexBased = await page.locator("(//input[@name='btnK'])[2]");
    await indexBased.click();
      await page.pause();


})
// const loginbtn= page.locator('div').filter({ hasText: /^Log in$/ }).first();
//locator('div').filter({ hasText: /^Log in$/ }).first()
      // await page.waitForTimeout(7000);
    //await page.screenshot()
// getByRole('button', { name: 'I\'m Feeling Lucky' })
*/

import{test} from"@playwright/test";

test("title",async ({page})=>{

await page.goto("https://demo.automationtesting.in/Alerts.html");

await page.once("dialog",async (dialog)=>{
console.log(dialog.message());
dialog.accept()
})

const al2= await page.locator('//button[@onclick="alertbox()"]');
await al2.click();

const al3= await page.locator('//a[text()="Alert with OK & Cancel "]');
await al3.click();

await page.once("dialog",async(dialog)=>{
console.log(dialog.message());
await dialog.dismiss();
}
)

const al4=await page.locator('//button[@onclick="confirmbox()"]');
await al4.click();
const al5=await page.locator('//a[text()="Alert with Textbox "]');
await al5.click();

await page.once("dialog",async(dialog)=>{
console.log(dialog.message());
console.log(dialog.defaultValue());
dialog.accept()


})

const al6=await page.locator('//button[@onclick="promptbox()"]');
await al6.click();
}
)
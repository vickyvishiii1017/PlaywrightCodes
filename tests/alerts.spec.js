import {test} from'@playwright/test';

test('Alerts handling',async ({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html");

    await page.once('dialog', async (dialog)=>{
        console.log(dialog.message());
        dialog.accept();
        
    })

    const firstalert = await page.locator("//button[@onclick='alertbox()']");
    await firstalert.click();

    const secondalert = await page.locator("//a[text()='Alert with OK & Cancel ']");
    await secondalert.click();

    await page.once('dialog', async (dialog)=>{
        console.log(dialog.message());
    await dialog.dismiss();
    })

    const confirmalert = await page.locator('//button[@onclick="confirmbox()"]');
    await confirmalert.click();

    const thirdalert = await page.locator("//a[text()='Alert with Textbox ']");
    await thirdalert.click();

    await page.once('dialog', async (dialog)=>{
        console.log(dialog.message());
        console.log(dialog.defaultValue());
        dialog.accept("Im vikki");
    })

    const scbalert = await page.locator('//button[@onclick="promptbox()"]');
    await scbalert.click();

    const textcon = await page.locator("//p[contains(text(),'vikki')]");
    await console.log(textcon.textContent());
    
}) 
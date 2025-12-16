import {test} from'@playwright/test';

test("cricket",async ({page})=>{

    let player="Dhoni"
    let score = "Runs"

    await page.goto("https://www.espncricinfo.com/records/most-runs-in-career-83548");
// await page.waitForLoadState();
 
    const totalRow = await page.locator("//table/thead//td").allTextContents();
    await page.waitForTimeout(6000);
    console.log(totalRow);
    const scorerun_Index = totalRow.indexOf(score);
    console.log(scorerun_Index)

    const coloumn = await page.locator(`//table/tbody/tr//td//span[contains(text(),'${player}')]//ancestor::td//following-sibling::td[${scorerun_Index}]`).allTextContents();
    console.log(coloumn);

})
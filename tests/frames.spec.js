import {test} from'@playwright/test';

test('frames handling',async ({page})=>{
    await page.goto("https://demo.automationtesting.in/Frames.html");
   const singleframe = await page.frameLocator("//iframe[@id='singleframe']");
  const sinfmetxt = await singleframe.locator("//input[@type='text']");
  await sinfmetxt.fill("single frame");

 const iframebtn = await page.locator("//a[text()='Iframe with in an Iframe']");
 await iframebtn.click();

const outerframe = await page.frameLocator("//iframe[@src='MultipleFrames.html']");
const innerframe = await outerframe.frameLocator("//iframe[@src='SingleFrame.html']");
const secfrmtxt = await innerframe.locator("//input[@type='text']");
await secfrmtxt.fill("second frame");
})
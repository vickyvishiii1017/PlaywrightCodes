import {test} from'@playwright/test';

test('Dropdown',async ({page})=>{
    await page.goto("https://letcode.in/dropdowns");
    const fruits = await page.locator("//select[@id='fruits']");
await fruits.selectOption({label:"Mango"});
await fruits.selectOption({value:"1"});
await fruits.selectOption({index:2});

const frtex = await fruits.locator("option:checked").textContent();
console.log(frtex);


const multiple = await page.locator("//select[@id='superheros']");
await multiple.selectOption([{label:'Ant-Man'},{value :'bt'},{index:7},{label :'Captain America'}]);
const multext = await multiple.locator("option:checked").allTextContents();
console.log(multext);

})
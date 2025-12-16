import {test} from'@playwright/test';

test('myntra',async({page})=>{

    await page.goto("https://www.myntra.com/");
    const kidssec = await page.locator("//a[text()='Kids' and @data-group='kids']");
    await kidssec.hover();

    const kidtot = await page.locator("//a[text()='Boys Clothing']//parent::li//following-sibling::li//child::a[text()='T-Shirts']");
    await kidtot.click();

    await page.waitForTimeout(2000);
   const nextpage = await page.locator("//li[@class='product-base']").count();
   console.log("total_product_Count is ",nextpage);

   const total = await page.locator('//li[@class="product-base"]//descendant::div[@class="product-price"]//span[@class="product-discountedPrice" or text() and not(@class)]');
   const sum=await total.count();
   console.log("total count:",sum);

  //  await page.waitForTimeout(3000);
  //  const names = await page.locator("//h3[@class='product-brand']");
   
  //  const nametxt=await names.allTextContents();
//    console.log(nametxt);
   

//    const stri =nametxt.toString();
   
  const totaltext=  await total.allTextContents();
//   console.log(totaltext);
  const str=totaltext.toString();
  console.log(str.replaceAll("Rs. ",""));
  
   let min=totaltext[0];
   let n;
   for(let i=1;i<totaltext.length;i++){
    if(totaltext[i]<min){
        min=totaltext[i] 
        n=i 
    }   
   }
    // console.log("min price is",min);

    const mini =min.replaceAll("Rs. ","");
    console.log("min price is ",mini);
    // console.log("product name of min price :",nametxt[n]);
    
    const prname = page.locator(`//li[@class="product-base"]//descendant::div[@class="product-price"]//span[@class="product-discountedPrice" and text()='${mini}' or (text() = '${mini}' and not(@class))]/ancestor::div[@class="product-productMetaInfo"]/h3`)
    const prnname = await prname.allTextContents();
    console.log(prnname);

   console.log("the minimum price is ",mini," and the product names are",prnname);
})
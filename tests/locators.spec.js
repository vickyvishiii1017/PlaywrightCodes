import { test } from '@playwright/test';

test('application', async ({ page }) => {

  await page.goto("https://www.instagram.com/");
  const userName = await page.locator("//input[@name='username']");
  await userName.fill("vicky");
  const pwd = await page.locator("//input[@name='password']");
  await pwd.fill("12351412526");
  const loginbtn = await page.locator('//button[@type="submit"]');
  await loginbtn.click();

})
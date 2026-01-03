import { test } from "@playwright/test";
import { DummyForm } from "../../pages/DummyForm";
import { SelectorData } from "../../test_data/userCredentials";

test('SelectorHub', async ({ page }) => {
    const testData = new SelectorData(page);
    const form = new DummyForm(page);
    await page.pause();
    await form.NavigateToApp(testData.URL);
    await form.UserEmail(testData.username);
    await form.UserPassword(testData.pass);
    await form.UserCompany(testData.company);
    await form.UserMobileNum(testData.mobilenumber);
    await form.UserCountry(testData.country);
    await form.SubmitBtn();
})
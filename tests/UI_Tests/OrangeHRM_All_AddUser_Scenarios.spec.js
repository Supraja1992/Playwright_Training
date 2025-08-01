const fs = require('fs');
const { test, expect } = require('@playwright/test');
 
// Reads the JSON file and saves it  
let objects = fs.readFileSync('./tests/TestData/OrangeHRM_AddUser_All_Scenarios.json')
const users = JSON.parse(objects);
 
for (const record of users) {
  test(`OrangeHRM AddUser Functionality: ${record.Testcase}`, async ({ page }) => {
    //console.log(record.name, record.password, record.exp_result);

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading')).toContainText('Dashboard');
    //Adding User
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('button', { name: ' Add' }).click();

  
  await page.getByText('-- Select --').first().click();
  await page.locator('.oxd-select-text').first().fill(record.UserRole);
  //await page.getByRole('option', { name: 'Admin' }).fill(record.UserRole);
  await page.getByText('-- Select --').click();
  await page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text').fill(record.Status);
  //await page.getByRole('option', { name: 'Enabled' }).fill(record.Status);
  await page.getByRole('textbox').nth(2).click();
//   const d = new Date(); 
//  let ms = d.getMilliseconds(); 
//  const ExpUserName = 'JhonPaul' + ms;
  await page.getByRole('textbox').nth(2).fill(record.Username); 
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill(record.Password);
  await page.getByRole('textbox').nth(4).click();
  await page.getByRole('textbox').nth(4).fill(record.ConfirmPassword);
  await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox',{ name: 'Type for hints...' }).fill(record.EmployeeName); 
  await page.getByRole('option').nth(1).click(); 
  await page.locator('form i').nth(1).click(); 
   
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(2000)
  
   if ('Success Successfully Saved' == record.Exp_Result) {
      await expect(page.getByRole('columnheader', { name: 'Username ' })).toBeVisible();
      //await expect(page.getByRole('heading', { name: 'Dashboard' })).toHaveText(record.exp_res);
      await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();
      await page.waitForTimeout(2000)
      await page.getByRole('menuitem', { name: 'Logout' }).click();
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
      await page.waitForLoadState(); 
 
    } 
    
  // //Verifing the User by search
  // await expect(page.getByRole('columnheader', { name: 'Username ' })).toBeVisible();
  // await expect(page.getByText(ExpUserName)).toBeVisible(); 
  //   //User Logout
  //  await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();
  // await page.getByRole('menuitem', { name: 'Logout' }).click();
  // await expect(page.getByRole('button')).toContainText('Login');
});
}

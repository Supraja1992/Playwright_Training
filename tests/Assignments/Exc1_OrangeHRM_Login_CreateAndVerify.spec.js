import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading')).toContainText('Dashboard');
    //Adding User
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByText('-- Select --').first().click();
  await page.getByRole('option', { name: 'Admin' }).click();
  await page.getByText('-- Select --').click();
  await page.getByRole('option', { name: 'Enabled' }).click();
  await page.getByRole('textbox').nth(2).click();
  const d = new Date(); 
 let ms = d.getMilliseconds(); 
 const ExpUserName = 'JhonPaul' + ms;

  await page.getByRole('textbox').nth(2).fill(ExpUserName); 
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('Paul123');
  await page.getByRole('textbox').nth(4).click();
  await page.getByRole('textbox').nth(4).fill('Paul123');
  await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox',{ name: 'Type for hints...' }).fill('a'); 
  await page.getByRole('option').nth(1).click(); 
  await page.locator('form i').nth(1).click(); 
   
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(2000)
  //await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
    
  //Verifing the User by search
  await expect(page.getByRole('columnheader', { name: 'Username ' })).toBeVisible();
  await expect(page.getByText(ExpUserName)).toBeVisible(); 
    //User Logout
   await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(page.getByRole('button')).toContainText('Login');
});
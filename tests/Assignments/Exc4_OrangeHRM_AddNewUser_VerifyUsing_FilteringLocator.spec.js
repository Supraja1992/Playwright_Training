import { test, expect } from '@playwright/test'; 

 

test('OrangeHRM_AddUser_VerifyUser', async ({ page }) => { 

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); 

  await page.getByRole('textbox', { name: 'Username' }).click(); 

  await page.getByRole('textbox', { name: 'Username' }).fill('Admin'); 

  await page.locator('div').filter({ hasText: /^Password$/ }).nth(1).click(); 

  await page.getByRole('textbox', { name: 'Password' }).fill('admin123'); 

  await page.getByRole('button', { name: 'Login' }).click(); 

  await expect(page.getByRole('heading')).toContainText('Dashboard'); 

  await page.getByRole('link', { name: 'Admin' }).click(); 

  await page.getByRole('button', { name: ' Add' }).click(); 

  await expect(page.getByRole('heading', { name: 'Add User' })).toBeVisible(); 

  await page.getByText('-- Select --').first().click(); 

  await page.getByRole('option', { name: 'Admin' }).click(); 

  await page.getByRole('textbox', { name: 'Type for hints...' }).click(); 

  await page.getByRole('textbox', { name: 'Type for hints...' }).fill('R'); 

  await page.getByRole('option').nth(1).click(); 

  await page.locator('form i').nth(1).click(); 

  await page.getByRole('option', { name: 'Enabled' }).click(); 

  await page.getByRole('textbox').nth(2).click(); 

  const date = new Date(); 

  const userName = 'Ravi' + date.getTime(); 

  await page.getByRole('textbox').nth(2).fill(userName); 

  await page.getByRole('textbox').nth(3).fill('Test123'); 

  await page.getByRole('textbox').nth(4).fill('Test123'); 

  await page.getByRole('button', { name: 'Save' }).click(); 

  await page.waitForTimeout(2000) 

  await expect(page.getByRole('heading', { name: 'System Users' })).toBeVisible(); 

  await expect(page.locator("div.oxd-table-card") 

    .filter({ hasText: userName })).toContainText(userName) 

  await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click(); 

  await page.getByRole('menuitem', { name: 'Logout' }).click(); 

  await expect(page.getByRole('button')).toContainText('Login'); 

 

}); 

 
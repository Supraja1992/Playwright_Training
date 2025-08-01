import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
// Step 1: Login
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForLoadState('networkidle');
  await expect(page.locator("//h6[.='Dashboard']")).toContainText('Dashboard');  

    
  // Step 2: Navigate to Admin section and add new user
  await page.getByRole('link', { name: 'Admin' }).click();
 await expect(page.getByRole('button', { name: ' Add' })).toBeVisible();  
  await page.getByRole('button', { name: ' Add' }).click();  
  await expect(page.locator('#app')).toContainText('Add User');  
  await page.getByText('-- Select --').first().click();  
  await page.getByRole('option', { name: 'ESS' }).click();  
  await page.getByRole('textbox', { name: 'Type for hints...' }).fill('a');  
  await page.getByRole('option').nth(1).click();  
  await page.getByText('-- Select --').click();  
  await page.getByRole('option', { name: 'Enabled' }).click(); 
  
  //A unique username is adding  
  const d = new Date();   
  let ms = d.getMilliseconds();   
  var username = "TestUser"+ms;  
  await page.getByRole('textbox').nth(2).fill(username);  
  await page.getByRole('textbox').nth(3).fill('test@123');  
  await page.getByRole('textbox').nth(4).fill('test@123');  
  await page.getByRole('button', { name: 'Save' }).click();  
 // Verify that the user has been successfully added  
  await expect(page.getByText('SuccessSuccessfully Saved')).toContainText('Successfully Saved');  
  await expect(page.getByRole('button', { name: ' Add' })).toBeVisible({timeout:60000});  
  await page.url().includes("admin/viewSystemUsers");  
  await expect(page.getByText(username)).toBeVisible({timeout:60000});   

//Update an User (Example: Click Edit button of first row, update field, save)
 
 await page.locator("//div[text()='"+username+"']/../following-sibling::div/div[text()='ESS']").click();  
 await page.locator("//div[text()='"+username+"']/../following-sibling::div//i[contains(@class,'bi-pencil-fill')]/parent::button").click();  
  await page.getByText('-- Select --').first().click();  
  await page.getByRole('option', { name: 'Admin' }).click();  
  await page.getByRole('button', { name: 'Save' }).click();  
 // Verify that the user has been successfully updated
 // Optional: Wait for success notification 
 await page.waitForSelector('text=Successfully Updated');
 await page.waitForTimeout(2000)
 await expect(page.getByRole('button', { name: ' Add' })).toBeVisible({timeout:60000});  
 await page.url().includes("admin/viewSystemUsers");  
 await expect(page.locator("//div[text()='"+username+"']/../following-sibling::div/div[text()='Admin']")).toBeVisible({timeout:60000});  

 //User Logout
   await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(page.getByRole('button')).toContainText('Login');
  // await page.getByRole('row', { class: 'oxd-table-cell oxd-padding-cell' }).getByRole('button').nth(1).click(); 
  // await page.getByRole('heading', { name: 'Edit User' }).click();
  // await page.locator('form i').nth(1).click();
  // await page.getByRole('option', { name: 'Disabled' }).click();
  //   await page.click('button:has-text("Save")');

  // Optional: Wait for success notification
  // await page.waitForSelector('text=Successfully Updated');

  // Step 3: Delete an Order (Example: Click Delete button of first row, confirm delete)
  // await page.getByRole('row', { class: 'oxd-table-cell oxd-padding-cell' }).getByRole('button').nth(2).click();
  // await page.click('button:has-text("Yes, Delete")'); // Confirm dialog

  // Optional: Wait for deletion success message
  // await page.waitForSelector('text=Successfully Deleted');

  
});
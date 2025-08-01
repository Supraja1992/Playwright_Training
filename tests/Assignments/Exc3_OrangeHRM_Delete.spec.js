import { test, expect } from '@playwright/test';  
test('test', async ({ page }) => {  
 // Step 1: Login in  
 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');  
await page.getByRole('textbox', { name: 'Username' }).fill('Admin');  
await page.getByRole('textbox', { name: 'Password' }).fill('admin123');  
await page.getByRole('button', { name: 'Login' }).click();  
await expect(page.locator("//h6[.='Dashboard']")).toContainText('Dashboard');  
// Navigate to the Admin section and add a new user  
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
// A unique username is to be added  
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
//Delete the user that was just created  
await page.locator("//div[text()='"+username+"']/../following-sibling::div/div[text()='ESS']").click();  
await page.locator("//div[text()='"+username+"']/../following-sibling::div//i[contains(@class,'bi-trash')]/parent::button").click();  
await page.getByRole('button', { name: ' Yes, Delete' }).click();  
await page.waitForTimeout(5000); // Wait for the deletion to complete 
// Optional: Wait for deletion success message
//await page.waitForSelector('text=Successfully Deleted'); 
expect(page.locator('.orangehrm-container')).not.toContainText(username)  
// Log out of the application  
await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();   
await page.getByRole('menuitem', { name: 'Logout' }).click();   
await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();   
});  

import { test, expect } from '@playwright/test'; import { readFileSync } from 'fs'; 

// Reads the JSON file and saves it 

let objects = readFileSync('./tests/TestData/OrangeHRM_AddUser_All_Scenarios.json') 
const testData = JSON.parse(objects); 

test.describe('Orange Application', () => { let page; // let ExpUserName; 

test.beforeAll(async ({ browser }) => { 
 
    page = await browser.newPage(); 
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); 
    await page.getByRole('textbox', { name: 'Username' }).click(); 
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin'); 
    await page.locator('div').filter({ hasText: /^Password$/ }).nth(1).click(); 
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123'); 
    await page.getByRole('button', { name: 'Login' }).click(); 
    await expect(page.getByRole('heading')).toContainText('Dashboard'); 
 
}); 
 
for (const data of testData) { 
    test(`Create Order - Verify Order: ${data.TestCaseID}`, async () => { 
        await page.getByRole('link', { name: 'Admin' }).click(); 
        await page.getByRole('button', { name: ' Add' }).click(); 
        await expect(page.getByRole('heading', { name: 'Add User' })).toBeVisible(); 
        await page.getByText('-- Select --').first().click(); 
        if(data.UserRole !=""){ 
            await page.getByRole('option', { name: data.UserRole }).click(); 
        } 
        await page.getByRole('textbox', { name: 'Type for hints...' }).click(); 
        await page.getByRole('textbox', { name: 'Type for hints...' }).fill(data.EmployeeName); 
        //await page.getByText('r').click(); 
        if(data.EmployeeName.length===1){ 
            await page.getByRole('option').nth(1).click(); 
        } 
        await page.locator('form i').nth(1).click(); 
        if(data.Status !=""){ 
            await page.getByRole('option', { name: data.Status }).click(); 
        } 
        await page.getByRole('textbox').nth(2).click(); 
        const date = new Date(); 
 
        let userName 

    if(data.UserName==="User1234"){ 
        userName = data.UserName + date.getTime(); 
         await page.getByRole('textbox').nth(2).fill(userName); 
        } 
        else { 
         await page.getByRole('textbox').nth(2).fill(data.UserName); 
        } 
        await page.getByRole('textbox').nth(3).fill(data.Password); 
        await page.getByRole('textbox').nth(4).fill(data.ConfirmPassword); 
        await page.getByRole('button', { name: 'Save' }).click(); 
 
        let msg 
        switch(data.Result){ 
        case data.UserName: 
            await page.waitForTimeout(3000); 
            await expect(page.getByRole('heading', { name: 'System Users' })).toBeVisible(); 
            await page.getByRole('textbox').nth(1).fill(userName); 
            await page.getByRole('button', { name: 'Search' }).click(); 
            await page.waitForSelector("//div[normalize-space()='Username']"); 
            await page.getByText(userName).click(); 
            await expect(page.getByRole('table')).toContainText(data.Result); 
            break 
        case "Should have at least 7 characters" : 
        case "Your password must contain minimum 1 number": 
        case "Your password must contain minimum 1 lower-case letter": 
            await expect(page.locator("//label[text()='Password']/../following-sibling::span[contains(@class,'error-message')]")).toHaveText(data.Result) 
            break 
        case "Passwords do not match": 
            await expect(page.locator("//label[text()='Confirm Password']/../following-sibling::span[contains(@class,'error-message')]")).toHaveText(data.Result) 
            break 
        case "Should be at least 5 characters": 
        case "Already exists": 
            await expect(page.locator("//label[text()='Username']/../following-sibling::span[contains(@class,'error-message')]")).toHaveText(data.Result) 
            break 
        case "Invalid": 
           await expect(page.locator("//label[text()='Employee Name']/../following-sibling::span[contains(@class,'error-message')]")).toHaveText(data.Result) 
           break 
        default: 
           await expect(page.locator("//div[@class='oxd-input-group__label-wrapper' ]/following-sibling::span[text()='Required']")).toContainText(data.Result) 

     if(data.Password==="" && data.ConfirmPassword !=""){ 

                await expect(page.locator("//label[text()='Confirm Password']/../following-sibling::span[contains(@class,'error-message')]")).toHaveText("Passwords do not match")} 

            
        } 
       
    }); 
} 
test.afterAll(async () => { 
    await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();  
    await page.getByRole('menuitem', { name: 'Logout' }).click(); 
    await expect(page.getByRole('button')).toContainText('Login'); 
 
}); 
});
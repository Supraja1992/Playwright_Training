import { test, expect } from '@playwright/test';
import { HomePage } from '../../../page-objects/HomePage';
import { LoginPage } from '../../../page-objects/LoginPage';
import { ForgetPasswordPage } from '../../../page-objects/ForgetPasswordPage';

test.describe('Forgot Password Flow', () => {
  test('User can request password reset with valid email', async ({ page }) => {
    // Instantiate page objects
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const forgetPasswordPage = new ForgetPasswordPage(page);

    // Navigate to ZeroBank home page
    await page.goto('http://zero.webappsecurity.com/index.html');

    // Go to Login Page
    await homePage.clickOnSignIn();

    // Click on 'Forgot your password?' link
    await loginPage.clickonForgetPasswordLink();

    // Define test email
       const email = 'testuser@example.com';
    
       // Enter email and submit
      await forgetPasswordPage.enterEmailAndSendRequest(email);
    
      // Assert confirmation message
    await forgetPasswordPage.assertConfirmationMessage(email);
  });
});

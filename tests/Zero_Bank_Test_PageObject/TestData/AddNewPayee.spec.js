const { test, expect } = require('@playwright/test');
const { AddNewPayeepage } = require('../../../page-objects/AddNewPayeePage');
const { PayBillsPage } = require('../../../page-objects/PayBillsPage');
const { LoginPage } = require('../../../page-objects/LoginPage');
const { HomePage } = require('../../../page-objects/HomePage');

test('User can add a new payee successfully', async ({ page }) => {
  // Page object instances
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  const payBillsPage = new PayBillsPage(page);
  const addNewPayeePage = new AddNewPayeepage(page);

  // Go to Zero Bank main page
  await page.goto('http://zero.webappsecurity.com/index.html');

  // Sign in
  await homePage.clickOnSignIn();
  await loginPage.login('username', 'password');
  
  await page.waitForLoadState('networkidle');
  await page.goto('http://zero.webappsecurity.com/bank/transfer-funds.html');

  // Click on "Pay Bills"
  await page.click('#pay_bills_tab');

  // Navigate to "Add New Payee" tab
  await payBillsPage.clickOnPayBillsTab('Add New Payee');

  // Enter new payee details
  const payeeName = 'John Doe';
  const payeeAddress = '123 Broadway Ave, NY';
  const account = '1234567890';
  const payeeDetail = 'Electric company';

  await addNewPayeePage.enterNewPayeeDetails(payeeName, payeeAddress, account, payeeDetail);

  // Assert success message
  await addNewPayeePage.assertSuccessMessage(payeeName);
});

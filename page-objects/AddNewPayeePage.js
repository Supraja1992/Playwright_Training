//import { expect, Locator, Page } from '@playwright/test' 
const { expect, Locator, Page } = require('@playwright/test');

exports.AddNewPayeepage = class AddNewPayeepage {
 page = Page
 whoAreYouPaying = Locator
 payeeName = Locator
 payeeAddress = Locator
 payeeDetail = Locator
 account = Locator
 addButton = Locator
 successMessage = Locator

 constructor(page = Page) {

 this.page = page
 this.whoAreYouPaying = page.locator("//h2[@class='board-header']")
 this.payeeName = page.locator('#np_new_payee_name')
 this.payeeAddress = page.locator('#np_new_payee_address')
 this.payeeDetail = page.locator("//*[@id='np_new_payee_details']")
 this.account = page.locator('#np_new_payee_account')
 this.addButton = page.locator("//*[@id='add_new_payee']")
 this.successMessage = page.locator('#alert_content')
 }

 async enterNewPayeeDetails(payeeName = string, payeeAddress = string, account = string, payeeDetail = string) {
 await this.payeeName.type(payeeName)
 await this.payeeAddress.type(payeeAddress)
 await this.account.type(account)
 await this.payeeDetail.type(payeeDetail)
 await this.addButton.click()
 }

 async assertSuccessMessage(payeeName = string) {
 await expect(this.successMessage).toBeVisible()
 await expect(this.successMessage).toContainText(`The new payee ${payeeName} was successfully created.`)
 }
}

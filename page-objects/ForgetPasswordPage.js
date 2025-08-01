//import { expect, Locator, Page } from '@playwright/test' 
import { expect, Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';
export class ForgetPasswordPage extends AbstractPage {
 emailInput = Locator
 sendPasswordButton = Locator
 confirmMessage = Locator

 // Init selectors using constructor 
 constructor(page = Page) {
 //this.page = page
 super(page);
 this.forgottenPasswordHeader= page.locator('text=Forgotten Password')
 this.emailInput = page.locator('#user_email')
 this.sendPasswordButton = page.locator("//input[@value='Send Password']")
 this.confirmMessage= page.locator("(//div[@class='row'])[1]")

 }
 // Define login page methods 
 async enterEmailAndSendRequest(email = string) {
 await this.emailInput.type(email)
 await this.sendPasswordButton.click()
}

 async assertConfirmationMessage(email= string) {
    await expect(this.confirmMessage).toBeVisible()
 await expect(this.confirmMessage).toContainText(`Your password will be sent to the following email: ${email}`) 
 }
}
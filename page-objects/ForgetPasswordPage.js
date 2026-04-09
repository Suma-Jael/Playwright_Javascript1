//import { expect, Locator, Page } from '@playwright/test'
import { expect, Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class LoginPage extends AbstractPage {
//exports.LoginPage = class LoginPage {
  // Define selectors
  // readonly page: Page
  emailInput = Locator
  sendPasswordButton = Locator
  forgotPasswordText = Locator
  forgotpasswordTitle = Locator
  confirmationText = Locator
  // Init selectors using constructor
  constructor(page = Page) {
    // this.page = page
    this.emailInput = page.getByRole('textbox', { name: 'Email' })
    this.sendPasswordButton = page.getByRole('button')
    this.forgotPasswordText = page.getByText('So you forgot your password? Give us your email address and we will email it to you.', { exact: true })
    this.ForgotpasswordTitle = page.getByRole('heading', { name: 'Forgotten Password' })
    this.confirmationText = page.locator("a[href='/forgot-password.html']") 
    
  }

  // Define ForgotPassword page methods
  async email(emailInput) {
    await this.emailInput.type(this.emailInput) 
    await this.sendPasswordButton.click()    
  }

  async assertForgotPasswordText() {
    await expect(this.forgotPasswordText).toHaveText('So you forgot your password? Give us your email address and we will email it to you.')
  }
  async assertforgotPasswordTitle() {
    await expect(this.forgotpasswordTitle).toContainText('Forgotten Password')
  }

  async assertConfirmationMessage() {
    await expect(this.confirmationText).toContainText('Your password will be sent to the following email:'+email)
  
  }
}


  // async snapshotLoginForm() {
  //   await expect(this.page.screenshot()).toMatchSnapshot('login-form.png')
  // }

  // async snapshotErrorMessage() {
  //   await expect(this.errorMessage.screenshot()).toMatchSnapshot('login-error.png')
  // }

   // async enterUserName(username = string) {
  //   await this.usernameInput.type(username)
  // }
  
  // async enterPassword(password = string) {
  //   await this.passwordInput.type(password)
  // }

  // async clickOnSignInButton() {
  //   await this.submitButton.click()
  // }
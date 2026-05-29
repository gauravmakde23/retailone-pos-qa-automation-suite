// LoginPage.js
// Page Object for the RetailOne POS Login Screen
// Synthetic demo project — no real credentials used

class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators — these match the HTML elements in index.html
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton   = page.locator('#login-btn');
    this.successMsg    = page.locator('#success-msg');
    this.errorMsg      = page.locator('#error-msg');
  }

  // Navigate to the login page
  async goto() {
    await this.page.goto('http://localhost:3000');
  }

  // Perform login action
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Get success message text
  async getSuccessMessage() {
    await this.successMsg.waitFor({ state: 'visible' });
    return await this.successMsg.innerText();
  }

  // Get error message text
  async getErrorMessage() {
    await this.errorMsg.waitFor({ state: 'visible' });
    return await this.errorMsg.innerText();
  }
}

module.exports = { LoginPage };
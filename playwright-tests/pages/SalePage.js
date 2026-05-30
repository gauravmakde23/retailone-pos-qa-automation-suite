// SalePage.js
// Page Object for RetailOne POS New Sale Screen

class SalePage {
  constructor(page) {
    this.page = page;
    this.cashierIdInput  = page.locator('#cashier-id');
    this.storeIdInput    = page.locator('#store-id');
    this.paymentModeSelect = page.locator('#payment-mode');
    this.saleButton      = page.locator('#sale-btn');
    this.saleResult      = page.locator('#sale-result');
    this.saleNavBtn      = page.locator('nav button', { hasText: 'New Sale' });
  }

  async goto() {
    await this.page.goto('http://localhost:3000');
    await this.saleNavBtn.click();
  }

  async completeSale(cashierId, storeId, paymentMode) {
    await this.cashierIdInput.fill(cashierId);
    await this.storeIdInput.fill(storeId);
    await this.paymentModeSelect.selectOption(paymentMode);
    await this.saleButton.click();
  }

 async getResultText() {
    await this.saleResult.waitFor({ state: 'visible', timeout: 15000 });
    return await this.saleResult.innerText();
  }
}

module.exports = { SalePage };
// ProductPage.js
// Page Object for RetailOne POS Product Search Screen

class ProductPage {
  constructor(page) {
    this.page = page;
    this.productCodeInput = page.locator('#product-code');
    this.searchButton     = page.locator('#search-btn');
    this.productResult    = page.locator('#product-result');
    this.productNavBtn    = page.locator('nav button', { hasText: 'Product Search' });
  }

  async goto() {
    await this.page.goto('http://localhost:3000');
    await this.productNavBtn.click();
  }

  async searchProduct(code) {
    await this.productCodeInput.fill(code);
    await this.searchButton.click();
  }

  async getResultText() {
    await this.productResult.waitFor({ state: 'visible', timeout: 15000 });
    return await this.productResult.innerText();
  }
}

module.exports = { ProductPage };
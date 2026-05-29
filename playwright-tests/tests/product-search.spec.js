// product-search.spec.js
// Automated UI tests for RetailOne POS Product Search
// All product codes and data are synthetic

const { test, expect } = require('@playwright/test');
const { ProductPage } = require('../pages/ProductPage');

test.describe('RetailOne POS - Product Search Module', () => {

  test('TC007 - Search active product by product code should show product details', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto();
    await productPage.searchProduct('PRD001');
    const result = await productPage.getResultText();
    expect(result).toContain('Product Found');
    expect(result).toContain('Whole Milk 2L');
    expect(result).toContain('ACTIVE');
  });

  test('TC008 - Search product by barcode should find correct product', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto();
    await productPage.searchProduct('5000000002');
    const result = await productPage.getResultText();
    expect(result).toContain('Product Found');
    expect(result).toContain('Brown Bread 800g');
  });

  test('TC009 - Search inactive product should show INACTIVE status', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto();
    await productPage.searchProduct('PRD003');
    const result = await productPage.getResultText();
    expect(result).toContain('INACTIVE');
  });

  test('TC010 - Search stop-sale product should show STOP_SALE status', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto();
    await productPage.searchProduct('PRD004');
    const result = await productPage.getResultText();
    expect(result).toContain('STOP_SALE');
  });

  test('TC011 - Search with invalid product code should show not found error', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto();
    await productPage.searchProduct('PRD999');
    const result = await productPage.getResultText();
    expect(result).toContain('not found');
  });

  test('TC012 - Search with empty input should show validation error', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto();
    await productPage.searchProduct('');
    const result = await productPage.getResultText();
    expect(result).toContain('Please enter');
  });

});
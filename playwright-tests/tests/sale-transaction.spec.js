// sale-transaction.spec.js
// Automated UI tests for RetailOne POS Sale Transaction
// All transaction data is synthetic

const { test, expect } = require('@playwright/test');
const { SalePage } = require('../pages/SalePage');

test.describe('RetailOne POS - Sale Transaction Module', () => {

  test('TC013 - Complete card payment sale should generate receipt', async ({ page }) => {
    const salePage = new SalePage(page);
    await salePage.goto();
    await salePage.completeSale('U001', 'ST001', 'CARD');
    const result = await salePage.getResultText();
    expect(result).toContain('RetailOne POS Receipt');
    expect(result).toContain('SUCCESS');
    expect(result).toContain('TXN-');
  });

  test('TC014 - Complete cash payment sale should show correct payment mode', async ({ page }) => {
    const salePage = new SalePage(page);
    await salePage.goto();
    await salePage.completeSale('U001', 'ST001', 'CASH');
    const result = await salePage.getResultText();
    expect(result).toContain('CASH');
    expect(result).toContain('SUCCESS');
  });

  test('TC015 - Complete gift card payment sale should succeed', async ({ page }) => {
    const salePage = new SalePage(page);
    await salePage.goto();
    await salePage.completeSale('U001', 'ST001', 'GIFT_CARD');
    const result = await salePage.getResultText();
    expect(result).toContain('GIFT_CARD');
    expect(result).toContain('SUCCESS');
  });

  test('TC016 - Sale receipt should show correct total amount', async ({ page }) => {
    const salePage = new SalePage(page);
    await salePage.goto();
    await salePage.completeSale('U001', 'ST001', 'CARD');
    const result = await salePage.getResultText();
    expect(result).toContain('5.03');
  });

  test('TC017 - Sale receipt should contain store and cashier details', async ({ page }) => {
    const salePage = new SalePage(page);
    await salePage.goto();
    await salePage.completeSale('U001', 'ST001', 'CARD');
    const result = await salePage.getResultText();
    expect(result).toContain('ST001');
    expect(result).toContain('U001');
  });

});
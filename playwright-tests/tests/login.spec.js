// login.spec.js
// Automated UI tests for RetailOne POS Login
// Covers: valid login, invalid login, empty fields, role validation
// All test data is synthetic — no real users or credentials

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

// ── Test Suite: Login Module ───────────────────────────────
test.describe('RetailOne POS - Login Module', () => {

  // ── Test 1: Valid Cashier Login ──────────────────────────
  test('TC001 - Valid cashier login should show success message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Go to login page
    await loginPage.goto();

    // Step 2: Login with valid cashier credentials
    await loginPage.login('cashier01', 'Cash@123');

    // Step 3: Verify success message appears
    const message = await loginPage.getSuccessMessage();
    expect(message).toContain('Login successful');
    expect(message).toContain('cashier01');
  });

  // ── Test 2: Valid Manager Login ──────────────────────────
  test('TC002 - Valid manager login should show STORE_MANAGER role', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('manager01', 'Mgr@123');

    const message = await loginPage.getSuccessMessage();
    expect(message).toContain('Login successful');
    expect(message).toContain('STORE_MANAGER');
  });

  // ── Test 3: Invalid Password ─────────────────────────────
  test('TC003 - Invalid password should show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('cashier01', 'wrongpassword');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid');
  });

  // ── Test 4: Wrong Username ───────────────────────────────
  test('TC004 - Non-existent user should show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('fakeuser99', 'anypassword');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid');
  });

  // ── Test 5: Empty Fields ─────────────────────────────────
  test('TC005 - Empty username and password should show validation error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('', '');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Please enter both');
  });

  // ── Test 6: Empty Password Only ──────────────────────────
  test('TC006 - Empty password only should show validation error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('cashier01', '');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Please enter both');
  });

});
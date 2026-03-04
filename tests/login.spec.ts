import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginData } from '../test-data/loginData';

test.describe('Login Scenarios', () => {
  test('Positive: Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.validUser.phone, loginData.validUser.password);
    await loginPage.assertLoginSuccess();
  });

  test('Negative: Invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.validUser.phone, loginData.invalidUser.password);
    await loginPage.assertLoginFailure();
  });

  test('Negative: Invalid phone', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.invalidUser.phone, loginData.validUser.password);
    await loginPage.assertLoginFailure();
  });

  test('Negative: Empty credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', '');
    await loginPage.assertLoginFailure();
  });

  test('Negative: Empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.validUser.phone, '');
    await loginPage.assertLoginFailure();
  });

  test('Negative: Empty phone', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', loginData.validUser.password);
    await loginPage.assertLoginFailure();
  });

  test('Negative: Phone with letters', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('abcde12345', 'admin123');
    await loginPage.assertLoginFailure();
  });

  test('Negative: Password with spaces only', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('9496097703', '     ');
    await loginPage.assertLoginFailure();
  });

  test('Negative: Phone with special characters', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('!@#$%^&*()', 'admin123');
    await loginPage.assertLoginFailure();
  });
});

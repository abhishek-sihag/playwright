import { test, expect } from '../../src/fixtures/uiFixtures';
import { config } from '../../config/env';

test.describe('Login Page', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('[TC_AUTH_001] should display login form @smoke', async ({ loginPage }) => {
    await loginPage.expectLoginFormVisible();
  });

  test('[TC_AUTH_002] should login successfully with valid credentials @smoke', async ({ loginPage, page }) => {
    await loginPage.loginAndWait(
      config.users.customer.email,
      config.users.customer.password
    );

    await expect(page).toHaveURL(/account/);
  });

  test('[TC_AUTH_003] should show error for invalid password @regression', async ({ loginPage }) => {
    await loginPage.login(config.users.customer.email, 'wrongpassword');
    await loginPage.expectErrorMessage();
  });

  test('[TC_AUTH_004] should show error for non-existent email @regression', async ({ loginPage }) => {
    await loginPage.login('notarealuser@fake.com', 'anypassword');
    await loginPage.expectErrorMessage();
  });

  test('[TC_AUTH_005] should show validation error for empty email @regression', async ({ loginPage }) => {
    await loginPage.login('', 'somepassword');
    await loginPage.expectEmailError();
  });

  test('[TC_AUTH_006] should show validation error for invalid email format @regression', async ({ loginPage }) => {
    await loginPage.login('notanemail', 'somepassword');
    await loginPage.expectEmailError();
  });

  test('[TC_AUTH_007] should show validation error for empty password @regression', async ({ loginPage }) => {
    await loginPage.login(config.users.customer.email, '');
    await loginPage.expectPasswordError();
  });

  test('[TC_AUTH_008] should navigate to register page @regression', async ({ loginPage, page }) => {
    await loginPage.clickRegister();
    await expect(page).toHaveURL(/register/);
  });

  test('[TC_AUTH_009] should navigate to forgot password page @regression', async ({ loginPage, page }) => {
    await loginPage.clickForgotPassword();
    await expect(page).toHaveURL(/forgot-password/);
  });
});
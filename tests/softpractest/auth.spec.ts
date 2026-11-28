import { test, expect } from '../../fixtures/softprac.fixtures';
import { DataGenerator } from '../utils/DataGenerator';
import { config } from '../../config/env';
import { LoginPage } from './pages/LoginPage';

test.describe('Login Page', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should display login form @smoke', async ({ loginPage }) => {
    await loginPage.expectLoginFormVisible();
  });

  test('should login successfully with valid credentials @smoke', async ({ loginPage, page }) => {
    await loginPage.loginAndWait(
      config.users.customer.email,
      config.users.customer.password
    );

    await expect(page).toHaveURL(/account/);
  });

  test('should show error for invalid password @regression', async ({ loginPage }) => {
    await loginPage.login(config.users.customer.email, 'wrongpassword');
    await loginPage.expectErrorMessage();
  });

  test('should show error for non-existent email @regression', async ({ loginPage }) => {
    await loginPage.login('notarealuser@fake.com', 'anypassword');
    await loginPage.expectErrorMessage();
  });

  test('should show validation error for empty email @regression', async ({ loginPage }) => {
    await loginPage.login('', 'somepassword');
    await loginPage.expectEmailError();
  });

  test('should show validation error for invalid email format @regression', async ({ loginPage }) => {
    await loginPage.login('notanemail', 'somepassword');
    await loginPage.expectEmailError();
  });

  test('should show validation error for empty password @regression', async ({ loginPage }) => {
    await loginPage.login(config.users.customer.email, '');
    await loginPage.expectPasswordError();
  });

  test('should navigate to register page @regression', async ({ loginPage, page }) => {
    await loginPage.clickRegister();
    await expect(page).toHaveURL(/register/);
  });

  test('should navigate to forgot password page @regression', async ({ loginPage, page }) => {
    await loginPage.clickForgotPassword();
    await expect(page).toHaveURL(/forgot-password/);
  });
});

// test.describe('Register Page', () => {

//   test.beforeEach(async ({ registerPage }) => {
//     await registerPage.goto();
//   });

//   test('should display registration form @smoke', async ({ registerPage }) => {
//     await expect(registerPage.firstNameInput).toBeVisible();
//     await expect(registerPage.emailInput).toBeVisible();
//     await expect(registerPage.registerBtn).toBeVisible();
//   });

//   test('should register new user with valid data @smoke', async ({ registerPage }) => {
//     const userData = {
//       firstName: DataGenerator.registerPayload().first_name,
//       lastName: DataGenerator.registerPayload().last_name,
//       dob: '1990-01-15',
//       address: DataGenerator.addressData().address,
//       postcode: DataGenerator.addressData().postcode,
//       city: DataGenerator.addressData().city,
//       state: DataGenerator.addressData().state,
//       country: 'US',
//       phone: '5551234567',
//       email: DataGenerator.uniqueEmail(),
//       password: 'Test@12345!',
//     };

//     await registerPage.registerUser(userData);
//     await registerPage.expectRegistrationSuccess();
//   });

//   test('should show error for duplicate email @regression', async ({ registerPage }) => {
//     const payload = {
//       firstName: 'Test',
//       lastName: 'User',
//       dob: '1990-01-01',
//       address: '123 Main St',
//       postcode: '12345',
//       city: 'New York',
//       state: 'NY',
//       country: 'US',
//       phone: '5551234567',
//       email: config.users.customer.email, // already registered
//       password: 'Test@12345!',
//     };

//     await registerPage.registerUser(payload);
//     await registerPage.expectGeneralError();
//   });

//   test('should show validation errors for empty form @regression', async ({ registerPage }) => {
//     await registerPage.submitForm();
//     await registerPage.expectFieldError('firstName');
//   });
// });

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../pages/base/BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly forgotPasswordLink: Locator;
  readonly registerLink: Locator;
  readonly errorMessage: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginBtn = page.locator('[data-test="login-submit"]');
    this.forgotPasswordLink = page.locator('[data-test="forgot-password-link"]');
    this.registerLink = page.locator('[data-test="register-link"]');
    this.errorMessage = page.locator('[data-test="login-error"]');
    this.emailError = page.locator('[data-test="email-error"]');
    this.passwordError = page.locator('[data-test="password-error"]');
  }

  async goto(): Promise<void> {
    await this.navigate('/auth/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }

  async loginAndWait(email: string, password: string): Promise<void> {
    await this.login(email, password);
    await this.page.waitForURL('**/account', { timeout: 15_000 });
  }

  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async clickRegister(): Promise<void> {
    await this.registerLink.click();
    await this.page.waitForURL('**/auth/register');
  }

  // ─── Assertions ──────────────────────────────────────────────────────────────

  async expectErrorMessage(text?: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    if (text) await expect(this.errorMessage).toContainText(text);
  }

  async expectEmailError(text?: string): Promise<void> {
    await expect(this.emailError).toBeVisible();
    if (text) await expect(this.emailError).toContainText(text);
  }

  async expectPasswordError(text?: string): Promise<void> {
    await expect(this.passwordError).toBeVisible();
    if (text) await expect(this.passwordError).toContainText(text);
  }

  async expectLoginFormVisible(): Promise<void> {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginBtn).toBeVisible();
  }

  async expectLoginBtnEnabled(): Promise<void> {
    await expect(this.loginBtn).toBeEnabled();
  }
}

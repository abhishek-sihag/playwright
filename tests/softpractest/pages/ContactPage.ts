import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export class ContactPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectSelect: Locator;
  readonly messageInput: Locator;
  readonly submitBtn: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('[data-test="first-name"]');
    this.lastNameInput = page.locator('[data-test="last-name"]');
    this.emailInput = page.locator('[data-test="email"]');
    this.subjectSelect = page.locator('[data-test="subject"]');
    this.messageInput = page.locator('[data-test="message"]');
    this.submitBtn = page.locator('[data-test="contact-submit"]');
    this.successMessage = page.locator('[data-test="contact-success"]');
  }

  async goto(): Promise<void> {
    await this.navigate('/contact');
  }

  async submitContactForm(data: {
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.subjectSelect.selectOption(data.subject);
    await this.messageInput.fill(data.message);
    await this.submitBtn.click();
  }

  async expectSubmitSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible({ timeout: 10_000 });
  }

  async expectSubmitBtnDisabled(): Promise<void> {
    await expect(this.submitBtn).toBeDisabled();
  }
}

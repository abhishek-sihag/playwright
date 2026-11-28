import { chromium, FullConfig, Browser } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { config, AUTH_STATE_DIR, CUSTOMER_AUTH_FILE, ADMIN_AUTH_FILE } from './env';

/**
 * Global setup runs once before all tests.
 * Creates authentication state for reuse across test files.
 */
async function globalSetup(playwrightConfig: FullConfig): Promise<void> {
  console.log('\n🔧 Running global setup...');

  // Ensure auth state directory exists
  fs.mkdirSync(AUTH_STATE_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });

  try {
    // Setup customer auth state
    await setupAuthState(browser, config.users.customer.email, config.users.customer.password, CUSTOMER_AUTH_FILE);

    // Setup admin auth state
    await setupAuthState(browser, config.users.admin.email, config.users.admin.password, ADMIN_AUTH_FILE);

    console.log('✅ Auth state files created successfully\n');
  } finally {
    await browser.close();
  }
}

async function setupAuthState(
  browser: Browser,
  email: string,
  password: string,
  outputFile: string
): Promise<void> {
  const context = await browser.newContext({
    baseURL: config.baseURL,
  });
  const page = await context.newPage();

  try {
    await page.goto('/auth/login');
    await page.waitForLoadState('networkidle');

    await page.locator('[data-test="email"]').fill(email);
    await page.locator('[data-test="password"]').fill(password);
    await page.locator('[data-test="login-submit"]').click();

    // Wait for successful navigation after login
    await page.waitForURL('**/account', { timeout: 15_000 });

    await context.storageState({ path: outputFile });
    console.log(`  ✓ Auth state saved: ${outputFile} (${email})`);
  } catch (error) {
    console.warn(`  ⚠ Could not save auth state for ${email}: ${error}`);
    // Create empty auth file so tests can still run
    fs.writeFileSync(outputFile, JSON.stringify({ cookies: [], origins: [] }));
  } finally {
    await context.close();
  }
}

export default globalSetup;

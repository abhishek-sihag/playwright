import { FullConfig } from '@playwright/test';

/**
 * Global teardown runs once after all tests complete.
 * Use for cleanup of shared test resources.
 */
async function globalTeardown(config: FullConfig): Promise<void> {
  console.log('\n🧹 Running global teardown...');
  // Add any cleanup logic here (e.g., delete test data via API)
  console.log('✅ Global teardown complete\n');
}

export default globalTeardown;
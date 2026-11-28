import * as dotenv from 'dotenv';
import path from 'path';
import type { TestConfig } from '../tests/types/index';

dotenv.config({ path: path.resolve(__dirname, `../.env.${process.env.ENV ?? 'dev'}`) });
dotenv.config({ path: path.resolve(__dirname, '../.env') });

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const sites = {
  toolshop: process.env.SOFTPRAC_URL ?? 'https://practicesoftwaretesting.com',
  saucedemo: process.env.AUTOPRAC_URL ?? 'https://testautomationpractice.blogspot.com/',
};

export const config: TestConfig = {
  baseURL: process.env.BASE_URL ?? 'https://practicesoftwaretesting.com',
  apiBaseURL: process.env.API_BASE_URL ?? 'https://api.practicesoftwaretesting.com',
  users: {
    admin: {
      email: process.env.ADMIN_EMAIL ?? 'admin@practicesoftwaretesting.com',
      password: process.env.ADMIN_PASSWORD ?? 'welcome01',
      role: 'admin',
    },
    customer: {
      email: process.env.CUSTOMER_EMAIL ?? 'customer@practicesoftwaretesting.com',
      password: process.env.CUSTOMER_PASSWORD ?? 'welcome01',
      role: 'customer',
    },
    customer2: {
      email: process.env.CUSTOMER2_EMAIL ?? 'customer2@practicesoftwaretesting.com',
      password: process.env.CUSTOMER2_PASSWORD ?? 'welcome01',
      role: 'customer',
    },
  },
};

export const AUTH_STATE_DIR = 'test-results/.auth';
export const CUSTOMER_AUTH_FILE = `${AUTH_STATE_DIR}/customer.json`;
export const ADMIN_AUTH_FILE = `${AUTH_STATE_DIR}/admin.json`;

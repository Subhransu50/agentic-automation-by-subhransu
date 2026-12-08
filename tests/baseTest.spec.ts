import { test as base, expect } from '@playwright/test';
import qaConfig from '../data/qa.config.json';
import { LoginPage } from '../pages/loginPage';

interface QaConfig {
  baseUrl: string;
  loginUrl: string;
  credentials: {
    username: string;
    password: string;
  };
}

interface TestFixtures {
  loginPage: LoginPage;
  qaConfig: QaConfig;
}

export const test = base.extend<TestFixtures>({
  qaConfig: async ({}, use) => {
    await use(qaConfig as QaConfig);
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect };

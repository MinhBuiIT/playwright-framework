import { expect } from '@playwright/test';
import loginData from '../../data/ui/login.json';
import { test } from '../../fixtures/hook-fixture';

test.use({
  storageState: {
    cookies: [],
    origins: []
  }
});
test.describe('Login Tests', () => {
  test(
    '[LOGIN-001] Login with invalid username and password',
    {
      tag: ['@UAT', '@DEV'],
      annotation: {
        type: 'Test Case Link',
        description: 'link'
      }
    },
    async ({ loginPage, goToLoginHook }) => {
      await loginPage.login(loginData.wrong_username, loginData.wrong_password);
      await expect(loginPage.alertInvalidCredentials).toContainText('Invalid credentials');
      await expect(loginPage.loginButton).toBeVisible();
    }
  );

  test(
    '[LOGIN-002] Login with valid username and password',
    {
      tag: ['@UAT'],
      annotation: { type: 'Test Case Link', description: 'link' }
    },
    async ({ loginPage, dashboardPage, commonUtil, goToLoginHook }) => {
      const username = commonUtil.decryptString(process.env.USER_NAME!);
      const password = commonUtil.decryptString(process.env.PASSWORD!);
      await loginPage.login(username, password);
      await expect(dashboardPage.dashboardHeading).toHaveText('Dashboard');
    }
  );

  test(
    '[LOGIN-003] Login with valid username',
    {
      tag: ['@UAT', '@DEV'],
      annotation: { type: 'Test Case Link', description: 'link' }
    },
    async ({ loginPage, commonUtil, goToLoginHook }) => {
      const password = commonUtil.decryptString(process.env.PASSWORD!);
      const username = loginData.wrong_username;
      await loginPage.login(username, password);
      await expect(loginPage.alertInvalidCredentials).toContainText('Invalid credentials');
      await expect(loginPage.loginButton).toBeVisible();
    }
  );

  test(
    '[LOGIN-004] Login with valid password',
    {
      tag: ['@UAT', '@DEV'],
      annotation: { type: 'Test Case Link', description: 'link' }
    },
    async ({ loginPage, commonUtil, goToLoginHook }) => {
      const username = commonUtil.decryptString(process.env.USER_NAME!);
      const password = loginData.wrong_password;
      await loginPage.login(username, password);
      await expect(loginPage.alertInvalidCredentials).toContainText('Invalid credentials');
      await expect(loginPage.loginButton).toBeVisible();
    }
  );
});

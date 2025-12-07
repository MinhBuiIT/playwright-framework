import { expect } from '@playwright/test';
import { test } from '../../fixtures/common-fixture';

test('Global authentication', async ({ page, loginPage, dashboardPage, commonUtil }) => {
  const username = commonUtil.decryptString(process.env.USER_NAME!);
  const password = commonUtil.decryptString(process.env.PASSWORD!);

  await loginPage.gotoOrangeHRM();
  await loginPage.login(username, password);
  await page.waitForURL('**/web/index.php/dashboard/index');
  await expect(dashboardPage.dashboardHeading).toHaveText('Dashboard');

  await page.context().storageState({
    path: '../playwright/state/auth.json'
  });
});

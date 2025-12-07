import { test as baseTest } from '@playwright/test';
import { Dashboard } from '../pages/Dashboard';
import { LelfSideNavigate } from '../pages/LelfSideNavigate';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

type PomFixturesType = {
  loginPage: LoginPage;
  dashboardPage: Dashboard;
  lelfSideNavigation: LelfSideNavigate;
  pimPage: PimPage;
};

const test = baseTest.extend<PomFixturesType>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new Dashboard(page));
  },
  lelfSideNavigation: async ({ page }, use) => {
    await use(new LelfSideNavigate(page));
  },
  pimPage: async ({ page }, use) => {
    await use(new PimPage(page));
  }
});

export { test };

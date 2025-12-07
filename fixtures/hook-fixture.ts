import { test as baseTest } from './common-fixture';

type HookFixturesType = {
  goToLoginHook: string;
  logoutHook: string;
};

const test = baseTest.extend<HookFixturesType>({
  goToLoginHook: async ({ loginPage }, use) => {
    await loginPage.gotoOrangeHRM();
    await use('goToLoginHook completed');
  },
  logoutHook: async ({ dashboardPage }, use) => {
    await use('logoutHook starting');
    await dashboardPage.logout();
  }
});
export { test };

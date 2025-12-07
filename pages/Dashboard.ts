import { Locator, Page } from '@playwright/test';

export class Dashboard {
  readonly page: Page;
  readonly dashboardHeading: Locator;
  readonly userMenu: Locator;
  readonly logoutButton: Locator;
  constructor(page: Page) {
    this.page = page;
    this.dashboardHeading = this.page.getByRole('heading', { name: 'Dashboard' });
    this.userMenu = this.page.locator('span.oxd-userdropdown-tab');
    this.logoutButton = this.page.getByRole('menuitem', { name: 'Logout' });
  }

  async gotoDashboard() {
    await this.page.goto('/web/index.php/dashboard/index');
  }

  async logout() {
    await this.userMenu.click();
    await this.logoutButton.click();
  }
}

import { Locator, Page } from '@playwright/test';

export class LelfSideNavigate {
  readonly page: Page;
  readonly pimButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pimButton = page.getByRole('link', { name: 'PIM' });
  }

  async gotoPIM() {
    await this.pimButton.click();
  }
}

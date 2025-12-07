import { Locator, Page } from '@playwright/test';

export class PimPage {
  readonly page: Page;
  readonly addEmployeeButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly saveButton: Locator;
  readonly headingEmployeeDetails: Locator;
  constructor(page: Page) {
    this.page = page;
    this.addEmployeeButton = page.getByRole('button', { name: ' Add' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.middleNameInput = page.getByRole('textbox', { name: 'Middle Name' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.headingEmployeeDetails = page.locator('.orangehrm-edit-employee-name');
  }

  async createEmployee(firstName: string, lastName: string, middleName: string) {
    await this.addEmployeeButton.click();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.middleNameInput.fill(middleName);
    await this.saveButton.click();
  }
}

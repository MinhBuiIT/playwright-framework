import { expect } from '@playwright/test';
import pimData from '../../data/ui/pim.json';
import { test } from '../../fixtures/hook-fixture';

test('[PIM-001] Create employee', async ({ lelfSideNavigation, pimPage, goToLoginHook }) => {
  await test.step('Navigate to PIM page', async () => {
    await lelfSideNavigation.gotoPIM();
  });

  await test.step('Create new employee', async () => {
    await pimPage.createEmployee(pimData.employee_first_name, pimData.employee_last_name, pimData.employee_middle_name);
    await expect(pimPage.headingEmployeeDetails).toHaveText(
      `${pimData.employee_first_name} ${pimData.employee_last_name}`
    );
  });
});

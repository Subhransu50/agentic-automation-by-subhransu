import { expect, test } from './baseTest.spec';

test.describe('US-HRM-001 - TC-005', () => {
  test('Valid credentials can be submitted using the Enter key', async ({ page, loginPage, qaConfig }) => {
    await loginPage.open(qaConfig.loginUrl);
    await loginPage.waitForLoginForm();

    await loginPage.loginWithEnter(
      qaConfig.credentials.username,
      qaConfig.credentials.password,
    );

    await expect(page).toHaveURL(/.*\/dashboard\/index$/);
    await expect(loginPage.dashboardHeading).toBeVisible();
  });
});

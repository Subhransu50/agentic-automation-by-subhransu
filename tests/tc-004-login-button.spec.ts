import { expect, test } from './baseTest.spec';

test.describe('US-HRM-001 - TC-004', () => {
  test('Valid credentials can be submitted using the Login button', async ({ page, loginPage, qaConfig }) => {
    await loginPage.open(qaConfig.loginUrl);
    await loginPage.waitForLoginForm();

    await expect(loginPage.loginButton).toBeEnabled();
    await loginPage.loginWithButton(
      qaConfig.credentials.username,
      qaConfig.credentials.password,
    );

    await expect(page).toHaveURL(/.*\/dashboard\/index$/);
    await expect(loginPage.dashboardHeading).toBeVisible();
  });
});

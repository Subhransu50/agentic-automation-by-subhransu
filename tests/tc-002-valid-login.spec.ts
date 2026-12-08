import { expect, test } from './baseTest.spec';

test.describe('US-HRM-001 - TC-002', () => {
  test('Login with valid username and password', async ({ page, loginPage, qaConfig }) => {
    await loginPage.open(qaConfig.loginUrl);
    await loginPage.waitForLoginForm();

    await loginPage.login(
      qaConfig.credentials.username,
      qaConfig.credentials.password,
    );

    await expect(page).toHaveURL(/.*\/dashboard\/index$/);
    await expect(loginPage.dashboardHeading).toBeVisible();
  });
});

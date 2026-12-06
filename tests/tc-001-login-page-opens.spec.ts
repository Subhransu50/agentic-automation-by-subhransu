import { expect, test } from './baseTest.spec';

test.describe('US-HRM-001 - TC-001', () => {
  test('Login page opens successfully', async ({ page, loginPage, qaConfig }) => {
    await loginPage.open(qaConfig.loginUrl);

    await expect(page).toHaveURL(/.*\/auth\/login$/);
    await loginPage.waitForLoginForm();
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });
});

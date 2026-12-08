import { expect, test } from './baseTest.spec';

test.describe('US-HRM-001 - TC-003', () => {
  test('Username and password fields accept entered values', async ({ loginPage, qaConfig }) => {
    await loginPage.open(qaConfig.loginUrl);
    await loginPage.waitForLoginForm();

    await loginPage.fillLoginFields(
      qaConfig.credentials.username,
      qaConfig.credentials.password,
    );

    await expect(loginPage.usernameField).toHaveValue(qaConfig.credentials.username);
    await expect(loginPage.passwordField).toHaveValue(qaConfig.credentials.password);
    await expect(loginPage.passwordField).toHaveAttribute('type', 'password');
  });
});

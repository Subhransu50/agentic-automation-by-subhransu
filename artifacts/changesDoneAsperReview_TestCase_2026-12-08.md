# Changes Made After TC-004 Code Review

Date: 2026-12-08

## Files Changed

- `pages/loginPage.ts`: Added `loginWithButton()` and reused `fillLoginFields()` in button and Enter flows.
- `locators/login.locators.ts`: Replaced the submit-button CSS selector with an accessible button name.
- `tests/tc-004-login-button.spec.ts`: Added an enabled-state assertion and switched to the explicit button-submission method.
- `tests/tc-002-valid-login.spec.ts`: Updated the shared login call to the explicit button-submission method.
- `playwright.config.ts`: Changed browser execution to headless mode.
- `package.json`: Added the `test:tc-004` Chromium script.

## Validation

- `npm run build`: passed.
- `npm run test:tc-004`: passed in Chromium, 1 test passed in 14.2 seconds.

## Review Scope

No pull request was created and no unrelated test suite was run.

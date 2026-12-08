# Code Review: TC-004 Login Button Automation

## Scope

Reviewed the actual automation files for US-HRM-001, TC-004: valid credentials submitted using the Login button.

- `tests/tc-004-login-button.spec.ts`
- `pages/loginPage.ts`
- `pages/basePage.ts`
- `locators/login.locators.ts`
- `tests/baseTest.spec.ts`
- `data/qa.config.json`
- `playwright.config.ts`
- `package.json`

## Findings

### Medium: TC-004 did not explicitly communicate button submission

- The test called the generic `login()` method, which did not clearly document or protect the button-based scenario.
- Status: Fixed. Added `loginWithButton()` in `LoginPage` and updated TC-002 and TC-004 to use it.
- TC-004 now also asserts that the Login button is enabled before submission.

### Medium: The Login button locator was tied to implementation markup

- `button[type="submit"]` was centralized in the locator object but was not resilient to accessible-name or markup changes.
- Status: Fixed. The Login button now uses `getByRole('button', { name: 'Login', exact: true })`.

### Low: Enter-key and button flows duplicated field filling

- `loginWithEnter()` filled fields directly instead of using the existing reusable `fillLoginFields()` method.
- Status: Fixed. Both submission flows now reuse `fillLoginFields()`.

### Low: TC-004 had no direct package script

- The package scripts exposed TC-001 and TC-002 but not TC-004.
- Status: Fixed. Added `test:tc-004` for Chromium-only execution.

### Low: The browser configuration forced headed execution

- `headless: false` makes automation less repeatable in headless CI environments.
- Status: Fixed. Set `headless: true` in `playwright.config.ts`.

## Quality Assessment

- SOLID: `LoginPage` owns login-page behavior, while `BasePage` owns shared navigation and action primitives.
- DRY: Field filling, fixtures, locators, QA configuration, navigation, and submission behavior are centralized.
- POM: Specs interact through `LoginPage` and shared fixtures rather than repeating selectors.
- Maintainability: TC-004 now expresses button intent explicitly, and the test uses accessible role locators.
- Reusability: `fillLoginFields()`, `loginWithButton()`, `loginWithEnter()`, and fixture setup remain reusable.
- Error handling: Playwright assertions and locators provide actionable failures for missing elements, URL mismatch, and disabled controls. No custom swallowing or hidden failures were introduced.
- Locators: The Login and Dashboard headings use accessible role/name locators. Credentials and URL values are externalized in QA JSON.
- Fixtures: `LoginPage` and QA configuration are provided through typed Playwright fixtures.

## Residual Risks

- OrangeHRM is an external demo service, so availability, timing, credential state, or redirect behavior can still affect execution.
- The URL assertion is intentionally strict for the final `/dashboard/index` route.
- Only TC-004 was rerun; unrelated test cases were not executed.

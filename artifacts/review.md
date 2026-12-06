# Code Review: TC-001 Playwright Automation

## Scope

Reviewed the Playwright implementation for US-HRM-001, TC-001: Login page opens successfully.

The workspace did not contain a Git repository, so a Git diff could not be generated.

## Findings

### Medium: Build tooling was incomplete

- `package.json` had no build script.
- TypeScript and `tsconfig.json` were missing.
- Result: project-wide TypeScript validation could not be performed.
- Status: Fixed by installing TypeScript, adding `tsconfig.json`, and adding `npm run build`.

### Medium: Page-object assertions were not clearly separated

- `LoginPage.isLoginFormVisible()` hid assertions and returned a boolean.
- Status: Fixed by replacing it with `waitForLoginForm()` and explicit Playwright assertions in the spec.

### Low: Login heading locator was overly generic

- `h5` could resolve another heading in future page versions.
- Status: Fixed with the accessible heading role and exact name `Login`.

### Low: Base fixture setup had no reusable page-object fixture

- The fixture only re-exposed the existing Playwright `page` fixture.
- Status: Fixed by adding `LoginPage` and QA configuration fixtures.

### Low: QA configuration was loaded inside the test

- Loading and parsing configuration directly in the spec duplicated setup responsibilities.
- Status: Fixed by loading the JSON through `baseTest.spec.ts`.

### Low: Screenshot configuration was missing

- Failed runs had traces but no automatically retained screenshots.
- Status: Fixed in `playwright.config.ts` with `screenshot: 'only-on-failure'`.

## Quality Assessment

- SOLID: The Login Page Object owns login-page behavior and locators, while reusable navigation waits remain in `BasePage`.
- DRY: Shared locators, configuration, and fixtures are centralized.
- POM: TC-001 interacts with `LoginPage` through public locators and methods.
- Scope: The implementation remains limited to TC-001.

## Residual Risks

- The OrangeHRM demo environment may return a different heading or redirect when external availability changes.
- The URL assertion allows only a final path ending in `/auth/login`, but it is appropriate for confirming that TC-001 stays on the login route.
- The default `tests/example.spec.ts` remains outside this TC-001 scope and may require cleanup if the project run expands beyond targeted tests.

# Manual Test Scenarios: US-HRM-001

**Feature:** Automate Login Flow for OrangeHRM  
**Application URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

## Positive Test Cases

| TC ID | Scenario | Preconditions | Test Steps | Test Data | Expected Result |
|---|---|---|---|---|---|
| TC-001 | Login page opens successfully | Internet connection is available | 1. Open the application URL in a browser. | URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login | The OrangeHRM login page opens and remains accessible. |
| TC-002 | Login with valid username and password | Login page is open; demo credentials are available | 1. Enter a valid username. 2. Enter the matching valid password. 3. Select Login. | Username: `Admin`; Password: `admin123` | Authentication succeeds and the user is redirected to the authenticated OrangeHRM dashboard. |
| TC-003 | Username and password fields accept entered values | Login page is open | 1. Enter text in Username. 2. Enter text in Password. | Any valid-format test values | Both fields display or retain the entered values; Password remains masked. |
| TC-004 | Valid credentials can be submitted using the Login button | Login page is open | 1. Enter valid credentials. 2. Select the Login button once. | Username: `Admin`; Password: `admin123` | The login request is processed and the authenticated dashboard opens. |
| TC-005 | Valid credentials can be submitted using the Enter key | Login page is open | 1. Enter valid credentials. 2. Press Enter while focus is in Password. | Username: `Admin`; Password: `admin123` | The login request is processed and the authenticated dashboard opens. |
| TC-006 | Login can be repeated after an unsuccessful attempt | A prior unsuccessful login attempt occurred | 1. Enter valid credentials. 2. Select Login. | Username: `Admin`; Password: `admin123` | The valid login succeeds after the unsuccessful attempt and opens the authenticated dashboard. |

## Negative Test Cases

| TC ID | Scenario | Preconditions | Test Steps | Test Data | Expected Result |
|---|---|---|---|---|---|
| TC-007 | Login with invalid username | Login page is open | 1. Enter an invalid username. 2. Enter a valid password. 3. Select Login. | Username: `InvalidUser`; Password: `admin123` | Login fails, an authentication error is shown, and the dashboard does not open. |
| TC-008 | Login with invalid password | Login page is open | 1. Enter a valid username. 2. Enter an invalid password. 3. Select Login. | Username: `Admin`; Password: `WrongPassword123` | Login fails, an authentication error is shown, and the dashboard does not open. |
| TC-009 | Login with both credentials invalid | Login page is open | 1. Enter an invalid username. 2. Enter an invalid password. 3. Select Login. | Username: `InvalidUser`; Password: `WrongPassword123` | Login fails, an authentication error is shown, and the dashboard does not open. |
| TC-010 | Login with empty username | Login page is open | 1. Leave Username empty. 2. Enter a password. 3. Select Login. | Username: empty; Password: `admin123` | Login is not completed and a required-field validation message is displayed for Username. |
| TC-011 | Login with empty password | Login page is open | 1. Enter a username. 2. Leave Password empty. 3. Select Login. | Username: `Admin`; Password: empty | Login is not completed and a required-field validation message is displayed for Password. |
| TC-012 | Login with both fields empty | Login page is open | 1. Leave Username empty. 2. Leave Password empty. 3. Select Login. | Username: empty; Password: empty | Login is not completed and required-field validation messages are displayed for both fields. |
| TC-013 | Login with whitespace-only username | Login page is open | 1. Enter spaces in Username. 2. Enter a password. 3. Select Login. | Username: spaces; Password: `admin123` | Login fails or is blocked by validation, and the dashboard does not open. |
| TC-014 | Login with whitespace-only password | Login page is open | 1. Enter a username. 2. Enter spaces in Password. 3. Select Login. | Username: `Admin`; Password: spaces | Login fails or is blocked by validation, and the dashboard does not open. |
| TC-015 | Password remains masked | Login page is open | 1. Enter text in Password. 2. Observe the field while text is entered. | Password: `admin123` | Password characters are masked and are not visibly readable as plain text. |
| TC-016 | Invalid login does not expose credentials | Login page is open | 1. Enter invalid credentials. 2. Submit the login. 3. Inspect the login page and error state. | Username: `InvalidUser`; Password: `WrongPassword123` | No credentials are exposed in the page text or authentication error. |

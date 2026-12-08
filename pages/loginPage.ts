import { Locator, Page } from '@playwright/test';
import { LoginLocators } from '../locators/login.locators';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  private readonly locators: LoginLocators;

  public constructor(page: Page) {
    super(page);
    this.locators = new LoginLocators();
  }

  public get usernameField(): Locator {
    return this.page.locator(this.locators.username);
  }

  public get passwordField(): Locator {
    return this.page.locator(this.locators.password);
  }

  public get loginButton(): Locator {
    return this.page.getByRole('button', { name: this.locators.loginButtonName, exact: true });
  }

  public get loginHeading(): Locator {
    return this.page.getByRole('heading', { name: this.locators.loginHeadingName });
  }

  public get dashboardHeading(): Locator {
    return this.page.getByRole('heading', { name: this.locators.dashboardHeadingName });
  }

  public async open(loginUrl: string): Promise<void> {
    await this.navigate(loginUrl);
  }

  public async fillLoginFields(username: string, password: string): Promise<void> {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
  }

  public async loginWithButton(username: string, password: string): Promise<void> {
    await this.fillLoginFields(username, password);
    await this.click(this.loginButton);
  }

  public async loginWithEnter(username: string, password: string): Promise<void> {
    await this.fillLoginFields(username, password);
    await this.press(this.passwordField, 'Enter');
  }

  public async waitForLoginForm(): Promise<void> {
    await this.waitForVisible(this.usernameField);
    await this.waitForVisible(this.passwordField);
    await this.waitForVisible(this.loginButton);
    await this.waitForVisible(this.loginHeading);
  }
}

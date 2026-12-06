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
    return this.page.locator(this.locators.loginButton);
  }

  public get loginHeading(): Locator {
    return this.page.getByRole('heading', { name: this.locators.loginHeadingName });
  }

  public async open(loginUrl: string): Promise<void> {
    await this.navigate(loginUrl);
  }

  public async waitForLoginForm(): Promise<void> {
    await this.waitForVisible(this.usernameField);
    await this.waitForVisible(this.passwordField);
    await this.waitForVisible(this.loginButton);
    await this.waitForVisible(this.loginHeading);
  }
}

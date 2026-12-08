import { Locator, Page } from '@playwright/test';

export class BasePage {
  protected constructor(protected readonly page: Page) {}

  public async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  protected async waitForVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
  }

  protected async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  protected async press(locator: Locator, key: string): Promise<void> {
    await locator.press(key);
  }
}

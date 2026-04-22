// @ts-check
import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage - Parent class for all page objects
 * Contains common methods and utilities shared across all pages
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  getElementByRole(role: string, name: string): Locator {
    return this.page.getByRole(role as any, { name });
  }

  getElementByPlaceholder(text: string): Locator {
    return this.page.getByPlaceholder(text);
  }

  async click(locator: Locator | string): Promise<void> {
    if (typeof locator === 'string') {
      await this.page.locator(locator).click();
    } else {
      await locator.click();
    }
  }

  async fill(locator: Locator | string, text: string): Promise<void> {
    if (typeof locator === 'string') {
      await this.page.locator(locator).fill(text);
    } else {
      await locator.fill(text);
    }
  }

  async getText(locator: Locator | string): Promise<string> {
    if (typeof locator === 'string') {
      return this.page.locator(locator).textContent() || '';
    } else {
      return locator.textContent() || '';
    }
  }

  async waitForElementVisible(locator: Locator | string, timeout: number = 5000): Promise<void> {
    if (typeof locator === 'string') {
      await this.page.locator(locator).waitFor({ state: 'visible', timeout });
    } else {
      await locator.waitFor({ state: 'visible', timeout });
    }
  }

  async isElementVisible(locator: Locator | string): Promise<boolean> {
    if (typeof locator === 'string') {
      return this.page.locator(locator).isVisible();
    } else {
      return locator.isVisible();
    }
  }

  async isElementEnabled(locator: Locator | string): Promise<boolean> {
    if (typeof locator === 'string') {
      return this.page.locator(locator).isEnabled();
    } else {
      return locator.isEnabled();
    }
  }

  async selectOption(locator: Locator | string, option: string): Promise<void> {
    if (typeof locator === 'string') {
      await this.page.locator(locator).selectOption(option);
    } else {
      await locator.selectOption(option);
    }
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
  }

  async closeDialog(): Promise<void> {
    const closeButton = this.page.getByRole('button', { name: /close|dismiss/i });
    if (await closeButton.isVisible()) {
      await closeButton.click();
    }
  }

  async verifyElementText(locator: Locator | string, expectedText: string): Promise<void> {
    if (typeof locator === 'string') {
      await expect(this.page.locator(locator)).toContainText(expectedText);
    } else {
      await expect(locator).toContainText(expectedText);
    }
  }

  async hoverOver(locator: Locator | string): Promise<void> {
    if (typeof locator === 'string') {
      await this.page.locator(locator).hover();
    } else {
      await locator.hover();
    }
  }

  async getElementsCount(selector: string): Promise<number> {
    return this.page.locator(selector).count();
  }
}

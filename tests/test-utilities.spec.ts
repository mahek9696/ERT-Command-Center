// @ts-check
import { Page, expect } from '@playwright/test';

/**
 * Test Utilities & Helpers
 * Common functions to support test execution
 */

/**
 * Test Data Constants
 */
export const TEST_DATA = {
  urls: {
    baseUrl: 'https://ertcommandcenter.lovable.app/',
    dashboard: 'https://ertcommandcenter.lovable.app/',
  },
  employees: [
    { name: 'John Doe', email: 'john@example.com', zone: 'Zone A' },
    { name: 'Jane Smith', email: 'jane@example.com', zone: 'Zone B' },
    { name: 'Bob Johnson', email: 'bob@example.com', zone: 'Zone C' },
  ],
  zones: ['Zone A', 'Zone B', 'Zone C', 'Zone D'],
  cameras: ['CAM-01', 'CAM-02', 'CAM-03', 'CAM-04', 'CAM-05', 'CAM-06'],
  alerts: {
    highPriority: 'Unknown Person entered ZONE-A',
    lowPriority: 'Camera connection stable',
  },
};

/**
 * Wait Utilities
 */
export async function waitForElementWithText(page: Page, text: string, timeout = 5000) {
  return page.locator(`text=${text}`).waitFor({ state: 'visible', timeout });
}

export async function waitForElementToDisappear(page: Page, selector: string, timeout = 5000) {
  return page.locator(selector).waitFor({ state: 'hidden', timeout });
}

export async function waitForCondition(
  page: Page,
  condition: () => Promise<boolean>,
  timeout = 5000,
  interval = 100
) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await condition()) return true;
    await page.waitForTimeout(interval);
  }
  throw new Error(`Condition not met within ${timeout}ms`);
}

/**
 * Verification Utilities
 */
export async function verifyPageTitle(page: Page, expectedTitle: string) {
  const title = await page.title();
  expect(title).toContain(expectedTitle);
}

export async function verifyURLContains(page: Page, expectedPath: string) {
  const url = await page.url();
  expect(url).toContain(expectedPath);
}

export async function verifyElementVisible(page: Page, selector: string) {
  const element = page.locator(selector);
  await expect(element).toBeVisible();
}

export async function verifyElementHidden(page: Page, selector: string) {
  const element = page.locator(selector);
  await expect(element).toBeHidden();
}

export async function verifyElementText(page: Page, selector: string, expectedText: string) {
  const element = page.locator(selector);
  await expect(element).toContainText(expectedText);
}

export async function verifyElementCount(page: Page, selector: string, expectedCount: number) {
  const elements = page.locator(selector);
  const count = await elements.count();
  expect(count).toBe(expectedCount);
}

export async function verifyElementEnabled(page: Page, selector: string) {
  const element = page.locator(selector);
  await expect(element).toBeEnabled();
}

export async function verifyElementDisabled(page: Page, selector: string) {
  const element = page.locator(selector);
  await expect(element).toBeDisabled();
}

/**
 * Interaction Utilities
 */
export async function clickElement(page: Page, selector: string) {
  await page.locator(selector).click();
}

export async function fillInput(page: Page, selector: string, text: string) {
  const input = page.locator(selector);
  await input.clear();
  await input.fill(text);
}

export async function selectDropdownOption(page: Page, selector: string, value: string) {
  await page.locator(selector).selectOption(value);
}

export async function pressKey(page: Page, key: string) {
  await page.keyboard.press(key);
}

export async function hoverElement(page: Page, selector: string) {
  await page.locator(selector).hover();
}

export async function scrollToElement(page: Page, selector: string) {
  await page.locator(selector).scrollIntoViewIfNeeded();
}

/**
 * Screenshot & Debug Utilities
 */
export async function takeScreenshot(page: Page, name: string) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `screenshots/${name}-${timestamp}.png`;
  await page.screenshot({ path: filename });
  console.log(`Screenshot saved: ${filename}`);
}

export async function debugElement(page: Page, selector: string) {
  await page.locator(selector).debug();
}

/**
 * Navigation Utilities
 */
export async function navigateTo(page: Page, url: string) {
  await page.goto(url);
  await page.waitForLoadState('networkidle');
}

export async function reloadPage(page: Page) {
  await page.reload();
  await page.waitForLoadState('networkidle');
}

export async function goBack(page: Page) {
  await page.goBack();
  await page.waitForLoadState('networkidle');
}

/**
 * Dialog/Modal Utilities
 */
export async function handleDialog(page: Page, action: 'accept' | 'dismiss', message?: string) {
  page.once('dialog', async dialog => {
    if (action === 'accept') {
      await dialog.accept();
    } else {
      await dialog.dismiss();
    }
  });
}

export async function closeDialog(page: Page, buttonText = 'Close') {
  const closeBtn = page.getByRole('button', { name: new RegExp(buttonText, 'i') });
  if (await closeBtn.isVisible()) {
    await closeBtn.click();
    await page.waitForTimeout(300);
  }
}

/**
 * Form Utilities
 */
export async function fillForm(
  page: Page,
  formData: { [key: string]: string }
) {
  for (const [label, value] of Object.entries(formData)) {
    const input = page.getByLabel(new RegExp(label, 'i'));
    if (await input.isVisible()) {
      await input.fill(value);
    }
  }
}

export async function submitForm(page: Page, submitButtonText = 'Submit') {
  const submitBtn = page.getByRole('button', { name: new RegExp(submitButtonText, 'i') });
  await submitBtn.click();
  await page.waitForLoadState('networkidle');
}

/**
 * List/Table Utilities
 */
export async function getTableRowCount(page: Page, tableSelector: string): Promise<number> {
  const rows = page.locator(`${tableSelector} tr`);
  return rows.count();
}

export async function getTableCellData(
  page: Page,
  tableSelector: string,
  rowIndex: number,
  cellIndex: number
): Promise<string | null> {
  const cell = page.locator(`${tableSelector} tr:nth-child(${rowIndex + 1}) td:nth-child(${cellIndex + 1})`);
  return cell.textContent();
}

export async function getListItemCount(page: Page, listSelector: string): Promise<number> {
  const items = page.locator(`${listSelector} li`);
  return items.count();
}

/**
 * Network Utilities
 */
export async function simulateNetworkCondition(
  page: Page,
  condition: 'slow-4g' | 'fast-3g' | 'offline'
) {
  if (condition === 'offline') {
    await page.context().setOffline(true);
  } else {
    // Playwright doesn't have built-in network throttling in setOffline
    // Use CDP for more control
    const client = await page.context().newCDPSession(page);
    if (condition === 'slow-4g') {
      await client.send('Network.emulateNetworkConditions', {
        offline: false,
        downloadThroughput: 50 * 1024 / 8,
        uploadThroughput: 20 * 1024 / 8,
        latency: 400,
      });
    } else if (condition === 'fast-3g') {
      await client.send('Network.emulateNetworkConditions', {
        offline: false,
        downloadThroughput: 1.6 * 1024 * 1024 / 8,
        uploadThroughput: 750 * 1024 / 8,
        latency: 40,
      });
    }
  }
}

export async function restoreNetworkCondition(page: Page) {
  await page.context().setOffline(false);
}

/**
 * Performance Utilities
 */
export async function measurePageLoadTime(page: Page, url: string): Promise<number> {
  const start = Date.now();
  await page.goto(url);
  await page.waitForLoadState('networkidle');
  return Date.now() - start;
}

export async function getResourceTimings(page: Page) {
  return page.evaluate(() => {
    const timings = performance.getEntriesByType('resource');
    return timings.map(t => ({
      name: t.name,
      duration: (t as PerformanceResourceTiming).duration,
      size: (t as PerformanceResourceTiming).transferSize,
    }));
  });
}

/**
 * Local Storage Utilities
 */
export async function getLocalStorageValue(page: Page, key: string): Promise<string | null> {
  return page.evaluate((k) => localStorage.getItem(k), key);
}

export async function setLocalStorageValue(page: Page, key: string, value: string) {
  await page.evaluate(({ k, v }) => localStorage.setItem(k, v), { k: key, v: value });
}

export async function clearLocalStorage(page: Page) {
  await page.evaluate(() => localStorage.clear());
}

/**
 * Console Utilities
 */
export async function captureConsoleLogs(page: Page): Promise<string[]> {
  const logs: string[] = [];
  page.on('console', msg => {
    logs.push(`${msg.type()}: ${msg.text()}`);
  });
  return logs;
}

export async function verifyNoConsoleErrors(page: Page): Promise<boolean> {
  const logs: string[] = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      logs.push(msg.text());
    }
  });
  return logs.length === 0;
}

/**
 * Accessibility Utilities
 */
export async function verifyAriaMissing(page: Page, selector: string) {
  const element = page.locator(selector);
  const ariaLabel = await element.getAttribute('aria-label');
  if (!ariaLabel) {
    console.warn(`${selector} missing aria-label`);
  }
}

export async function getAccessibleName(page: Page, selector: string): Promise<string | null> {
  return page.locator(selector).getAttribute('aria-label');
}

/**
 * ViewPort & Responsiveness Utilities
 */
export async function setViewport(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.waitForTimeout(500);
}

export async function testResponsiveViewports(
  page: Page,
  url: string,
  testFn: (page: Page, viewport: string) => Promise<void>
) {
  const viewports = {
    mobile: { width: 375, height: 667 },
    tablet: { width: 768, height: 1024 },
    desktop: { width: 1920, height: 1080 },
  };

  for (const [name, size] of Object.entries(viewports)) {
    await page.goto(url);
    await setViewport(page, size.width, size.height);
    await testFn(page, name);
  }
}

/**
 * Custom Assertions
 */
export async function expectElementToHaveValue(
  page: Page,
  selector: string,
  expectedValue: string
) {
  const element = page.locator(selector);
  const value = await element.inputValue();
  expect(value).toBe(expectedValue);
}

export async function expectElementCSSClass(
  page: Page,
  selector: string,
  className: string
) {
  const element = page.locator(selector);
  const classes = await element.getAttribute('class');
  expect(classes).toContain(className);
}

/**
 * Retry Utilities
 */
export async function retryAction(
  action: () => Promise<void>,
  maxRetries = 3,
  delay = 1000
) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      await action();
      return;
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

/**
 * Export all utilities for use in tests
 */
export const TestUtils = {
  TEST_DATA,
  waits: {
    waitForElementWithText,
    waitForElementToDisappear,
    waitForCondition,
  },
  verify: {
    verifyPageTitle,
    verifyURLContains,
    verifyElementVisible,
    verifyElementHidden,
    verifyElementText,
    verifyElementCount,
    verifyElementEnabled,
    verifyElementDisabled,
  },
  interact: {
    clickElement,
    fillInput,
    selectDropdownOption,
    pressKey,
    hoverElement,
    scrollToElement,
  },
  debug: {
    takeScreenshot,
    debugElement,
    captureConsoleLogs,
    verifyNoConsoleErrors,
  },
  navigate: {
    navigateTo,
    reloadPage,
    goBack,
  },
  dialog: {
    handleDialog,
    closeDialog,
  },
  form: {
    fillForm,
    submitForm,
  },
  lists: {
    getTableRowCount,
    getTableCellData,
    getListItemCount,
  },
  network: {
    simulateNetworkCondition,
    restoreNetworkCondition,
  },
  performance: {
    measurePageLoadTime,
    getResourceTimings,
  },
  storage: {
    getLocalStorageValue,
    setLocalStorageValue,
    clearLocalStorage,
  },
  accessibility: {
    verifyAriaMissing,
    getAccessibleName,
  },
  viewport: {
    setViewport,
    testResponsiveViewports,
  },
  retry: {
    retryAction,
  },
};

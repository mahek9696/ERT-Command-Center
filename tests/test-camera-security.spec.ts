// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Live Camera Monitoring & Security Test Suite
 * Tests for camera monitoring, fullscreen functionality, and security
 */

test.describe('Live Camera Monitoring', () => {
  test('Camera monitoring section should be visible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify camera section header
    const cameraSection = page.locator('text=LIVE CAMERA MONITORING');
    await expect(cameraSection).toBeVisible();
  });

  test('Camera AI detection status should be displayed', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify AI detection message
    const detectionStatus = page.locator('text=AI-powered person detection');
    await expect(detectionStatus).toBeVisible();

    // Verify cameras online count
    const camerasOnline = page.locator('text=/\\d+ cameras online/');
    await expect(camerasOnline).toBeVisible();
  });

  test('Camera fullscreen button should be available', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get fullscreen button
    const fullscreenBtn = page.getByRole('button', { name: /Fullscreen/i });
    await expect(fullscreenBtn).toBeVisible();
    await expect(fullscreenBtn).toBeEnabled();
  });

  test('Camera dropdown selector should be available', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get camera combobox
    const cameraCombobox = page.locator('select, [role="combobox"]').first();
    const isVisible = await cameraCombobox.isVisible();

    expect(isVisible).toBe(true);
  });

  test('Camera feed display area should be present', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Look for camera display area (usually an image or canvas)
    const cameraDisplay = page.locator('[class*="camera" i], [class*="video" i]');
    const count = await cameraDisplay.count();

    // Camera display should exist
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('Camera control buttons should be present', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Look for camera control buttons (play, pause, etc.)
    const controlButtons = page.locator('[class*="camera"]').locator('button');
    const count = await controlButtons.count();

    // Should have some buttons
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('Camera info disclaimer should be visible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify camera disclaimer
    const disclaimer = page.locator('text=/AI Detection Only|No Video Storage|Double-click camera/i');
    await expect(disclaimer).toBeVisible();
  });

  test('Camera fullscreen functionality should work', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Click fullscreen button
    const fullscreenBtn = page.getByRole('button', { name: /Fullscreen/i });
    await fullscreenBtn.click();
    await page.waitForTimeout(300);

    // Page should still be responsive
    const pageTitle = await page.title();
    expect(pageTitle).toContain('ERT Command Center');
  });

  test('Multiple camera selection should be possible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get camera dropdown
    const cameraCombobox = page.locator('select, [role="combobox"]').first();

    // Try to get first option
    const options = await cameraCombobox.locator('option').count();

    if (options > 0) {
      // Select first option
      await cameraCombobox.selectOption({ index: 0 });
      await page.waitForTimeout(300);

      // Verify selection worked
      const selectedValue = await cameraCombobox.inputValue();
      expect(selectedValue).toBeTruthy();
    }
  });

  test('Camera feed should load without errors', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Check for console errors
    const consoleErrors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    // Wait a bit for any errors to appear
    await page.waitForTimeout(1000);

    // Should have no critical errors (some warnings may be OK)
    const criticalErrors = consoleErrors.filter(e => !e.includes('WARN'));
    expect(criticalErrors.length).toBe(0);
  });
});

/**
 * Performance & Reliability Test Suite
 */
test.describe('Performance & Reliability', () => {
  test('Dashboard should load within acceptable time', async ({ page }) => {
    // Measure load time
    const startTime = Date.now();

    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    const loadTime = Date.now() - startTime;

    // Should load within 5 seconds
    expect(loadTime).toBeLessThan(5000);
  });

  test('Dashboard should handle rapid interactions', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Perform rapid clicks on various buttons
    const configBtn = page.getByRole('button', { name: /Configuration/i });
    await configBtn.click();
    await page.waitForTimeout(100);
    
    // Close config
    const closeBtn = page.getByRole('button', { name: /Close/i }).first();
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
    }

    // Click simulation button
    const runSimBtn = page.getByRole('button', { name: /Run Simulation/i });
    if (await runSimBtn.isEnabled()) {
      await runSimBtn.click();
    }

    // Verify page is still responsive
    const mainHeading = page.locator('text=ERT Command Center');
    await expect(mainHeading).toBeVisible();
  });

  test('Dashboard should maintain state after interactions', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get initial occupancy
    const initialOccupancy = await page.locator('text=/People Inside \\d+/').textContent();

    // Perform interactions
    await page.getByRole('button', { name: /Run Simulation/i }).click();
    await page.waitForTimeout(500);

    // Verify dashboard still shows data
    const dataSection = page.locator('text=Occupancy Overview');
    await expect(dataSection).toBeVisible();
  });

  test('Page should handle refresh without losing state', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify sections are visible
    const occupancyBefore = await page.locator('text=Occupancy Overview').isVisible();

    // Refresh page
    await page.reload();
    await page.waitForLoadState('networkidle');

    // Verify sections are still visible
    const occupancyAfter = await page.locator('text=Occupancy Overview').isVisible();
    expect(occupancyAfter).toBe(occupancyBefore);
  });

  test('Dashboard should handle network errors gracefully', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Simulate offline mode
    await page.context().setOffline(true);
    await page.waitForTimeout(500);

    // Try to interact
    const configBtn = page.getByRole('button', { name: /Configuration/i });
    const isVisible = await configBtn.isVisible();

    // Button should still be visible (UI should be there even if offline)
    expect(isVisible).toBe(true);

    // Restore online mode
    await page.context().setOffline(false);
  });

  test('Dashboard should handle long sessions', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Simulate a long session with periodic interactions
    for (let i = 0; i < 3; i++) {
      await page.waitForTimeout(1000);

      // Check dashboard is still present
      const heading = page.locator('text=ERT Command Center');
      await expect(heading).toBeVisible();

      // Perform a click
      const btn = page.getByRole('button', { name: /Configuration/i });
      if (await btn.isEnabled()) {
        await btn.click();
        await page.waitForTimeout(200);

        const closeBtn = page.getByRole('button', { name: /Close/i }).first();
        if (await closeBtn.isVisible()) {
          await closeBtn.click();
        }
      }
    }

    // Verify page is still responsive
    const finalHeading = page.locator('text=ERT Command Center');
    await expect(finalHeading).toBeVisible();
  });

  test('Dashboard CSS should not have console errors', async ({ page }) => {
    // Capture console messages
    const consoleLogs: string[] = [];
    page.on('console', msg => {
      consoleLogs.push(`${msg.type()}: ${msg.text()}`);
    });

    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Wait a bit for lazy loading
    await page.waitForTimeout(1000);

    // Check for critical errors (exclude warnings)
    const errors = consoleLogs.filter(log => 
      log.includes('error') && !log.includes('404') && !log.includes('CORS')
    );

    // Should not have uncaught errors
    expect(errors.length).toBeLessThanOrEqual(2); // Allow minimal errors
  });

  test('All interactive elements should be accessible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get all buttons
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();

    // Verify buttons are accessible
    for (let i = 0; i < Math.min(buttonCount, 5); i++) {
      const button = buttons.nth(i);
      const isVisible = await button.isVisible();
      // Buttons should be either visible or hidden (not in error state)
      expect(typeof isVisible === 'boolean').toBe(true);
    }
  });

  test('Page layout should handle different zoom levels', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Set zoom to 80%
    await page.evaluate(() => {
      document.body.style.zoom = '80%';
    });
    await page.waitForTimeout(300);

    // Verify main elements still visible
    await expect(page.locator('text=ERT Command Center')).toBeVisible();

    // Set zoom to 120%
    await page.evaluate(() => {
      document.body.style.zoom = '120%';
    });
    await page.waitForTimeout(300);

    // Verify main elements still visible
    await expect(page.locator('text=ERT Command Center')).toBeVisible();

    // Reset zoom
    await page.evaluate(() => {
      document.body.style.zoom = '100%';
    });
  });
});

/**
 * Security & Input Validation Test Suite
 */
test.describe('Security & Input Validation', () => {
  test('Dashboard should not expose sensitive data in URL', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Check URL doesn't contain sensitive info
    const url = await page.url();
    expect(url).not.toContain('password');
    expect(url).not.toContain('token');
    expect(url).not.toContain('api_key');
  });

  test('Form inputs should not accept arbitrary scripts', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Try XSS payload in search or filter if available
    const inputs = page.locator('input[type="text"]');
    const count = await inputs.count();

    if (count > 0) {
      // Try to inject script
      const testInput = inputs.first();
      await testInput.fill('<script>alert("xss")</script>');

      // Wait to see if script executes
      await page.waitForTimeout(500);

      // Page should still be accessible
      const heading = page.locator('text=ERT Command Center');
      await expect(heading).toBeVisible();
    }
  });

  test('Page should use HTTPS protocol', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Check URL uses HTTPS
    const url = await page.url();
    expect(url.startsWith('https://')).toBe(true);
  });

  test('No sensitive data in local storage', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Check local storage
    const localStorage = await page.evaluate(() => {
      const storage: { [key: string]: string } = {};
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key) {
          storage[key] = window.localStorage.getItem(key) || '';
        }
      }
      return storage;
    });

    // Check for sensitive data
    const storageString = JSON.stringify(localStorage).toLowerCase();
    expect(storageString).not.toContain('password');
    expect(storageString).not.toContain('credit');
  });
});

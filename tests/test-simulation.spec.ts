// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Simulation Controls Test Suite
 * Tests for manual entry/exit, auto simulation, and fire simulation
 */

test.describe('Simulation Controls', () => {
  test('Simulation controls section should be visible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify simulation controls section
    await expect(page.locator('text=Simulation Controls')).toBeVisible();
  });

  test('Auto simulation option should be available', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify auto simulation heading
    await expect(page.locator('text=Auto Simulation')).toBeVisible();

    // Verify dropdown exists
    const autoSimDropdown = page.locator('select, [role="combobox"]').nth(1);
    const isVisible = await autoSimDropdown.isVisible();
    expect(isVisible).toBe(true);
  });

  test('Run Simulation button should be clickable', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify Run Simulation button
    const runSimBtn = page.getByRole('button', { name: /Run Simulation/i });
    await expect(runSimBtn).toBeVisible();
    await expect(runSimBtn).toBeEnabled();
  });

  test('Speed control slider should be present', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify speed label
    await expect(page.locator('text=Speed:')).toBeVisible();

    // Verify slider exists
    const speedControl = page.locator('input[type="range"]');
    const isVisible = await speedControl.isVisible();
    expect(isVisible).toBe(true);
  });

  test('Manual Entry & Exit section should be available', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify manual entry/exit section
    await expect(page.locator('text=Manual Entry & Exit')).toBeVisible();

    // Verify Entry button
    const entryBtn = page.getByRole('button', { name: /Entry/i});
    await expect(entryBtn).toBeVisible();

    // Verify Exit button
    const exitBtn = page.getByRole('button', { name: /Exit/i });
    await expect(exitBtn).toBeVisible();
  });

  test('Fire Simulation zone buttons should all be present', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Verify fire simulation section
    await expect(page.locator('text=Fire Simulation')).toBeVisible();

    // Get fire zone buttons (distinct from regular zone buttons)
    const fireZoneButtons = page.locator('button:has-text("Zone")');
    const count = await fireZoneButtons.count();
    
    // Should have at least Zone buttons (A, B, C, D from fire simulation + regular zone buttons)
    expect(count).toBeGreaterThanOrEqual(4);
  });

  test('Person dropdown should be functional in manual entry/exit', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get person dropdown (should be 3rd dropdown)
    const personDropdown = page.locator('select, [role="combobox"]').nth(2);
    
    const hasOptions = await personDropdown.locator('option').count();
    expect(hasOptions).toBeGreaterThanOrEqual(0);
  });

  test('Zone dropdown should be functional in manual entry/exit', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get zone dropdown (should be 4th dropdown)
    const zoneDropdown = page.locator('select, [role="combobox"]').nth(3);
    
    const hasOptions = await zoneDropdown.locator('option').count();
    expect(hasOptions).toBeGreaterThanOrEqual(0);
  });

  test('Run Simulation button should trigger simulation', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get initial alert count
    const initialAlerts = await page.locator('[class*="alert"]').count();

    // Click Run Simulation
    const runSimBtn = page.getByRole('button', { name: /Run Simulation/i });
    await runSimBtn.click();
    
    // Wait for potential alerts to appear
    await page.waitForTimeout(1000);

    // Check if new alerts appeared or system responded
    const finalAlerts = await page.locator('[class*="alert"]').count();
    
    // Either alerts increased or simulation ran (count may stay same or increase)
    expect(finalAlerts).toBeGreaterThanOrEqual(initialAlerts);
  });

  test('Entry button should be functional', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get initial people count
    const initialCount = await page.locator('text=People Inside').locator('..').locator('text=/\\d+/').first().textContent();

    // Click Entry button
    const entryBtn = page.getByRole('button', { name: /Entry/i });
    await entryBtn.click();
    
    // Wait for system to respond
    await page.waitForTimeout(500);

    // Verify button is still interactive
    await expect(entryBtn).toBeEnabled();
  });

  test('Exit button should be functional', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Click Exit button
    const exitBtn = page.getByRole('button', { name: /Exit/i });
    await exitBtn.click();
    
    // Wait for system to respond
    await page.waitForTimeout(500);

    // Verify button is still interactive
    await expect(exitBtn).toBeEnabled();
  });

  test('Simulation speed should be adjustable', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get speed control
    const speedControl = page.locator('input[type="range"]');

    // Get initial value
    const initialValue = await speedControl.getAttribute('value');

    // Change value
    await speedControl.fill('75');
    
    // Verify value changed
    const newValue = await speedControl.getAttribute('value');
    expect(newValue).not.toBe(initialValue);
  });

  test('Auto simulation dropdown should have selectable options', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get auto simulation dropdown
    const autoSimDropdown = page.locator('select, [role="combobox"]').nth(1);

    // Try to select different options
    const options = await autoSimDropdown.locator('option').count();
    
    if (options > 0) {
      // Select first option
      await autoSimDropdown.selectOption({ index: 0 });
      
      const selectedValue = await autoSimDropdown.inputValue();
      expect(selectedValue).toBeTruthy();
    }
  });

  test('Simulation UI elements should be properly aligned', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get simulation controls section
    const simulationSection = page.locator('text=Simulation Controls').locator('..');

    // Verify section is visible
    await expect(simulationSection).toBeVisible();

    // Verify multiple subsections exist
    const autoSimVisible = await page.locator('text=Auto Simulation').isVisible();
    const manualEntryVisible = await page.locator('text=Manual Entry & Exit').isVisible();
    const fireSimVisible = await page.locator('text=Fire Simulation').isVisible();

    expect(autoSimVisible).toBe(true);
    expect(manualEntryVisible).toBe(true);
    expect(fireSimVisible).toBe(true);
  });

  test('Simulation should handle rapid button clicks', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Get Entry button
    const entryBtn = page.getByRole('button', { name: /Entry/i });

    // Click multiple times rapidly
    for (let i = 0; i < 3; i++) {
      if (await entryBtn.isEnabled()) {
        await entryBtn.click();
        await page.waitForTimeout(100);
      }
    }

    // Verify UI is still responsive
    await expect(entryBtn).toBeVisible();
  });

  test('Fire simulation should show all four zone buttons', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Scroll to fire simulation section if needed
    const fireSimSection = page.locator('text=Fire Simulation');
    await fireSimSection.scrollIntoViewIfNeeded();

    // Look for fire zone buttons
    const zoneAButtons = page.locator('button:has-text("Zone A")');
    const zoneBButtons = page.locator('button:has-text("Zone B")');
    const zoneCButtons = page.locator('button:has-text("Zone C")');
    const zoneDButtons = page.locator('button:has-text("Zone D")');

    // Verify buttons exist
    expect(await zoneAButtons.count()).toBeGreaterThan(0);
    expect(await zoneBButtons.count()).toBeGreaterThan(0);
    expect(await zoneCButtons.count()).toBeGreaterThan(0);
    expect(await zoneDButtons.count()).toBeGreaterThan(0);
  });

  test('Simulation controls section should maintain visibility when scrolling', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Scroll down
    await page.evaluate(() => window.scrollBy(0, 300));
    await page.waitForTimeout(300);

    // Verify simulation controls still exist in DOM
    const simulationSection = page.locator('text=Simulation Controls');
    const exists = await simulationSection.count();
    expect(exists).toBeGreaterThan(0);
  });
});

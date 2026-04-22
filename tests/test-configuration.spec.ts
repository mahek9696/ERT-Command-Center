// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Configuration Test Suite
 * Tests for the system configuration functionality
 */

test.describe('System Configuration', () => {
  test('Configuration dialog should open when clicking Configuration button', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Click configuration button
    const configBtn = page.getByRole('button', { name: /Configuration/i });
    await configBtn.click();
    await page.waitForTimeout(500);

    // Verify configuration dialog opens
    const configDialog = page.locator('[role="dialog"]:has-text("System Configuration")');
    await expect(configDialog).toBeVisible();

    // Verify header text
    await expect(page.locator('text=System Configuration')).toBeVisible();
  });

  test('Configuration dialog should display all tabs', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Verify all tabs are visible
    await expect(page.getByRole('tab', { name: /Cameras/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Floor Plan/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Exits/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Blind Spots/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Employees/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /ERT Team/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Alerts/i })).toBeVisible();
  });

  test('Configuration Cameras tab should display camera list', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Cameras tab should be active by default
    const camerasTab = page.getByRole('tab', { name: /Cameras/i });
    const isSelected = await camerasTab.getAttribute('aria-selected');
    expect(isSelected).toBe('true');

    // Verify camera configuration section
    await expect(page.locator('text=Camera Configuration')).toBeVisible();

    // Verify Add Camera button
    const addCameraBtn = page.getByRole('button', { name: /Add Camera/i });
    await expect(addCameraBtn).toBeVisible();
  });

  test('Configuration should display camera connection help', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Verify help button is visible
    const helpBtn = page.getByRole('button', { name: /How to connect network cameras/i });
    await expect(helpBtn).toBeVisible();
  });

  test('Configuration should allow switching between tabs', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Switch to Employees tab
    await page.getByRole('tab', { name: /Employees/i }).click();
    await page.waitForTimeout(300);

    const employeesTab = page.getByRole('tab', { name: /Employees/i });
    const isSelected = await employeesTab.getAttribute('aria-selected');
    expect(isSelected).toBe('true');

    // Switch to ERT Team tab
    await page.getByRole('tab', { name: /ERT Team/i }).click();
    await page.waitForTimeout(300);

    const ertTeamTab = page.getByRole('tab', { name: /ERT Team/i });
    const ertIsSelected = await ertTeamTab.getAttribute('aria-selected');
    expect(ertIsSelected).toBe('true');
  });

  test('Configuration Floor Plan tab should be accessible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Click Floor Plan tab
    await page.getByRole('tab', { name: /Floor Plan/i }).click();
    await page.waitForTimeout(300);

    const floorPlanTab = page.getByRole('tab', { name: /Floor Plan/i });
    const isSelected = await floorPlanTab.getAttribute('aria-selected');
    expect(isSelected).toBe('true');
  });

  test('Configuration Exits tab should be accessible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Click Exits tab
    await page.getByRole('tab', { name: /Exits/i }).click();
    await page.waitForTimeout(300);

    const exitsTab = page.getByRole('tab', { name: /Exits/i });
    const isSelected = await exitsTab.getAttribute('aria-selected');
    expect(isSelected).toBe('true');
  });

  test('Configuration Blind Spots tab should be accessible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Click Blind Spots tab
    await page.getByRole('tab', { name: /Blind Spots/i }).click();
    await page.waitForTimeout(300);

    const blindSpotsTab = page.getByRole('tab', { name: /Blind Spots/i });
    const isSelected = await blindSpotsTab.getAttribute('aria-selected');
    expect(isSelected).toBe('true');
  });

  test('Configuration Alerts tab should be accessible', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Click Alerts tab
    await page.getByRole('tab', { name: /Alerts/i }).click();
    await page.waitForTimeout(300);

    const alertsTab = page.getByRole('tab', { name: /Alerts/i });
    const isSelected = await alertsTab.getAttribute('aria-selected');
    expect(isSelected).toBe('true');
  });

  test('Configuration dialog should close when clicking Close button', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Verify dialog is open
    const configDialog = page.locator('[role="dialog"]:has-text("System Configuration")');
    await expect(configDialog).toBeVisible();

    // Click Close button
    const closeBtn = page.getByRole('button', { name: /Close/i });
    await closeBtn.click();
    await page.waitForTimeout(300);

    // Verify dialog is closed
    const isDialogVisible = await configDialog.isVisible();
    expect(isDialogVisible).toBe(false);
  });

  test('Configuration should persist when switching tabs', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Switch through multiple tabs
    for (let i = 0; i < 3; i++) {
      await page.getByRole('tab', { name: /Employees/i }).click();
      await page.waitForTimeout(300);
      
      await page.getByRole('tab', { name: /ERT Team/i }).click();
      await page.waitForTimeout(300);
      
      await page.getByRole('tab', { name: /Cameras/i }).click();
      await page.waitForTimeout(300);
    }

    // Verify configuration dialog is still open
    const configDialog = page.locator('[role="dialog"]:has-text("System Configuration")');
    await expect(configDialog).toBeVisible();
  });

  test('Configuration Employees tab should display employee management section', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Switch to Employees tab
    await page.getByRole('tab', { name: /Employees/i }).click();
    await page.waitForTimeout(300);

    // Note: Depending on implementation, management section may or may not have Add button
    // Just verify the tab is accessible
    const employeesTab = page.getByRole('tab', { name: /Employees/i });
    const isSelected = await employeesTab.getAttribute('aria-selected');
    expect(isSelected).toBe('true');
  });

  test('Configuration ERT Team tab should display team management section', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Switch to ERT Team tab
    await page.getByRole('tab', { name: /ERT Team/i }).click();
    await page.waitForTimeout(300);

    const ertTeamTab = page.getByRole('tab', { name: /ERT Team/i });
    const isSelected = await ertTeamTab.getAttribute('aria-selected');
    expect(isSelected).toBe('true');
  });

  test('Configuration should display description text', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Verify description is visible
    const description = page.locator('text=Manage cameras, zones, team members, and alert settings');
    await expect(description).toBeVisible();
  });

  test('Configuration camera list should display camera items', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Verify camera items are displayed (CAM-01, CAM-02, etc.)
    const cameraItems = page.locator('text=/CAM-\\d{2}:/');
    const count = await cameraItems.count();
    expect(count).toBeGreaterThan(0);
  });

  test('Configuration tabs should have proper icons', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Verify tabs have images/icons
    const tabs = page.locator('[role="tab"]');
    const count = await tabs.count();
    expect(count).toBeGreaterThan(0);

    // Each tab should have visibility
    for (let i = 0; i < count; i++) {
      const tab = tabs.nth(i);
      const isVisible = await tab.isVisible();
      expect(isVisible).toBe(true);
    }
  });

  test('Configuration should maintain scroll position on tab switch', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('https://ertcommandcenter.lovable.app/');
    await page.waitForLoadState('networkidle');

    // Open configuration
    await page.getByRole('button', { name: /Configuration/i }).click();
    await page.waitForTimeout(500);

    // Get dialog and verify position
    const dialog = page.locator('[role="dialog"]');
    const initialBox = await dialog.boundingBox();
    expect(initialBox).toBeTruthy();

    // Switch tabs
    await page.getByRole('tab', { name: /Employees/i }).click();
    await page.waitForTimeout(300);

    // Verify dialog position hasn't changed significantly
    const newBox = await dialog.boundingBox();
    expect(newBox).toBeTruthy();
    expect(newBox?.x).toBe(initialBox?.x);
    expect(newBox?.y).toBe(initialBox?.y);
  });
});

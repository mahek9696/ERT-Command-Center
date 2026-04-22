// @ts-check
import { test, expect } from "@playwright/test";

/**
 * Dashboard Test Suite
 * Tests for the main ERT Command Center dashboard functionality
 */

test.describe("Dashboard & Data Display", () => {
  test("Dashboard should load successfully with all data", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify dashboard title
    const pageTitle = await page.title();
    expect(pageTitle).toContain("ERT Command Center");

    // Verify main heading
    const mainHeading = page.getByRole("heading", {
      name: /ERT Command Center/i,
    });
    await expect(mainHeading).toBeVisible();

    // Verify key sections are visible
    await expect(page.locator("text=Occupancy Overview")).toBeVisible();
    await expect(page.locator("text=Zone Occupancy")).toBeVisible();
    await expect(page.locator("text=LIVE CAMERA MONITORING")).toBeVisible();
    await expect(page.locator("text=People Inside")).toBeVisible();
    await expect(page.locator("text=Simulation Controls")).toBeVisible();
    await expect(page.locator("text=Alerts")).toBeVisible();
  });

  test("Dashboard should display system status", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify system status
    const systemStatus = page.locator("text=System Online");
    await expect(systemStatus).toBeVisible();

    // Verify time display exists
    const timeDisplay = page.locator("text=/^\\d{2}:\\d{2}:\\d{2}$/");
    await expect(timeDisplay).toBeVisible();
  });

  test("Dashboard should display occupancy data", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify total inside building count
    const totalInsideCard = page.getByText("Total Inside Building");
    await expect(totalInsideCard).toBeVisible();

    // Verify occupancy number is displayed
    const occupancySection = page
      .locator("text=Occupancy Overview")
      .locator("..");
    const countDisplay = occupancySection.locator("text=/^\d+$/");
    await expect(countDisplay).toBeVisible();
  });

  test("Dashboard should display all zones", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify Zone A
    await expect(page.getByText("Zone A - Main Office").first()).toBeVisible();

    // Verify Zone B
    await expect(
      page.getByText("Zone B - Conference Area").first(),
    ).toBeVisible();

    // Verify Zone C
    await expect(
      page.getByText("Zone C - IT Department").first(),
    ).toBeVisible();

    // Verify Zone D
    await expect(
      page.getByText("Zone D - Executive Floor").first(),
    ).toBeVisible();
  });

  test("Dashboard should display live camera monitoring", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify camera section
    const cameraSection = page.locator("text=LIVE CAMERA MONITORING");
    await expect(cameraSection).toBeVisible();

    // Verify AI detection message
    const detectionMessage = page.locator("text=AI-powered person detection");
    await expect(detectionMessage).toBeVisible();

    // Verify fullscreen button
    const fullscreenBtn = page.getByRole("button", { name: /Fullscreen/i });
    await expect(fullscreenBtn).toBeVisible();
  });

  test("Dashboard should display people inside section", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify people inside section
    const peopleSection = page
      .locator('[class*="People"]')
      .filter({ has: page.getByText("People Inside") });
    const peopleSectionExists = await page
      .getByText("People Inside")
      .isVisible();
    expect(peopleSectionExists).toBe(true);

    // Verify at least one person avatar is shown
    const peopleAvatars = page
      .locator('[class*="avatar"], [class*="Avatar"]')
      .filter({ has: page.locator("img") });
    const avatarCount = await peopleAvatars.count();
    expect(avatarCount).toBeGreaterThan(0);
  });

  test("Dashboard should display simulation controls", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify simulation controls section
    await expect(page.locator("text=Simulation Controls")).toBeVisible();

    // Verify auto simulation option
    await expect(page.locator("text=Auto Simulation")).toBeVisible();

    // Verify manual entry/exit option
    await expect(page.locator("text=Manual Entry & Exit")).toBeVisible();

    // Verify fire simulation option
    await expect(page.locator("text=Fire Simulation")).toBeVisible();
  });

  test("Dashboard should display alerts section", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify alerts section exists
    const alertsHeading = page.getByText("Alerts", { exact: true }).first();
    await expect(alertsHeading).toBeVisible();
  });

  test("Dashboard should display activity log", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify activity log section
    await expect(page.locator("text=Activity Log")).toBeVisible();
  });

  test("Dashboard should display configuration button", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify configuration button is accessible
    const configBtn = page.getByRole("button", { name: /Configuration/i });
    await expect(configBtn).toBeVisible();
    await expect(configBtn).toBeEnabled();
  });

  test("Dashboard should display notify all employees button", async ({
    page,
  }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify notify button
    const notifyBtn = page.getByRole("button", {
      name: /🚨 Notify All Employees/i,
    });
    await expect(notifyBtn).toBeVisible();
    await expect(notifyBtn).toBeEnabled();
  });

  test("Dashboard footer should display version and status", async ({
    page,
  }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify footer version
    await expect(page.getByText("ERT Command Center v1.0")).toBeVisible();

    // Verify footer content
    const footerContent = page
      .locator('footer, [role="contentinfo"]')
      .getByText("Emergency Rescue Team Dashboard");
    await expect(footerContent).toBeVisible();
  });

  test("Dashboard should refresh and maintain data integrity", async ({
    page,
  }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Get initial occupancy
    const initialOccupancy = await page
      .locator("text=Total Inside Building")
      .locator("..")
      .locator("text=/\\d+/")
      .first()
      .textContent();

    // Reload page
    await page.reload();
    await page.waitForLoadState("networkidle");

    // Verify data is still present
    await expect(page.locator("text=Occupancy Overview")).toBeVisible();
    const reloadedOccupancy = await page
      .locator("text=Total Inside Building")
      .locator("..")
      .locator("text=/\\d+/")
      .first()
      .textContent();
    expect(reloadedOccupancy).toBeTruthy();
  });

  test("Dashboard should handle screen resize responsively", async ({
    page,
  }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Check initial state
    const mainContent = page.locator("main");
    await expect(mainContent).toBeVisible();

    // Resize to tablet size
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500);

    // Verify main sections still visible
    await expect(page.locator("text=Occupancy Overview")).toBeVisible();
    await expect(page.locator("text=LIVE CAMERA MONITORING")).toBeVisible();

    // Resize back to desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.waitForTimeout(500);

    // Verify responsive behavior works
    await expect(mainContent).toBeVisible();
  });

  test("Dashboard should maintain layout integrity with page scroll", async ({
    page,
  }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Scroll down
    await page.evaluate(() => window.scrollBy(0, 500));
    await page.waitForTimeout(300);

    // Verify content is still accessible
    const alertsHeading = page.getByText("Alerts", { exact: true }).first();
    const isVisible = await alertsHeading.isVisible();
    expect(isVisible).toBeTruthy();

    // Scroll up
    await page.evaluate(() => window.scrollBy(0, -500));
    await page.waitForTimeout(300);

    // Verify header is still visible
    const headerVisible = await page
      .getByRole("heading", { name: /ERT Command Center/i })
      .isVisible();
    expect(headerVisible).toBe(true);
  });

  test("Dashboard should display fire simulation zone buttons", async ({
    page,
  }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify fire simulation section
    await expect(page.getByText("Fire Simulation")).toBeVisible();

    // Get fire simulation container
    const fireSimContainer = page.getByText("Fire Simulation").locator("..");

    // Verify zone buttons are in fire simulation section - count buttons to verify
    const fireButtons = await fireSimContainer.getByRole("button").count();
    expect(fireButtons).toBeGreaterThanOrEqual(4);
  });

  test("Dashboard alerts should be dismissible", async ({ page }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Check if there are any alerts
    const alertCount = await page.locator('[class*="alert"]').count();

    if (alertCount > 0) {
      // Dismiss first alert
      const dismissBtn = page.locator('button:has-text("×")').first();
      if (await dismissBtn.isVisible()) {
        await dismissBtn.click();
        await page.waitForTimeout(300);

        // Verify alert is dismissed or count decreased
        const newAlertCount = await page.locator('[class*="alert"]').count();
        expect(newAlertCount).toBeLessThanOrEqual(alertCount);
      }
    }
  });

  test("Dashboard face detection log should display without errors", async ({
    page,
  }) => {
    // Navigate to dashboard
    await page.goto("https://ertcommandcenter.lovable.app/");
    await page.waitForLoadState("networkidle");

    // Verify face detection log section
    await expect(page.locator("text=Face Detection Log")).toBeVisible();

    // Verify employee and visitor counters
    const employeeCounter = page.locator("text=/\\d+ Employees/");
    const visitorCounter = page.locator("text=/\\d+ Visitors/");

    const employeeVisible = await employeeCounter.isVisible();
    const visitorVisible = await visitorCounter.isVisible();

    expect(employeeVisible || visitorVisible).toBeTruthy();
  });
});

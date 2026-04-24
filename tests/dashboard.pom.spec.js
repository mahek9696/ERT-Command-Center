import { test, expect } from "@playwright/test";
import { DashboardPage } from "../pages/dashboard.page.js";
import { APP_DATA } from "../utils/test-data.js";

test.describe("Dashboard POM - JavaScript", () => {
  test("dashboard sections and status are visible", async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.open(APP_DATA.baseUrl);

    await expect(dashboard.locators.heading()).toBeVisible();
    await expect(dashboard.locators.systemOnline()).toBeVisible();
    await expect(dashboard.locators.timeDisplay()).toBeVisible();

    const sectionsVisible = await dashboard.verifyMainSectionsVisible();
    expect(sectionsVisible).toBe(true);
  });

  test("zone cards are visible", async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.open(APP_DATA.baseUrl);

    await expect(dashboard.locators.zoneA()).toBeVisible();
    await expect(dashboard.locators.zoneB()).toBeVisible();
    await expect(dashboard.locators.zoneC()).toBeVisible();
    await expect(dashboard.locators.zoneD()).toBeVisible();
  });
});

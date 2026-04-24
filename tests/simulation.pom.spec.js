import { test, expect } from "@playwright/test";
import { DashboardPage } from "../pages/dashboard.page.js";
import { APP_DATA } from "../utils/test-data.js";

test.describe("Simulation POM - JavaScript", () => {
  test("simulation controls are visible", async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.open(APP_DATA.baseUrl);

    await expect(dashboard.locators.simulationControls()).toBeVisible();
    await expect(dashboard.locators.runSimulationButton()).toBeVisible();
    await expect(dashboard.locators.fireSimulation()).toBeVisible();
  });

  test("fire simulation zone buttons are visible", async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.open(APP_DATA.baseUrl);

    await expect(page.getByRole("button", { name: /Zone A/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Zone B/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Zone C/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Zone D/i })).toBeVisible();
  });
});

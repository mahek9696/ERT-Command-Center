import { test, expect } from "@playwright/test";
import { DashboardPage } from "../pages/dashboard.page.js";
import { ConfigurationPage } from "../pages/configuration.page.js";
import { APP_DATA } from "../utils/test-data.js";

test.describe("Configuration POM - JavaScript", () => {
  test("configuration dialog opens and tabs are visible", async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const config = new ConfigurationPage(page);

    await dashboard.open(APP_DATA.baseUrl);
    await dashboard.openConfiguration();

    await expect(config.locators.dialog()).toBeVisible();
    await expect(config.locators.description()).toBeVisible();

    for (const tabKey of APP_DATA.configurationTabs) {
      await expect(config.locators[tabKey]()).toBeVisible();
    }
  });

  test("can switch tabs and close dialog", async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const config = new ConfigurationPage(page);

    await dashboard.open(APP_DATA.baseUrl);
    await dashboard.openConfiguration();

    await config.openTab("employeesTab");
    expect(await config.isTabSelected("employeesTab")).toBe(true);

    await config.openTab("ertTeamTab");
    expect(await config.isTabSelected("ertTeamTab")).toBe(true);

    await config.close();
    await expect(config.locators.dialog()).not.toBeVisible();
  });
});

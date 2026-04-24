import { BasePage } from "./base.page.js";

export class ConfigurationPage extends BasePage {
  constructor(page) {
    super(page);

    this.selectors = {
      dialog: "[role='dialog']:has-text('System Configuration')",
      closeButton: "role=button[name=/Close/i]",
      camerasTab: "role=tab[name=/Cameras/i]",
      floorPlanTab: "role=tab[name=/Floor Plan/i]",
      exitsTab: "role=tab[name=/Exits/i]",
      blindSpotsTab: "role=tab[name=/Blind Spots/i]",
      employeesTab: "role=tab[name=/Employees/i]",
      ertTeamTab: "role=tab[name=/ERT Team/i]",
      alertsTab: "role=tab[name=/Alerts/i]"
    };

    this.locators = {
      dialog: () => this.page.locator("[role='dialog']:has-text('System Configuration')"),
      closeButton: () => this.page.getByRole("button", { name: /Close/i }),
      camerasTab: () => this.page.getByRole("tab", { name: /Cameras/i }),
      floorPlanTab: () => this.page.getByRole("tab", { name: /Floor Plan/i }),
      exitsTab: () => this.page.getByRole("tab", { name: /Exits/i }),
      blindSpotsTab: () => this.page.getByRole("tab", { name: /Blind Spots/i }),
      employeesTab: () => this.page.getByRole("tab", { name: /Employees/i }),
      ertTeamTab: () => this.page.getByRole("tab", { name: /ERT Team/i }),
      alertsTab: () => this.page.getByRole("tab", { name: /Alerts/i }),
      description: () => this.page.locator("text=Manage cameras, zones, team members, and alert settings"),
      cameraConfig: () => this.page.locator("text=Camera Configuration"),
      cameraItems: () => this.page.locator("text=/CAM-\\d{2}:/")
    };
  }

  async isOpen() {
    return this.locators.dialog().isVisible();
  }

  async close() {
    await this.locators.closeButton().click();
  }

  async openTab(tabName) {
    const tab = this.locators[tabName];
    if (!tab) throw new Error(`Unknown tab: ${tabName}`);
    await tab().click();
  }

  async isTabSelected(tabName) {
    const tab = this.locators[tabName];
    if (!tab) return false;
    return (await tab().getAttribute("aria-selected")) === "true";
  }
}

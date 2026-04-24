import { BasePage } from "./base.page.js";

export class DashboardPage extends BasePage {
  constructor(page) {
    super(page);

    this.selectors = {
      heading: "role=heading[name=/ERT Command Center/i]",
      occupancyOverview: "text=Occupancy Overview",
      zoneOccupancy: "text=Zone Occupancy",
      liveCamera: "text=LIVE CAMERA MONITORING",
      peopleInside: "text=People Inside",
      simulationControls: "text=Simulation Controls",
      alerts: "text=Alerts",
      activityLog: "text=Activity Log",
      configButton: "role=button[name=/Configuration/i]",
      notifyButton: "role=button[name=/Notify All Employees/i]",
      runSimulationButton: "role=button[name=/Run Simulation/i]",
      fireSimulation: "text=Fire Simulation",
    };

    this.locators = {
      heading: () =>
        this.page.getByRole("heading", { name: /ERT Command Center/i }),
      occupancyOverview: () => this.page.locator("text=Occupancy Overview"),
      zoneOccupancy: () => this.page.locator("text=Zone Occupancy"),
      liveCamera: () => this.page.locator("text=LIVE CAMERA MONITORING"),
      peopleInside: () => this.page.locator("text=People Inside"),
      simulationControls: () => this.page.locator("text=Simulation Controls"),
      alerts: () => this.page.getByText("Alerts", { exact: true }).first(),
      activityLog: () => this.page.locator("text=Activity Log"),
      configButton: () =>
        this.page.getByRole("button", { name: /Configuration/i }),
      notifyButton: () =>
        this.page.getByRole("button", { name: /Notify All Employees/i }),
      runSimulationButton: () =>
        this.page.getByRole("button", { name: /Run Simulation/i }),
      fireSimulation: () => this.page.locator("text=Fire Simulation"),
      systemOnline: () => this.page.locator("text=System Online"),
      timeDisplay: () => this.page.locator("text=/^\\d{2}:\\d{2}:\\d{2}$/"),
      zoneA: () => this.page.getByText("Zone A - Main Office").first(),
      zoneB: () => this.page.getByText("Zone B - Conference Area").first(),
      zoneC: () => this.page.getByText("Zone C - IT Department").first(),
      zoneD: () => this.page.getByText("Zone D - Executive Floor").first(),
    };
  }

  async open(url) {
    await this.page.goto(url, { waitUntil: "domcontentloaded" });
    await this.locators.heading().waitFor({ state: "visible" });
  }

  async openConfiguration() {
    await this.locators.configButton().click();
  }

  async runSimulation() {
    await this.locators.runSimulationButton().click();
  }

  async verifyMainSectionsVisible() {
    const checks = await Promise.all([
      this.locators.occupancyOverview().isVisible(),
      this.locators.zoneOccupancy().isVisible(),
      this.locators.liveCamera().isVisible(),
      this.locators.peopleInside().isVisible(),
      this.locators.simulationControls().isVisible(),
      this.locators.alerts().isVisible(),
      this.locators.activityLog().isVisible(),
    ]);

    return checks.every(Boolean);
  }
}

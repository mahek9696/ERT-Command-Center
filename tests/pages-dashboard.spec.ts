// @ts-check
import { Page, Locator } from '@playwright/test';

/**
 * DashboardPage - Page Object for ERT Command Center Dashboard
 * Manages all dashboard interactions and element locators
 */
export class DashboardPage {
  protected page: Page;

  // Header and Navigation Locators
  private titleHeading = () => this.page.getByRole('heading', { name: /ERT Command Center/i });
  private notifyAllEmployeesBtn = () => this.page.getByRole('button', { name: /🚨 Notify All Employees/i });
  private configurationBtn = () => this.page.getByRole('button', { name: /Configuration/i });
  private statusDisplay = () => this.page.locator('text=NORMAL');
  private timeDisplay = () => this.page.locator('text=/^\\d{2}:\\d{2}:\\d{2}$/');

  // Occupancy Overview Locators
  private occupancyOverviewSection = () => this.page.locator('text=Occupancy Overview');
  private totalInsideBuildingCard = () => this.page.locator('text=Total Inside Building');
  private totalInsideCount = () => this.page.locator('text=Total Inside Building').locator('..').locator('text=9');

  // Zone Occupancy Locators
  private zoneOccupancySection = () => this.page.locator('text=Zone Occupancy');
  private zoneAArea = () => this.page.locator('text=Zone A - Main Office');
  private zoneBArea = () => this.page.locator('text=Zone B - Conference Area');
  private zoneCArea = () => this.page.locator('text=Zone C - IT Department');
  private zoneDArea = () => this.page.locator('text=Zone D - Executive Floor');

  // Live Camera Monitoring Locators
  private liveCameraSection = () => this.page.locator('text=LIVE CAMERA MONITORING');
  private cameraFullscreenBtn = () => this.page.getByRole('button', { name: /Fullscreen/i });
  private cameraDropdown = () => this.page.locator('select, [role="combobox"]').first();
  private cameraStatus = () => this.page.locator('text=AI-powered person detection');

  // People Inside Section
  private peopleInsideSection = () => this.page.locator('text=People Inside');
  private peopleAvatars = () => this.page.locator('[role="img"]').filter({ has: this.page.locator('text=/^[A-Z]$/') });

  // Simulation Controls Locators
  private simulationControlsSection = () => this.page.locator('text=Simulation Controls');
  private autoSimulationDropdown = () => this.page.locator('select, [role="combobox"]').nth(1);
  private speedControl = () => this.page.locator('input[type="range"]');
  private runSimulationBtn = () => this.page.getByRole('button', { name: /Run Simulation/i });

  // Manual Entry/Exit Locators
  private manualEntryExitSection = () => this.page.locator('text=Manual Entry & Exit');
  private personSelectDropdown = () => this.page.locator('select, [role="combobox"]').nth(2);
  private zoneSelectDropdown = () => this.page.locator('select, [role="combobox"]').nth(3);
  private entryBtn = () => this.page.getByRole('button', { name: /Entry/i });
  private exitBtn = () => this.page.getByRole('button', { name: /Exit/i });

  // Fire Simulation Locators
  private fireSimulationSection = () => this.page.locator('text=Fire Simulation');
  private fireZoneABtn = () => this.page.getByRole('button', { name: /Zone A$/i });
  private fireZoneBBtn = () => this.page.getByRole('button', { name: /Zone B$/i });
  private fireZoneCBtn = () => this.page.getByRole('button', { name: /Zone C$/i });
  private fireZoneDBtn = () => this.page.getByRole('button', { name: /Zone D$/i });

  // Alerts Locators
  private alertsSection = () => this.page.locator('text=Alerts');
  private alertItems = () => this.page.locator('[class*="alert"]');
  private alertDismissBtn = () => this.page.locator('button:has-text("×")').first();

  // Face Detection Log Locators
  private faceDetectionLogSection = () => this.page.locator('text=Face Detection Log');
  private employeeCountBadge = () => this.page.locator('text=/\\d+ Employees/');
  private visitorCountBadge = () => this.page.locator('text=/\\d+ Visitors/');

  // Activity Log Locators
  private activityLogSection = () => this.page.locator('text=Activity Log');
  private activityEntries = () => this.page.locator('[class*="activity"]');

  // Footer Locators
  private footerText = () => this.page.locator('text=ERT Command Center v1.0');
  private systemStatusOnline = () => this.page.locator('text=System Online');

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to dashboard
   */
  async navigateToDashboard(url: string = 'https://ertcommandcenter.lovable.app/'): Promise<void> {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify dashboard loaded successfully
   */
  async isDashboardLoaded(): Promise<boolean> {
    return this.titleHeading().isVisible();
  }

  /**
   * Get occupancy count
   */
  async getOccupancyCount(): Promise<string> {
    const countText = await this.totalInsideCount().textContent();
    return countText || '0';
  }

  /**
   * Click configuration button
   */
  async openConfiguration(): Promise<void> {
    await this.configurationBtn().click();
  }

  /**
   * Click notify all employees button
   */
  async notifyAllEmployees(): Promise<void> {
    await this.notifyAllEmployeesBtn().click();
  }

  /**
   * Open camera fullscreen
   */
  async openCameraFullscreen(): Promise<void> {
    await this.cameraFullscreenBtn().click();
  }

  /**
   * Select camera from dropdown
   */
  async selectCamera(cameraName: string): Promise<void> {
    await this.cameraDropdown().selectOption(cameraName);
  }

  /**
   * Run simulation with specified mode
   */
  async runSimulation(mode: string): Promise<void> {
    await this.autoSimulationDropdown().selectOption(mode);
    await this.runSimulationBtn().click();
  }

  /**
   * Set simulation speed
   */
  async setSimulationSpeed(speed: number): Promise<void> {
    await this.speedControl().fill(String(speed));
  }

  /**
   * Add person manual entry
   */
  async manualEntryPerson(personName: string, zoneName: string): Promise<void> {
    await this.personSelectDropdown().selectOption(personName);
    await this.zoneSelectDropdown().selectOption(zoneName);
    await this.entryBtn().click();
  }

  /**
   * Remove person manual exit
   */
  async manualExitPerson(personName: string, zoneName: string): Promise<void> {
    await this.personSelectDropdown().selectOption(personName);
    await this.zoneSelectDropdown().selectOption(zoneName);
    await this.exitBtn().click();
  }

  /**
   * Trigger fire simulation for zone
   */
  async triggerFireSimulation(zone: string): Promise<void> {
    switch (zone.toUpperCase()) {
      case 'A':
        await this.fireZoneABtn().click();
        break;
      case 'B':
        await this.fireZoneBBtn().click();
        break;
      case 'C':
        await this.fireZoneCBtn().click();
        break;
      case 'D':
        await this.fireZoneDBtn().click();
        break;
    }
  }

  /**
   * Get alerts count
   */
  async getAlertsCount(): Promise<number> {
    return this.alertItems().count();
  }

  /**
   * Dismiss alert
   */
  async dismissAlert(): Promise<void> {
    await this.alertDismissBtn().click();
  }

  /**
   * Get employee count from face detection log
   */
  async getEmployeeCount(): Promise<string> {
    const text = await this.employeeCountBadge().textContent();
    return text?.match(/\\d+/)?.[0] || '0';
  }

  /**
   * Get visitor count from face detection log
   */
  async getVisitorCount(): Promise<string> {
    const text = await this.visitorCountBadge().textContent();
    return text?.match(/\\d+/)?.[0] || '0';
  }

  /**
   * Get activity log entries count
   */
  async getActivityLogEntriesCount(): Promise<number> {
    return this.activityEntries().count();
  }

  /**
   * Verify zone occupancy is displayed
   */
  async verifyZoneOccupancyDisplayed(): Promise<boolean> {
    return this.zoneOccupancySection().isVisible();
  }

  /**
   * Verify live camera monitoring is active
   */
  async verifyCameraMonitoringActive(): Promise<boolean> {
    return this.liveCameraSection().isVisible();
  }

  /**
   * Get system status
   */
  async getSystemStatus(): Promise<string | null> {
    return this.statusDisplay().textContent();
  }

  /**
   * Get current time from display
   */
  async getCurrentTimeDisplay(): Promise<string | null> {
    return this.timeDisplay().textContent();
  }

  /**
   * Wait for alert to appear
   */
  async waitForAlertAppear(timeout: number = 5000): Promise<void> {
    await this.alertItems().first().waitFor({ state: 'visible', timeout });
  }

  /**
   * Get alert message text
   */
  async getAlertMessage(): Promise<string | null> {
    return this.alertItems().first().textContent();
  }

  /**
   * Close configuration dialog if open
   */
  async closeConfigurationDialog(): Promise<void> {
    const closeBtn = this.page.getByRole('button', { name: /close/i });
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
    }
  }

  /**
   * Verify all main sections are visible
   */
  async verifyAllMainSectionsVisible(): Promise<boolean> {
    const occupancyVisible = await this.occupancyOverviewSection().isVisible();
    const zoneVisible = await this.zoneOccupancySection().isVisible();
    const cameraVisible = await this.liveCameraSection().isVisible();
    const peopleVisible = await this.peopleInsideSection().isVisible();
    const simulationVisible = await this.simulationControlsSection().isVisible();
    return occupancyVisible && zoneVisible && cameraVisible && peopleVisible && simulationVisible;
  }

  /**
   * Check system is online
   */
  async isSystemOnline(): Promise<boolean> {
    return this.systemStatusOnline().isVisible();
  }
}

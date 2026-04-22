// @ts-check
import { Page, Locator } from '@playwright/test';

/**
 * ConfigurationPage - Page Object for System Configuration
 * Manages all configuration panel interactions
 */
export class ConfigurationPage {
  protected page: Page;

  // Dialog and Header
  private configDialog = () => this.page.locator('[role="dialog"]:has-text("System Configuration")');
  private configHeader = () => this.page.locator('text=System Configuration');
  private configDescription = () => this.page.locator('text=Manage cameras, zones, team members, and alert settings');
  private closeConfigBtn = () => this.page.getByRole('button', { name: /Close/i });

  // Tab Locators
  private camerasTab = () => this.page.getByRole('tab', { name: /Cameras/i });
  private floorPlanTab = () => this.page.getByRole('tab', { name: /Floor Plan/i });
  private exitsTab = () => this.page.getByRole('tab', { name: /Exits/i });
  private blindSpotsTab = () => this.page.getByRole('tab', { name: /Blind Spots/i });
  private employeesTab = () => this.page.getByRole('tab', { name: /Employees/i });
  private ertTeamTab = () => this.page.getByRole('tab', { name: /ERT Team/i });
  private alertsTab = () => this.page.getByRole('tab', { name: /Alerts/i });

  // Cameras Tab Elements
  private camerasSection = () => this.page.locator('text=Camera Configuration');
  private addCameraBtn = () => this.page.getByRole('button', { name: /Add Camera/i });
  private howToConnectBtn = () => this.page.getByRole('button', { name: /How to connect network cameras/i });
  private cameraList = () => this.page.locator('[class*="camera"]');
  private cameraItems = () => this.page.locator('text=/CAM-\\d{2}:/');

  // Employees Tab Elements
  private employeesSection = () => this.page.locator('text=Employee Management');
  private addEmployeeBtn = () => this.page.getByRole('button', { name: /Add Employee|Add/i });
  private employeeList = () => this.page.locator('[class*="employee"]');

  // ERT Team Tab Elements
  private ertTeamSection = () => this.page.locator('text=ERT Team');
  private addTeamMemberBtn = () => this.page.getByRole('button', { name: /Add Team Member|Add/i });
  private teamMemberList = () => this.page.locator('[class*="team"]');

  // Alerts Tab Elements
  private alertsSection = () => this.page.locator('text=Alert Configuration');
  private addAlertBtn = () => this.page.getByRole('button', { name: /Add Alert|Create Alert/i });
  private alertRulesList = () => this.page.locator('[class*="alert"]');

  // Form Fields
  private nameInput = () => this.page.getByLabel(/Name|Title/i);
  private emailInput = () => this.page.getByLabel(/Email/i);
  private phoneInput = () => this.page.getByLabel(/Phone/i);
  private roleSelect = () => this.page.locator('select, [role="combobox"]').first();
  private descriptionInput = () => this.page.getByLabel(/Description/i);

  // Action Buttons
  private saveBtn = () => this.page.getByRole('button', { name: /Save|Update/i });
  private deleteBtn = () => this.page.getByRole('button', { name: /Delete|Remove/i });
  private editBtn = () => this.page.getByRole('button', { name: /Edit/i });
  private cancelBtn = () => this.page.getByRole('button', { name: /Cancel/i });

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Verify configuration dialog is open
   */
  async isConfigurationDialogOpen(): Promise<boolean> {
    return this.configDialog().isVisible();
  }

  /**
   * Close configuration dialog
   */
  async closeConfiguration(): Promise<void> {
    await this.closeConfigBtn().click();
  }

  /**
   * Switch to Cameras tab
   */
  async switchToCamerasTab(): Promise<void> {
    await this.camerasTab().click();
  }

  /**
   * Switch to Floor Plan tab
   */
  async switchToFloorPlanTab(): Promise<void> {
    await this.floorPlanTab().click();
  }

  /**
   * Switch to Exits tab
   */
  async switchToExitsTab(): Promise<void> {
    await this.exitsTab().click();
  }

  /**
   * Switch to Blind Spots tab
   */
  async switchToBlindSpotsTab(): Promise<void> {
    await this.blindSpotsTab().click();
  }

  /**
   * Switch to Employees tab
   */
  async switchToEmployeesTab(): Promise<void> {
    await this.employeesTab().click();
  }

  /**
   * Switch to ERT Team tab
   */
  async switchToErtTeamTab(): Promise<void> {
    await this.ertTeamTab().click();
  }

  /**
   * Switch to Alerts tab
   */
  async switchToAlertsTab(): Promise<void> {
    await this.alertsTab().click();
  }

  /**
   * Get number of cameras configured
   */
  async getCameraCount(): Promise<number> {
    await this.switchToCamerasTab();
    return this.cameraItems().count();
  }

  /**
   * Click Add Camera button
   */
  async clickAddCamera(): Promise<void> {
    await this.switchToCamerasTab();
    await this.addCameraBtn().click();
  }

  /**
   * Open how to connect network cameras help
   */
  async openNetworkCameraHelp(): Promise<void> {
    await this.switchToCamerasTab();
    await this.howToConnectBtn().click();
  }

  /**
   * Get number of employees
   */
  async getEmployeeCount(): Promise<number> {
    await this.switchToEmployeesTab();
    return this.employeeList().count();
  }

  /**
   * Click Add Employee button
   */
  async clickAddEmployee(): Promise<void> {
    await this.switchToEmployeesTab();
    await this.addEmployeeBtn().click();
  }

  /**
   * Fill employee form
   */
  async fillEmployeeForm(name: string, email: string, phone: string, role: string, description?: string): Promise<void> {
    await this.nameInput().fill(name);
    await this.emailInput().fill(email);
    await this.phoneInput().fill(phone);
    await this.roleSelect().selectOption(role);
    if (description) {
      await this.descriptionInput().fill(description);
    }
  }

  /**
   * Save employee
   */
  async saveEmployee(): Promise<void> {
    await this.saveBtn().click();
  }

  /**
   * Get number of ERT Team members
   */
  async getErtTeamCount(): Promise<number> {
    await this.switchToErtTeamTab();
    return this.teamMemberList().count();
  }

  /**
   * Click Add Team Member button
   */
  async clickAddTeamMember(): Promise<void> {
    await this.switchToErtTeamTab();
    await this.addTeamMemberBtn().click();
  }

  /**
   * Get number of alert rules
   */
  async getAlertRulesCount(): Promise<number> {
    await this.switchToAlertsTab();
    return this.alertRulesList().count();
  }

  /**
   * Click Add Alert button
   */
  async clickAddAlert(): Promise<void> {
    await this.switchToAlertsTab();
    await this.addAlertBtn().click();
  }

  /**
   * Delete item (generic)
   */
  async deleteItem(): Promise<void> {
    await this.deleteBtn().click();
  }

  /**
   * Edit item (generic)
   */
  async editItem(): Promise<void> {
    await this.editBtn().click();
  }

  /**
   * Cancel operation
   */
  async cancelOperation(): Promise<void> {
    await this.cancelBtn().click();
  }

  /**
   * Verify all tabs are visible
   */
  async verifyAllTabsVisible(): Promise<boolean> {
    const camerasVisible = await this.camerasTab().isVisible();
    const floorPlanVisible = await this.floorPlanTab().isVisible();
    const exitsVisible = await this.exitsTab().isVisible();
    const blindSpotsVisible = await this.blindSpotsTab().isVisible();
    const employeesVisible = await this.employeesTab().isVisible();
    const ertTeamVisible = await this.ertTeamTab().isVisible();
    const alertsVisible = await this.alertsTab().isVisible();

    return (
      camerasVisible &&
      floorPlanVisible &&
      exitsVisible &&
      blindSpotsVisible &&
      employeesVisible &&
      ertTeamVisible &&
      alertsVisible
    );
  }

  /**
   * Verify Cameras tab is selected
   */
  async verifyTabSelected(tabName: string): Promise<boolean> {
    let tab;
    switch (tabName.toLowerCase()) {
      case 'cameras':
        tab = this.camerasTab();
        break;
      case 'floorplan':
        tab = this.floorPlanTab();
        break;
      case 'exits':
        tab = this.exitsTab();
        break;
      case 'blindspots':
        tab = this.blindSpotsTab();
        break;
      case 'employees':
        tab = this.employeesTab();
        break;
      case 'ertteam':
        tab = this.ertTeamTab();
        break;
      case 'alerts':
        tab = this.alertsTab();
        break;
      default:
        return false;
    }

    const ariaSelected = await tab.getAttribute('aria-selected');
    return ariaSelected === 'true';
  }

  /**
   * Get form field value
   */
  async getFormFieldValue(fieldName: string): Promise<string | null> {
    switch (fieldName.toLowerCase()) {
      case 'name':
        return this.nameInput().inputValue();
      case 'email':
        return this.emailInput().inputValue();
      case 'phone':
        return this.phoneInput().inputValue();
      default:
        return null;
    }
  }

  /**
   * Clear form
   */
  async clearForm(): Promise<void> {
    await this.nameInput().clear();
    await this.emailInput().clear();
    await this.phoneInput().clear();
  }

  /**
   * Is save button enabled
   */
  async isSaveButtonEnabled(): Promise<boolean> {
    return this.saveBtn().isEnabled();
  }

  /**
   * Is delete button visible
   */
  async isDeleteButtonVisible(): Promise<boolean> {
    return this.deleteBtn().isVisible();
  }
}

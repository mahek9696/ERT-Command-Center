# ERT Command Center - Complete Test Plan from BRD Perspective

## Application Overview

The ERT Command Center is a centralized operational platform providing command visibility, coordination, and controlled execution of ERT-related workflows. This comprehensive test plan covers all functional and non-functional requirements from the Business Requirements Document perspective, including authentication, authorization, dashboard operations, command workflows, notifications, reporting, audit trails, and API integrations across all supported user roles.

## Test Scenarios

### 1. Authentication & Access Control (P1 - Critical)

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid user login with correct credentials

**File:** `tests/auth/valid-login.spec.ts`

**Steps:**
  1. Navigate to the ERT Command Center login page
    - expect: Login form is displayed
    - expect: Email/username input field is visible
    - expect: Password input field is visible
    - expect: Login button is enabled
  2. Enter valid username/email in the username field
    - expect: Username field accepts input
    - expect: No validation errors are shown
  3. Enter valid password in the password field
    - expect: Password field accepts input and masks the characters
    - expect: No validation errors are shown
  4. Click the Login button
    - expect: System processes the credentials
    - expect: User is authenticated successfully
    - expect: User is redirected to the dashboard or home page
    - expect: User session is created with appropriate role permissions

#### 1.2. Login failure with incorrect password

**File:** `tests/auth/invalid-password.spec.ts`

**Steps:**
  1. Navigate to the ERT Command Center login page
    - expect: Login form is displayed
  2. Enter valid username/email
    - expect: Username field accepts input
  3. Enter an incorrect password
    - expect: Password field accepts input
  4. Click the Login button
    - expect: Login attempt is rejected
    - expect: Error message 'Invalid password' or 'Invalid credentials' is displayed
    - expect: User remains on the login page
    - expect: Failed login attempt is logged in the audit trail

#### 1.3. Login failure with non-existent user

**File:** `tests/auth/nonexistent-user.spec.ts`

**Steps:**
  1. Navigate to the ERT Command Center login page
    - expect: Login form is displayed
  2. Enter a non-existent username/email
    - expect: Username field accepts input
  3. Enter any password
    - expect: Password field accepts input
  4. Click the Login button
    - expect: Login attempt is rejected
    - expect: Generic error message is displayed (no user enumeration hint)
    - expect: User remains on the login page
    - expect: Failed login attempt is logged

#### 1.4. Account lockout after multiple failed login attempts

**File:** `tests/auth/account-lockout.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login form is displayed
  2. Attempt login with valid username and wrong password 5 times consecutively
    - expect: First 4 attempts show error messages
    - expect: 5th attempt triggers account lockout
    - expect: Error message displays 'Account locked due to multiple failed attempts'
  3. Wait for the configured lockout duration (e.g., 30 minutes) or manual unlock
    - expect: User cannot login during lockout period
  4. Attempt login after lockout period expires
    - expect: User can login with correct credentials
    - expect: Account is unlocked and functional

#### 1.5. Password reset functionality

**File:** `tests/auth/password-reset.spec.ts`

**Steps:**
  1. Navigate to the login page and click 'Forgot Password' link
    - expect: Password reset form is displayed
    - expect: Email input field is visible
  2. Enter a registered email address
    - expect: Email field accepts input
    - expect: No validation error is shown
  3. Click 'Send Reset Link' button
    - expect: System sends a password reset email
    - expect: Confirmation message 'Email sent successfully' is displayed
  4. Check the email and click the reset link within the token expiry window
    - expect: User is directed to the password reset page
    - expect: Reset link is valid and functional
  5. Enter a new password and confirm it
    - expect: New password meets complexity requirements (if enforced)
    - expect: Confirmation password matches
  6. Click 'Reset Password' button
    - expect: Password is updated
    - expect: User is redirected to login page
    - expect: Success message is displayed
    - expect: User can login with the new password

#### 1.6. Session timeout after inactivity

**File:** `tests/auth/session-timeout.spec.ts`

**Steps:**
  1. Login with valid credentials
    - expect: User is authenticated and on the dashboard
  2. Remain inactive on the application for the configured session timeout duration (e.g., 30 minutes)
    - expect: Session timer is running in the background
  3. Attempt to perform any action after timeout expires
    - expect: Session has expired
    - expect: User is redirected to login page
    - expect: Warning message 'Your session has expired' is displayed

#### 1.7. Successful logout

**File:** `tests/auth/logout.spec.ts`

**Steps:**
  1. Login with valid credentials
    - expect: User is authenticated on the dashboard
  2. Locate and click the logout/sign-out button
    - expect: Logout option is visible and accessible
    - expect: Button is easily identifiable
  3. Click the logout button
    - expect: Session is terminated
    - expect: User is redirected to login page
    - expect: All session data is cleared from the application
    - expect: Logout event is recorded in audit trail

#### 1.8. Prevent access to protected pages without authentication

**File:** `tests/auth/unauthenticated-access.spec.ts`

**Steps:**
  1. Attempt to directly access a protected URL (e.g., dashboard) without logging in
    - expect: User is redirected to the login page
    - expect: Requested URL is not accessible
  2. Verify the browser intercepts the direct navigation
    - expect: No content from the protected page is visible
    - expect: Login form is displayed
  3. Successfully login
    - expect: User is redirected to the dashboard
    - expect: Previously attempted URL or dashboard is loaded

#### 1.9. Multi-factor authentication (if implemented)

**File:** `tests/auth/mfa.spec.ts`

**Steps:**
  1. Login with credentials for an account with MFA enabled
    - expect: Primary login is accepted
    - expect: MFA prompt/challenge is displayed
  2. Complete the MFA verification (e.g., OTP, biometric, security questions)
    - expect: MFA prompt displays appropriate input field
  3. Enter the correct MFA code/response
    - expect: MFA verification is successful
    - expect: User is authenticated and redirected to dashboard
  4. Attempt MFA login with incorrect code
    - expect: Error message 'Invalid MFA code' is displayed
    - expect: MFA prompt remains for retry

### 2. Role-Based Access Control (RBAC) (P1 - Critical)

**Seed:** `tests/seed.spec.ts`

#### 2.1. Admin role has full system access

**File:** `tests/rbac/admin-full-access.spec.ts`

**Steps:**
  1. Login with an Admin user account
    - expect: User is authenticated as Admin
  2. Verify visibility of all menu items and features
    - expect: Admin sees all main menu options
    - expect: All dashboard sections are accessible
    - expect: Settings, user management, and system configuration options are visible
  3. Verify ability to perform all actions
    - expect: Can create commands
    - expect: Can update any commands
    - expect: Can close commands
    - expect: Can access all reports
    - expect: Can manage users and roles
    - expect: Can view audit trail
    - expect: Can access integrations configuration

#### 2.2. Manager role has operational and team management access

**File:** `tests/rbac/manager-access.spec.ts`

**Steps:**
  1. Login with a Manager user account
    - expect: User is authenticated as Manager
  2. Verify presence of operational menu items
    - expect: Dashboard is visible
    - expect: Command action items are available
    - expect: Team/Resource management is visible
  3. Verify absence of admin-level features
    - expect: Settings menu is not visible or disabled
    - expect: User management is not accessible
    - expect: System configuration options are hidden
  4. Verify operational permissions
    - expect: Can create and update commands
    - expect: Can view team members' commands
    - expect: Can view operational reports
    - expect: Cannot delete other users

#### 2.3. Viewer role has read-only access

**File:** `tests/rbac/viewer-readonly-access.spec.ts`

**Steps:**
  1. Login with a Viewer user account
    - expect: User is authenticated as Viewer
  2. Navigate to the dashboard
    - expect: Dashboard data is displayed
    - expect: All data is in read-only mode
  3. Verify all action buttons are disabled or hidden
    - expect: Create command button is disabled/hidden
    - expect: Edit buttons are disabled/hidden
    - expect: Delete buttons are disabled/hidden
    - expect: Only View/Read operations are available
  4. Attempt to modify any data by direct API call
    - expect: API request is rejected
    - expect: Error message 'Insufficient permissions' is returned

#### 2.4. Role-specific API access control

**File:** `tests/rbac/api-access-control.spec.ts`

**Steps:**
  1. Login as a Viewer and obtain the session token
    - expect: User receives a valid session token
  2. Attempt to call an Admin-only API (e.g., /api/admin/users)
    - expect: API request is rejected
    - expect: Response: 403 Forbidden or 401 Unauthorized
    - expect: Error message 'Access Denied' is returned
  3. Call a Viewer-accessible API (e.g., /api/commands/list)
    - expect: API request is successful
    - expect: Response: 200 OK
    - expect: Only authorized data is returned
  4. Logout and verify token is invalidated
    - expect: Session token is no longer valid
    - expect: Subsequent API calls with old token are rejected

#### 2.5. Role-based menu visibility

**File:** `tests/rbac/menu-visibility.spec.ts`

**Steps:**
  1. Login as Admin and observe menu items
    - expect: Full menu is displayed with all sections
  2. Logout and login as Manager
    - expect: Manager menu is displayed without admin sections
  3. Logout and login as Viewer
    - expect: Viewer menu shows only read-only dashboards and reports
  4. Verify no hidden menu items are accessible via URL manipulation
    - expect: Accessing hidden URLs shows 403 Forbidden
    - expect: Menu is accurately reflecting user permissions

#### 2.6. Prevent unauthorized role elevation

**File:** `tests/rbac/prevent-role-elevation.spec.ts`

**Steps:**
  1. Login as a Viewer user
    - expect: User is authenticated with Viewer role
  2. Attempt to modify user role via browser developer tools or API call
    - expect: Role modification request is rejected
    - expect: User remains as Viewer
  3. Refresh the page or logout/login
    - expect: Role is still Viewer
    - expect: No privilege escalation has occurred

#### 2.7. Denied actions are properly logged

**File:** `tests/rbac/denied-actions-logged.spec.ts`

**Steps:**
  1. Login as a Viewer
    - expect: User is authenticated
  2. Attempt to access admin panel or perform admin action
    - expect: Action is denied
    - expect: Error message is displayed
  3. Check the audit trail logs
    - expect: Denied action attempt is recorded
    - expect: Timestamp, user, action, and result are captured
    - expect: Entry shows 'Unauthorized Access Attempt' or similar

### 3. Dashboard & Data Display (P1 - Critical)

**Seed:** `tests/seed.spec.ts`

#### 3.1. Dashboard loads successfully with all data

**File:** `tests/dashboard/initial-load.spec.ts`

**Steps:**
  1. Login and navigate to the dashboard
    - expect: Dashboard page loads
    - expect: Page title and header are displayed
    - expect: No 500 errors or blank screens
  2. Wait for all data to load
    - expect: Status cards are populated with data
    - expect: Command list is displayed
    - expect: Recent activities are visible
  3. Verify all dashboard sections are rendered
    - expect: All key widgets are visible
    - expect: No missing UI components

#### 3.2. Dashboard data refresh functionality

**File:** `tests/dashboard/data-refresh.spec.ts`

**Steps:**
  1. Load the dashboard and note the displayed data
    - expect: Initial data is displayed with timestamp
  2. Click the refresh button
    - expect: Refresh button is visible and clickable
    - expect: Loading indicator appears briefly
  3. Verify data is reloaded
    - expect: Dashboard data is refreshed
    - expect: Timestamp is updated
    - expect: Latest data from server is displayed

#### 3.3. Dashboard status cards display correct data

**File:** `tests/dashboard/status-cards.spec.ts`

**Steps:**
  1. View the dashboard status cards
    - expect: Status cards are visible
    - expect: Cards display key metrics (e.g., Active Commands, Completed, Pending)
  2. Verify card values match the actual data
    - expect: Active Commands count is accurate
    - expect: Completed Commands count is accurate
    - expect: Pending Commands count is accurate
  3. Click on a status card to drill down
    - expect: Navigation to detailed view works
    - expect: Filter is applied correctly
    - expect: Detailed list matches the card metric

#### 3.4. Dashboard filtering capability

**File:** `tests/dashboard/filtering.spec.ts`

**Steps:**
  1. Locate and open the filter panel on the dashboard
    - expect: Filter controls are visible
    - expect: Multiple filter options are available (e.g., Status, Date, Owner)
  2. Apply a filter (e.g., Status = 'Active')
    - expect: Filter is applied
    - expect: Dashboard data is filtered
    - expect: Only matching records are displayed
  3. Apply multiple filters (e.g., Status AND Owner)
    - expect: Multiple filters can be combined
    - expect: Data matches all filter criteria
    - expect: Filter controls show active filters
  4. Clear filters
    - expect: All data is displayed again
    - expect: Filters are reset

#### 3.5. Dashboard performance under load

**File:** `tests/dashboard/performance-load.spec.ts`

**Steps:**
  1. Load the dashboard with a large dataset (e.g., 10,000+ records)
    - expect: Dashboard begins loading
    - expect: No immediate errors or timeouts
  2. Measure page load time
    - expect: Load time is within acceptable range (e.g., < 3 seconds)
    - expect: Page is usable before all data loads (progressive loading)
    - expect: Pagination or lazy loading is implemented
  3. Perform filtering operations on large dataset
    - expect: Filter operations complete within acceptable time
    - expect: UI remains responsive while filtering

#### 3.6. Dashboard auto-refresh at intervals

**File:** `tests/dashboard/auto-refresh.spec.ts`

**Steps:**
  1. Load the dashboard and enable auto-refresh
    - expect: Auto-refresh option is available
    - expect: Refresh interval can be configured (e.g., 30 seconds)
  2. Wait for the auto-refresh interval to expire
    - expect: Dashboard automatically refreshes
    - expect: Data is updated
    - expect: No manual refresh needed
  3. Check if updates are visible
    - expect: New data from backend is reflected
    - expect: Timestamp is updated

#### 3.7. Dashboard handles missing or null data gracefully

**File:** `tests/dashboard/null-data-handling.spec.ts`

**Steps:**
  1. Simulate missing data in a dashboard field
    - expect: Field displays a placeholder (e.g., 'N/A' or '-')
  2. Verify the dashboard still renders correctly
    - expect: Missing data does not break the layout
    - expect: Other data is displayed correctly
  3. Check error handling for failed data load
    - expect: If data load fails, friendly error message is shown
    - expect: Page does not crash or show generic errors

#### 3.8. Dashboard is responsive on mobile devices

**File:** `tests/dashboard/mobile-responsive.spec.ts`

**Steps:**
  1. Access the dashboard on a mobile device or using responsive design mode
    - expect: Layout adapts to mobile screen size
  2. Verify all essential content is visible
    - expect: Status cards are stacked or adjusted
    - expect: Navigation is accessible
    - expect: Data is readable
  3. Test interactions on mobile
    - expect: Buttons are clickable and appropriately sized
    - expect: Filters work on mobile
    - expect: Navigation is usable

### 4. Command Actions & Workflow (P1 - Critical)

**Seed:** `tests/seed.spec.ts`

#### 4.1. Create a new command with required fields

**File:** `tests/commands/create-command.spec.ts`

**Steps:**
  1. Navigate to the command creation form
    - expect: Create Command form is displayed
    - expect: All required fields are marked
    - expect: Form fields are accessible
  2. Fill in required fields (Title, Description, Priority, Owner, Due Date)
    - expect: All fields accept input
    - expect: No validation errors appear during input
  3. Click the Create/Submit button
    - expect: Form is validated
    - expect: Command is created successfully
    - expect: Confirmation message is displayed
    - expect: New command appears in the command list
    - expect: User is redirected to command details or list view

#### 4.2. Create command with validation errors

**File:** `tests/commands/create-command-validation.spec.ts`

**Steps:**
  1. Open the Create Command form
    - expect: Form is displayed with validation rules
  2. Leave required fields empty and attempt to submit
    - expect: Form validation fails
    - expect: Error messages identify missing required fields
    - expect: Submit button action is prevented
  3. Enter invalid data (e.g., invalid date, special characters in title)
    - expect: Field-level validation occurs
    - expect: Appropriate error message is displayed for invalid format
  4. Correct the errors and resubmit
    - expect: Form is valid
    - expect: Command is created

#### 4.3. View command details

**File:** `tests/commands/view-command-details.spec.ts`

**Steps:**
  1. Navigate to the command list and click on a command
    - expect: Command details page loads
  2. Verify all command information is displayed
    - expect: Title, description, status, priority, owner, timestamps are visible
    - expect: Related history or activities are shown
  3. Check for edit and close buttons
    - expect: Action buttons are disabled/enabled based on user role permissions
    - expect: Only authorized users see edit/delete buttons

#### 4.4. Update a command successfully

**File:** `tests/commands/update-command.spec.ts`

**Steps:**
  1. Open a command and click Edit
    - expect: Edit form is displayed with current command data
    - expect: Fields are editable
  2. Modify command details (e.g., status, priority, description)
    - expect: Fields accept input
    - expect: Changes are tracked
  3. Save the changes
    - expect: System validates the changes
    - expect: Command is updated
    - expect: Confirmation message is shown
    - expect: Updated data is reflected in the list and details view

#### 4.5. Update command with invalid data

**File:** `tests/commands/update-command-validation.spec.ts`

**Steps:**
  1. Open a command and click Edit
    - expect: Edit form is populated with current data
  2. Introduce validation violations (e.g., remove required field, enter invalid date)
    - expect: Validation is triggered on Save
  3. Attempt to save invalid data
    - expect: Error messages are displayed
    - expect: Save is prevented
    - expect: Previous data is retained

#### 4.6. Close/Complete a command with status transition

**File:** `tests/commands/close-command.spec.ts`

**Steps:**
  1. Open an active command and locate the Close button
    - expect: Close button is visible and enabled for commands in appropriate state
  2. Click the Close/Complete button
    - expect: Confirmation dialog appears
  3. Confirm the action
    - expect: Command status changes to Closed/Completed
    - expect: Completion timestamp is recorded
    - expect: Command is removed from active list or moved to archive
    - expect: Audit trail entry is created

#### 4.7. Delete a command (if applicable)

**File:** `tests/commands/delete-command.spec.ts`

**Steps:**
  1. Open a command and locate the Delete button
    - expect: Delete button is visible for appropriate user roles
    - expect: Button may be disabled for certain command states
  2. Click the Delete button
    - expect: Confirmation dialog appears with warning
    - expect: User is warned about consequences
  3. Confirm deletion
    - expect: Command is deleted from the system
    - expect: Command no longer appears in the list
    - expect: Deletion is recorded in audit trail

#### 4.8. Prevent duplicate command creation

**File:** `tests/commands/prevent-duplicate.spec.ts`

**Steps:**
  1. Create a command with specific details
    - expect: Command is created
  2. Attempt to create another command with identical details
    - expect: System checks for duplicates
    - expect: Warning or error is displayed if duplicate detected
  3. Either prevent creation or allow based on business rules
    - expect: Business rules are enforced

#### 4.9. Command ownership and assignment

**File:** `tests/commands/command-ownership.spec.ts`

**Steps:**
  1. Create a command and assign it to a specific owner/user
    - expect: Owner field is populated
    - expect: Assigned user receives notification (if implemented)
  2. Reassign the command to another user
    - expect: Owner can be changed
    - expect: Previous owner no longer has ownership
    - expect: New owner is notified
  3. Verify permission controls
    - expect: Only authorized users can change ownership

#### 4.10. Command status workflow validation

**File:** `tests/commands/status-workflow.spec.ts`

**Steps:**
  1. Create a command in the New state
    - expect: Command is in New status
  2. Transition command to In Progress
    - expect: Status changes correctly
    - expect: Only valid state transitions are allowed
  3. Attempt invalid state transition (e.g., directly from New to Closed)
    - expect: Invalid transition is prevented
    - expect: Error message indicates valid transitions

### 5. Notifications & Alerts (P2 - High)

**Seed:** `tests/seed.spec.ts`

#### 5.1. User receives notification on command assignment

**File:** `tests/notifications/assignment-notification.spec.ts`

**Steps:**
  1. Login as Admin and assign a command to a specific user
    - expect: Command is assigned
  2. Login as the assigned user
    - expect: Notification bell icon shows unread notification count
  3. Open the notifications center
    - expect: Notification about command assignment is visible
    - expect: Notification includes command title and assignment details
  4. Click on the notification
    - expect: User is directed to the assigned command

#### 5.2. User receives alerts for urgent/high priority commands

**File:** `tests/notifications/priority-alert.spec.ts`

**Steps:**
  1. Create a command with high/urgent priority
    - expect: Command is created
  2. Assign it to a user or make it visible to relevant parties
    - expect: Notifications are triggered for high-priority items
  3. Verify alert notification
    - expect: Alert appears in the notification center
    - expect: Alert styling indicates urgency
    - expect: Email or push notification may be sent (if configured)

#### 5.3. Notification preferences can be configured

**File:** `tests/notifications/preferences.spec.ts`

**Steps:**
  1. Navigate to user settings or notification preferences
    - expect: Notification preferences page is accessible
  2. Configure which notifications to receive
    - expect: User can select notification types (e.g., assignment, urgency, updates)
    - expect: User can choose delivery methods (email, push, in-app)
  3. Save preferences
    - expect: Preferences are saved
    - expect: Future notifications respect the selected preferences

#### 5.4. Notifications are delivered in real-time

**File:** `tests/notifications/realtime-delivery.spec.ts`

**Steps:**
  1. Have two users logged in: one creating a command, one receiving notification
    - expect: Both users are active in the system
  2. First user creates/updates a command relevant to the second user
    - expect: Notification is generated
  3. Verify notification appears for the second user in real-time
    - expect: Notification appears within a few seconds
    - expect: Browser does not need to be refreshed

#### 5.5. Old notifications can be cleared or archived

**File:** `tests/notifications/clear-archive.spec.ts`

**Steps:**
  1. Open the notification center with multiple notifications
    - expect: Notifications are listed
  2. Clear individual notification
    - expect: Notification is removed from the center
  3. Clear all notifications
    - expect: All notifications are cleared or archived
    - expect: Clear all button is available

#### 5.6. Notification acknowledgment

**File:** `tests/notifications/acknowledgment.spec.ts`

**Steps:**
  1. Receive a notification (e.g., action required)
    - expect: Notification is displayed
  2. Click to acknowledge or mark as read
    - expect: Notification status changes from unread to read
    - expect: Badge count is updated

### 6. Reporting & Export (P2 - High)

**Seed:** `tests/seed.spec.ts`

#### 6.1. Generate report with filters

**File:** `tests/reporting/generate-filtered-report.spec.ts`

**Steps:**
  1. Navigate to Reports section
    - expect: Reports page is accessible
    - expect: Report template options are available
  2. Select a report template
    - expect: Report configuration form is displayed
  3. Apply filters (e.g., Date Range, Status, Owner)
    - expect: Filter options are available
    - expect: Multiple filters can be selected
  4. Click Generate Report
    - expect: Report is generated with filtered data
    - expect: Report displays filtered results accurately

#### 6.2. Export report to multiple formats

**File:** `tests/reporting/export-formats.spec.ts`

**Steps:**
  1. Generate a report
    - expect: Report is displayed on screen
  2. Locate export options
    - expect: Export button is visible
    - expect: Multiple format options are available (CSV, PDF, Excel)
  3. Click export to CSV
    - expect: CSV file is downloaded
    - expect: File can be opened in spreadsheet application
    - expect: Data is correctly formatted
  4. Export to PDF
    - expect: PDF file is downloaded
    - expect: PDF is readable with proper formatting
  5. Export to Excel
    - expect: Excel file is downloaded
    - expect: Data is properly organized in sheets

#### 6.3. Report data accuracy validation

**File:** `tests/reporting/data-accuracy.spec.ts`

**Steps:**
  1. Generate a report with known dataset
    - expect: Report is generated
  2. Manually verify report calculations and counts
    - expect: Record count matches the actual data
    - expect: Calculations (totals, averages) are accurate
  3. Compare with raw data
    - expect: Report data matches source data
    - expect: No discrepancies or missing records

#### 6.4. Schedule report for automated delivery

**File:** `tests/reporting/scheduled-delivery.spec.ts`

**Steps:**
  1. Open a report and locate Schedule option
    - expect: Schedule button is available
  2. Configure report schedule (daily, weekly, monthly, etc.)
    - expect: Schedule options are available
    - expect: Recipient email can be specified
  3. Save the scheduled report
    - expect: Report is scheduled
    - expect: Confirmation message is displayed
  4. Verify scheduled report is delivered
    - expect: Report is emailed at the scheduled time
    - expect: Email contains the report or link to access it

#### 6.5. Report performance with large datasets

**File:** `tests/reporting/performance-large-data.spec.ts`

**Steps:**
  1. Generate a report with large dataset (10,000+ records)
    - expect: Report generation begins
  2. Monitor generation time
    - expect: Report completes within acceptable time (e.g., < 30 seconds)
  3. Export large report
    - expect: Export completes successfully
    - expect: File size is reasonable
    - expect: File can be opened without issues

#### 6.6. Report templates and custom reports

**File:** `tests/reporting/custom-reports.spec.ts`

**Steps:**
  1. Navigate to report builder or custom report section
    - expect: Report template options are available
  2. Create a custom report with specific columns and filters
    - expect: Report builder interface is functional
  3. Save the custom report template
    - expect: Template is saved with a name
    - expect: Template can be reused later

### 7. Audit Trail & Logging (P1 - Critical)

**Seed:** `tests/seed.spec.ts`

#### 7.1. User actions are logged in audit trail

**File:** `tests/audit/action-logging.spec.ts`

**Steps:**
  1. Login as a user
    - expect: Login event is captured
  2. Create a command
    - expect: Command creation is logged
  3. Update the command
    - expect: Update action is logged
  4. Navigate to the audit trail
    - expect: Audit trail section is accessible
  5. Verify all actions are listed
    - expect: Login event is in the trail
    - expect: Create event is in the trail
    - expect: Update event is in the trail
    - expect: Entries include user, action type, timestamp, and details

#### 7.2. Audit trail entry contains required information

**File:** `tests/audit/entry-completeness.spec.ts`

**Steps:**
  1. View an audit trail entry
    - expect: Entry contains user name
    - expect: Entry contains action type (Create, Update, Delete, etc.)
    - expect: Entry contains timestamp (date, time, timezone)
    - expect: Entry contains affected resource (command, user, etc.)
    - expect: Entry contains old and new values for updates

#### 7.3. Audit trail is tamper-proof and immutable

**File:** `tests/audit/immutability.spec.ts`

**Steps:**
  1. Attempt to modify an audit trail entry directly via database
    - expect: Entry cannot be modified
    - expect: Attempt is logged at system level
  2. Attempt to delete an audit trail entry
    - expect: Entry cannot be deleted
    - expect: Retention policy prevents deletion

#### 7.4. Audit trail search and filtering

**File:** `tests/audit/search-filter.spec.ts`

**Steps:**
  1. Navigate to the audit trail
    - expect: Audit trail is displayed
  2. Search by user name
    - expect: Filter returns actions by that user
  3. Filter by date range
    - expect: Only entries in the date range are shown
  4. Filter by action type
    - expect: Only specified action types are displayed
  5. Combine filters
    - expect: Multiple filters can be applied
    - expect: Results match all filter criteria

#### 7.5. Failed actions are logged with error details

**File:** `tests/audit/failed-action-logging.spec.ts`

**Steps:**
  1. Attempt an action that will fail (e.g., create duplicate, unauthorized access)
    - expect: Action fails with error message
  2. Check the audit trail
    - expect: Failed action is logged
    - expect: Error message or reason is recorded
    - expect: Failed action is distinguishable from successful actions

#### 7.6. Long-term audit trail retention

**File:** `tests/audit/retention-policy.spec.ts`

**Steps:**
  1. Access audit trail for historical data
    - expect: Entries from past periods are available
  2. Verify data retention complies with policy
    - expect: Expected retention period is maintained
    - expect: Older entries are archived or retained per policy

### 8. API Integrations & Connectivity (P1 - Critical)

**Seed:** `tests/seed.spec.ts`

#### 8.1. Successful API integration connection

**File:** `tests/integrations/successful-connection.spec.ts`

**Steps:**
  1. Access the Integrations configuration page
    - expect: Integration settings are accessible
  2. Configure API connection with valid credentials/endpoints
    - expect: Connection parameters can be entered
    - expect: Configuration is saved
  3. Test the connection
    - expect: Connection test succeeds
    - expect: Success message is displayed
    - expect: System logs successful connection

#### 8.2. Handle API integration failure gracefully

**File:** `tests/integrations/failure-handling.spec.ts`

**Steps:**
  1. Configure API connection with invalid/unavailable endpoint
    - expect: Configuration is accepted
  2. Test the connection
    - expect: Connection test fails with appropriate error message
  3. Attempt to use integrated feature
    - expect: Feature degrades gracefully
    - expect: User is informed of the unavailability
    - expect: No system crash or unhandled exception

#### 8.3. API retry mechanism on transient failure

**File:** `tests/integrations/retry-mechanism.spec.ts`

**Steps:**
  1. Simulate temporary API unavailability
    - expect: API is temporarily unavailable
  2. Trigger an API call from the application
    - expect: System attempts to call the API
    - expect: Receives connection error
  3. Verify retry mechanism
    - expect: System automatically retries after a delay
    - expect: After n retries, appropriate error is shown to user

#### 8.4. API timeout handling

**File:** `tests/integrations/timeout-handling.spec.ts`

**Steps:**
  1. Configure API with a slow endpoint
    - expect: Endpoint responds very slowly or times out
  2. Make an API call from the application
    - expect: Request is sent
  3. Verify timeout is handled
    - expect: Request times out after configured duration
    - expect: User is shown timeout error message
    - expect: Application does not hang

#### 8.5. Prevent sensitive data exposure in API calls

**File:** `tests/integrations/data-security.spec.ts`

**Steps:**
  1. Monitor API requests to the integrated system
    - expect: API authentication tokens are sent via secure headers
  2. Verify sensitive data in payload
    - expect: Passwords and tokens are not logged in plain text
    - expect: Data transmission uses HTTPS/encryption

#### 8.6. API response validation and sanitization

**File:** `tests/integrations/response-validation.spec.ts`

**Steps:**
  1. Receive response from external API
    - expect: Response is returned
  2. Verify response validation
    - expect: Response schema is validated
    - expect: Invalid response formats are rejected
  3. Check data sanitization
    - expect: Response data is sanitized before display
    - expect: No injection attacks are possible

### 9. Security & Input Validation (Cross-Functional)

**Seed:** `tests/seed.spec.ts`

#### 9.1. SQL Injection prevention

**File:** `tests/security/sql-injection.spec.ts`

**Steps:**
  1. Attempt SQL injection in input fields (e.g., ' OR '1'='1)
    - expect: Injection payload is entered
  2. Submit the form
    - expect: Input is safely handled
    - expect: No SQL error or database results are leaked
    - expect: Safe error message is displayed

#### 9.2. Cross-Site Scripting (XSS) prevention

**File:** `tests/security/xss-prevention.spec.ts`

**Steps:**
  1. Attempt XSS in form fields (e.g., <script>alert('xss')</script>)
    - expect: Script tag is entered
  2. Submit the form and save
    - expect: Script is not executed
    - expect: Data is safely stored
    - expect: Script tags are escaped or removed on display

#### 9.3. CSRF protection

**File:** `tests/security/csrf-protection.spec.ts`

**Steps:**
  1. Inspect form for CSRF token
    - expect: CSRF token is present in forms
  2. Attempt to submit form without CSRF token
    - expect: Form submission is rejected
    - expect: Error message indicates token mismatch

#### 9.4. Input length validation

**File:** `tests/security/input-length-validation.spec.ts`

**Steps:**
  1. Attempt to enter text exceeding maximum length (e.g., 10,000 characters in a 100-char field)
    - expect: Input field limits entry or shows validation error
  2. Backend validation check
    - expect: If long input is somehow submitted, backend rejects it

#### 9.5. Special character handling

**File:** `tests/security/special-characters.spec.ts`

**Steps:**
  1. Enter special characters in various fields (e.g., <, >, &, ', ", \, /)
    - expect: Fields accept input
  2. Submit and save
    - expect: Special characters are properly escaped or handled
    - expect: No errors or unexpected behavior

#### 9.6. File upload security

**File:** `tests/security/file-upload.spec.ts`

**Steps:**
  1. Locate file upload functionality
    - expect: File upload is available
  2. Attempt to upload executable file (e.g., .exe, .bat)
    - expect: Upload is rejected
    - expect: Error message indicates file type not allowed
  3. Upload valid file (e.g., .pdf, .docx)
    - expect: File is uploaded successfully
  4. Attempt to upload oversized file (e.g., 1GB)
    - expect: Upload is rejected
    - expect: File size limit error is shown

### 10. Performance & Reliability (P2 - High)

**Seed:** `tests/seed.spec.ts`

#### 10.1. Page load time is within acceptable limits

**File:** `tests/performance/page-load-time.spec.ts`

**Steps:**
  1. Navigate to main application pages (Dashboard, Commands, Reports)
    - expect: Pages begin loading
  2. Measure page load time
    - expect: Dashboard loads in < 2 seconds
    - expect: Command list loads in < 2 seconds
    - expect: Reports page loads in < 3 seconds

#### 10.2. API response time is acceptable

**File:** `tests/performance/api-response-time.spec.ts`

**Steps:**
  1. Monitor API calls during normal operations
    - expect: API calls are made
  2. Measure response times
    - expect: GET requests respond in < 500ms
    - expect: POST requests respond in < 1000ms
    - expect: Complex queries respond in < 3000ms

#### 10.3. Application handles concurrent users

**File:** `tests/performance/concurrent-users.spec.ts`

**Steps:**
  1. Simulate multiple concurrent users accessing the system
    - expect: Multiple users access simultaneously
  2. Monitor system performance
    - expect: System remains responsive
    - expect: No significant degradation in response times
    - expect: No errors due to concurrency

#### 10.4. Application recovers from temporary errors

**File:** `tests/performance/error-recovery.spec.ts`

**Steps:**
  1. Simulate temporary backend error (database connection loss)
    - expect: Backend is temporarily unavailable
  2. Application behavior
    - expect: Application shows error message
    - expect: User can retry or navigate away
  3. Restore backend service
    - expect: Application automatically recovers
    - expect: Next user action succeeds

### 11. Negative Testing & Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 11.1. Navigation with invalid URL

**File:** `tests/negative/invalid-url.spec.ts`

**Steps:**
  1. Attempt to navigate to non-existent URL (e.g., /invalid/page)
    - expect: Navigation fails
  2. Verify response
    - expect: 404 error page is displayed
    - expect: User is offered navigation options
    - expect: Application does not crash

#### 11.2. Form submission with network failure

**File:** `tests/negative/network-failure.spec.ts`

**Steps:**
  1. Fill out a form
    - expect: Form is populated with data
  2. Simulate network disconnection
    - expect: Network becomes unavailable
  3. Attempt to submit form
    - expect: Submission fails with network error
    - expect: Form data is preferably preserved
    - expect: User is informed of the failure

#### 11.3. Accessing resource after deletion

**File:** `tests/negative/access-deleted-resource.spec.ts`

**Steps:**
  1. Create a command
    - expect: Command is created
  2. Delete the command
    - expect: Command is deleted
  3. Attempt to access the deleted command via URL
    - expect: Access is denied
    - expect: 404 or permission error is shown

#### 11.4. Submitting expired forms

**File:** `tests/negative/expired-form.spec.ts`

**Steps:**
  1. Open a form with CSRF token
    - expect: Form is displayed with token
  2. Wait for token to expire or manually invalidate it
    - expect: Token becomes invalid
  3. Attempt to submit form
    - expect: Form submission is rejected
    - expect: Error message indicates expired token or session

#### 11.5. Handling zero or null values in calculations

**File:** `tests/negative/null-zero-values.spec.ts`

**Steps:**
  1. Create data with zero or null values
    - expect: Data is created
  2. Perform calculations or reports on this data
    - expect: Calculations handle zero/null gracefully
    - expect: No division by zero errors
    - expect: Reports display correctly

#### 11.6. Back button behavior after redirect

**File:** `tests/negative/back-button-redirect.spec.ts`

**Steps:**
  1. Navigate through pages
    - expect: Navigation history is maintained
  2. Click back button
    - expect: Appropriate previous page is loaded
    - expect: Page state is not corrupted

### 12. Compatibility & Browser Testing (P2 - High)

**Seed:** `tests/seed.spec.ts`

#### 12.1. Application works on Chrome browser

**File:** `tests/compatibility/chrome.spec.ts`

**Steps:**
  1. Access application using Chrome (latest version)
    - expect: Application loads
  2. Test all major functionality
    - expect: All features work correctly
    - expect: No console errors
    - expect: Layout is correct

#### 12.2. Application works on Firefox browser

**File:** `tests/compatibility/firefox.spec.ts`

**Steps:**
  1. Access application using Firefox (latest version)
    - expect: Application loads
  2. Test all major functionality
    - expect: All features work correctly
    - expect: No console errors

#### 12.3. Application works on Safari browser

**File:** `tests/compatibility/safari.spec.ts`

**Steps:**
  1. Access application using Safari (latest version)
    - expect: Application loads
  2. Test all major functionality
    - expect: All features work correctly

#### 12.4. Application is responsive on tablet

**File:** `tests/compatibility/tablet-responsive.spec.ts`

**Steps:**
  1. View application on tablet viewport (1024x768)
    - expect: Layout adapts appropriately
  2. Test touch interactions
    - expect: Buttons and inputs are accessible
    - expect: No desktop-only features are missing

### 13. Data Integrity & Consistency

**Seed:** `tests/seed.spec.ts`

#### 13.1. Data consistency after concurrent edits

**File:** `tests/data/concurrent-edit-consistency.spec.ts`

**Steps:**
  1. Have two users open the same command for editing
    - expect: Both users can open the same record
  2. First user modifies field A and saves
    - expect: Changes are saved
  3. Second user modifies field B and saves
    - expect: Second save succeeds or shows conflict warning
  4. Verify data state
    - expect: Data is consistent
    - expect: Either last-write-wins or conflict resolution was applied
    - expect: No data is lost or corrupted

#### 13.2. Referential integrity in related data

**File:** `tests/data/referential-integrity.spec.ts`

**Steps:**
  1. Create a command assigned to a user
    - expect: Command is created and linked to user
  2. Attempt to delete the user
    - expect: System prevents deletion if referenced
    - expect: Or orphaned records are handled appropriately

#### 13.3. Data validation at entry point

**File:** `tests/data/entry-validation.spec.ts`

**Steps:**
  1. Attempt to save record with invalid data
    - expect: Validation occurs at entry point
  2. Verify validation errors
    - expect: Clear error messages are shown
    - expect: Invalid data is not saved

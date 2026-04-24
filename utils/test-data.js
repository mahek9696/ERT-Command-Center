export const APP_DATA = {
  baseUrl: "https://ertcommandcenter.lovable.app/",
  media: {
    fakeVideoFile: process.env.PLAYWRIGHT_FAKE_VIDEO_FILE || "",
  },
  employees: [
    {
      name: "Emily Davis",
      role: "employee",
      department: "Finance",
    },
    {
      name: "Guest: Alex Turner",
      role: "visitor",
      department: "External",
    },
  ],
  dashboardSections: [
    "Occupancy Overview",
    "Zone Occupancy",
    "LIVE CAMERA MONITORING",
    "People Inside",
    "Simulation Controls",
    "Alerts",
    "Activity Log",
  ],
  zones: [
    "Zone A - Main Office",
    "Zone B - Conference Area",
    "Zone C - IT Department",
    "Zone D - Executive Floor",
  ],
  configurationTabs: [
    "camerasTab",
    "floorPlanTab",
    "exitsTab",
    "blindSpotsTab",
    "employeesTab",
    "ertTeamTab",
    "alertsTab",
  ],
  simulation: {
    minFireButtons: 4,
  },
};

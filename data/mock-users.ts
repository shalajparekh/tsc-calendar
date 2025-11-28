import { User } from "@/types";

// Mock users data - organized by region and role
// TODO: Replace with API call to fetch users from backend
export const mockUsers: User[] = [
  // ========== APAC Region ==========
  // Senior Director
  {
    id: "user-apac-sd-1",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@company.com",
    role: "SeniorDirector",
    region: "APAC",
    squadId: "squad-apac-1",
    timezone: "Asia/Kolkata",
    avatarInitials: "RK",
  },
  // Director
  {
    id: "user-apac-d-1",
    name: "Priya Sharma",
    email: "priya.sharma@company.com",
    role: "Director",
    region: "APAC",
    squadId: "squad-apac-1",
    timezone: "Asia/Kolkata",
    avatarInitials: "PS",
  },
  // Senior Manager
  {
    id: "user-apac-sm-1",
    name: "Amit Patel",
    email: "amit.patel@company.com",
    role: "SeniorManager",
    region: "APAC",
    squadId: "squad-apac-1",
    timezone: "Asia/Kolkata",
    avatarInitials: "AP",
  },
  // TSMs (Technical Support Managers)
  {
    id: "user-apac-tsm-1",
    name: "Shalaj Pandey",
    email: "shalaj.pandey@company.com",
    role: "TSM",
    region: "APAC",
    squadId: "squad-apac-1",
    timezone: "Asia/Kolkata",
    avatarInitials: "SP",
  },
  {
    id: "user-apac-tsm-2",
    name: "Neha Gupta",
    email: "neha.gupta@company.com",
    role: "TSM",
    region: "APAC",
    squadId: "squad-apac-2",
    timezone: "Asia/Singapore",
    avatarInitials: "NG",
  },
  // TSEs (Technical Support Engineers)
  {
    id: "user-apac-tse-1",
    name: "Vikram Singh",
    email: "vikram.singh@company.com",
    role: "TSE",
    region: "APAC",
    squadId: "squad-apac-1",
    timezone: "Asia/Kolkata",
    avatarInitials: "VS",
  },
  {
    id: "user-apac-tse-2",
    name: "Ananya Reddy",
    email: "ananya.reddy@company.com",
    role: "TSE",
    region: "APAC",
    squadId: "squad-apac-1",
    timezone: "Asia/Kolkata",
    avatarInitials: "AR",
  },
  {
    id: "user-apac-tse-3",
    name: "Chen Wei",
    email: "chen.wei@company.com",
    role: "TSE",
    region: "APAC",
    squadId: "squad-apac-2",
    timezone: "Asia/Singapore",
    avatarInitials: "CW",
  },
  {
    id: "user-apac-tse-4",
    name: "Takeshi Yamamoto",
    email: "takeshi.yamamoto@company.com",
    role: "TSE",
    region: "APAC",
    squadId: "squad-apac-2",
    timezone: "Asia/Tokyo",
    avatarInitials: "TY",
  },

  // ========== EMEA Region ==========
  // Senior Director
  {
    id: "user-emea-sd-1",
    name: "Hans Mueller",
    email: "hans.mueller@company.com",
    role: "SeniorDirector",
    region: "EMEA",
    squadId: "squad-emea-1",
    timezone: "Europe/Berlin",
    avatarInitials: "HM",
  },
  // Director
  {
    id: "user-emea-d-1",
    name: "Sophie Martin",
    email: "sophie.martin@company.com",
    role: "Director",
    region: "EMEA",
    squadId: "squad-emea-1",
    timezone: "Europe/Paris",
    avatarInitials: "SM",
  },
  // Senior Manager
  {
    id: "user-emea-sm-1",
    name: "James Wilson",
    email: "james.wilson@company.com",
    role: "SeniorManager",
    region: "EMEA",
    squadId: "squad-emea-1",
    timezone: "Europe/London",
    avatarInitials: "JW",
  },
  // TSMs
  {
    id: "user-emea-tsm-1",
    name: "Emma Thompson",
    email: "emma.thompson@company.com",
    role: "TSM",
    region: "EMEA",
    squadId: "squad-emea-1",
    timezone: "Europe/London",
    avatarInitials: "ET",
  },
  {
    id: "user-emea-tsm-2",
    name: "Marco Rossi",
    email: "marco.rossi@company.com",
    role: "TSM",
    region: "EMEA",
    squadId: "squad-emea-2",
    timezone: "Europe/Rome",
    avatarInitials: "MR",
  },
  // TSEs
  {
    id: "user-emea-tse-1",
    name: "Oliver Brown",
    email: "oliver.brown@company.com",
    role: "TSE",
    region: "EMEA",
    squadId: "squad-emea-1",
    timezone: "Europe/London",
    avatarInitials: "OB",
  },
  {
    id: "user-emea-tse-2",
    name: "Anna Schmidt",
    email: "anna.schmidt@company.com",
    role: "TSE",
    region: "EMEA",
    squadId: "squad-emea-1",
    timezone: "Europe/Berlin",
    avatarInitials: "AS",
  },
  {
    id: "user-emea-tse-3",
    name: "Pierre Dubois",
    email: "pierre.dubois@company.com",
    role: "TSE",
    region: "EMEA",
    squadId: "squad-emea-2",
    timezone: "Europe/Paris",
    avatarInitials: "PD",
  },

  // ========== AMER Region ==========
  // Senior Director
  {
    id: "user-amer-sd-1",
    name: "Michael Johnson",
    email: "michael.johnson@company.com",
    role: "SeniorDirector",
    region: "AMER",
    squadId: "squad-amer-1",
    timezone: "America/New_York",
    avatarInitials: "MJ",
  },
  // Director
  {
    id: "user-amer-d-1",
    name: "Sarah Davis",
    email: "sarah.davis@company.com",
    role: "Director",
    region: "AMER",
    squadId: "squad-amer-1",
    timezone: "America/New_York",
    avatarInitials: "SD",
  },
  // Senior Manager
  {
    id: "user-amer-sm-1",
    name: "David Miller",
    email: "david.miller@company.com",
    role: "SeniorManager",
    region: "AMER",
    squadId: "squad-amer-1",
    timezone: "America/Chicago",
    avatarInitials: "DM",
  },
  // TSMs
  {
    id: "user-amer-tsm-1",
    name: "Jennifer Garcia",
    email: "jennifer.garcia@company.com",
    role: "TSM",
    region: "AMER",
    squadId: "squad-amer-1",
    timezone: "America/New_York",
    avatarInitials: "JG",
  },
  {
    id: "user-amer-tsm-2",
    name: "Carlos Rodriguez",
    email: "carlos.rodriguez@company.com",
    role: "TSM",
    region: "AMER",
    squadId: "squad-amer-2",
    timezone: "America/Los_Angeles",
    avatarInitials: "CR",
  },
  // TSEs
  {
    id: "user-amer-tse-1",
    name: "Emily Wilson",
    email: "emily.wilson@company.com",
    role: "TSE",
    region: "AMER",
    squadId: "squad-amer-1",
    timezone: "America/New_York",
    avatarInitials: "EW",
  },
  {
    id: "user-amer-tse-2",
    name: "Robert Taylor",
    email: "robert.taylor@company.com",
    role: "TSE",
    region: "AMER",
    squadId: "squad-amer-1",
    timezone: "America/Chicago",
    avatarInitials: "RT",
  },
  {
    id: "user-amer-tse-3",
    name: "Jessica Martinez",
    email: "jessica.martinez@company.com",
    role: "TSE",
    region: "AMER",
    squadId: "squad-amer-2",
    timezone: "America/Los_Angeles",
    avatarInitials: "JM",
  },
];

// Helper functions for user data
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find((user) => user.id === id);
};

export const getUsersByRegion = (region: string): User[] => {
  return mockUsers.filter((user) => user.region === region);
};

export const getUsersBySquad = (squadId: string): User[] => {
  return mockUsers.filter((user) => user.squadId === squadId);
};

export const getUsersByRole = (role: string): User[] => {
  return mockUsers.filter((user) => user.role === role);
};

export const getTSMs = (): User[] => {
  return mockUsers.filter((user) => user.role === "TSM");
};

export const getTSEs = (): User[] => {
  return mockUsers.filter((user) => user.role === "TSE");
};

// ============================================
// HOW TO ADD MORE USERS:
// ============================================
// Copy this template and add to mockUsers array above:
//
// {
//   id: "user-{region}-{role}-{number}",  // e.g., "user-apac-tse-5"
//   name: "Full Name",
//   email: "email@company.com",
//   role: "TSE" | "TSM",
//   region: "APAC" | "EMEA" | "AMER",
//   squadId: "squad-{region}-{1|2|3}",    // e.g., "squad-apac-1"
//   timezone: "Continent/City",            // e.g., "Asia/Kolkata"
//   avatarInitials: "XX",                  // 2 letters
// },
// ============================================


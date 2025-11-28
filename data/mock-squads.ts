import { Squad } from "@/types";

// Mock squads data - organized by region
// TODO: Replace with API call to fetch squads from backend
export const mockSquads: Squad[] = [
  // ========== APAC Squads ==========
  {
    id: "squad-apac-1",
    name: "Support L2",
    region: "APAC",
    tsmId: "user-apac-tsm-1",
    seniorManagerId: "user-apac-sm-1",
    directorId: "user-apac-d-1",
    seniorDirectorId: "user-apac-sd-1",
  },
  {
    id: "squad-apac-2",
    name: "Engineering",
    region: "APAC",
    tsmId: "user-apac-tsm-2",
    seniorManagerId: "user-apac-sm-1",
    directorId: "user-apac-d-1",
    seniorDirectorId: "user-apac-sd-1",
  },
  {
    id: "squad-apac-3",
    name: "Platform",
    region: "APAC",
    tsmId: "user-apac-tsm-1",
    seniorManagerId: "user-apac-sm-1",
    directorId: "user-apac-d-1",
    seniorDirectorId: "user-apac-sd-1",
  },

  // ========== EMEA Squads ==========
  {
    id: "squad-emea-1",
    name: "Support L2",
    region: "EMEA",
    tsmId: "user-emea-tsm-1",
    seniorManagerId: "user-emea-sm-1",
    directorId: "user-emea-d-1",
    seniorDirectorId: "user-emea-sd-1",
  },
  {
    id: "squad-emea-2",
    name: "Engineering",
    region: "EMEA",
    tsmId: "user-emea-tsm-2",
    seniorManagerId: "user-emea-sm-1",
    directorId: "user-emea-d-1",
    seniorDirectorId: "user-emea-sd-1",
  },
  {
    id: "squad-emea-3",
    name: "Infrastructure",
    region: "EMEA",
    tsmId: "user-emea-tsm-1",
    seniorManagerId: "user-emea-sm-1",
    directorId: "user-emea-d-1",
    seniorDirectorId: "user-emea-sd-1",
  },

  // ========== AMER Squads ==========
  {
    id: "squad-amer-1",
    name: "Support L2",
    region: "AMER",
    tsmId: "user-amer-tsm-1",
    seniorManagerId: "user-amer-sm-1",
    directorId: "user-amer-d-1",
    seniorDirectorId: "user-amer-sd-1",
  },
  {
    id: "squad-amer-2",
    name: "Engineering",
    region: "AMER",
    tsmId: "user-amer-tsm-2",
    seniorManagerId: "user-amer-sm-1",
    directorId: "user-amer-d-1",
    seniorDirectorId: "user-amer-sd-1",
  },
  {
    id: "squad-amer-3",
    name: "New Hires",
    region: "AMER",
    tsmId: "user-amer-tsm-2",
    seniorManagerId: "user-amer-sm-1",
    directorId: "user-amer-d-1",
    seniorDirectorId: "user-amer-sd-1",
  },
];

// Helper functions for squad data
export const getSquadById = (id: string): Squad | undefined => {
  return mockSquads.find((squad) => squad.id === id);
};

export const getSquadsByRegion = (region: string): Squad[] => {
  return mockSquads.filter((squad) => squad.region === region);
};

export const getSquadName = (squadId: string): string => {
  const squad = getSquadById(squadId);
  return squad ? `${squad.region} - ${squad.name}` : "Unknown Squad";
};


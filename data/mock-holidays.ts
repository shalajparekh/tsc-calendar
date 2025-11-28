import { Holiday } from "@/types";

// Mock holidays data - organized by region
// TODO: Replace with API call to fetch holidays from backend
export const mockHolidays: Holiday[] = [
  // ========== APAC Holidays ==========
  {
    id: "holiday-apac-1",
    name: "Republic Day",
    date: "2025-01-26",
    region: "APAC",
  },
  {
    id: "holiday-apac-2",
    name: "Holi",
    date: "2025-03-14",
    region: "APAC",
  },
  {
    id: "holiday-apac-3",
    name: "Diwali",
    date: "2025-10-20",
    region: "APAC",
    isOptional: false,
  },
  {
    id: "holiday-apac-4",
    name: "Christmas",
    date: "2025-12-25",
    region: "APAC",
  },
  {
    id: "holiday-apac-5",
    name: "Chinese New Year",
    date: "2025-01-29",
    region: "APAC",
  },

  // ========== EMEA Holidays ==========
  {
    id: "holiday-emea-1",
    name: "New Year's Day",
    date: "2025-01-01",
    region: "EMEA",
  },
  {
    id: "holiday-emea-2",
    name: "Good Friday",
    date: "2025-04-18",
    region: "EMEA",
  },
  {
    id: "holiday-emea-3",
    name: "Easter Monday",
    date: "2025-04-21",
    region: "EMEA",
  },
  {
    id: "holiday-emea-4",
    name: "May Day",
    date: "2025-05-01",
    region: "EMEA",
  },
  {
    id: "holiday-emea-5",
    name: "Christmas Day",
    date: "2025-12-25",
    region: "EMEA",
  },
  {
    id: "holiday-emea-6",
    name: "Boxing Day",
    date: "2025-12-26",
    region: "EMEA",
  },

  // ========== AMER Holidays ==========
  {
    id: "holiday-amer-1",
    name: "New Year's Day",
    date: "2025-01-01",
    region: "AMER",
  },
  {
    id: "holiday-amer-2",
    name: "Martin Luther King Jr. Day",
    date: "2025-01-20",
    region: "AMER",
  },
  {
    id: "holiday-amer-3",
    name: "Presidents' Day",
    date: "2025-02-17",
    region: "AMER",
  },
  {
    id: "holiday-amer-4",
    name: "Memorial Day",
    date: "2025-05-26",
    region: "AMER",
  },
  {
    id: "holiday-amer-5",
    name: "Independence Day",
    date: "2025-07-04",
    region: "AMER",
  },
  {
    id: "holiday-amer-6",
    name: "Labor Day",
    date: "2025-09-01",
    region: "AMER",
  },
  {
    id: "holiday-amer-7",
    name: "Thanksgiving",
    date: "2025-11-27",
    region: "AMER",
  },
  {
    id: "holiday-amer-8",
    name: "Christmas Day",
    date: "2025-12-25",
    region: "AMER",
  },
];

// Helper functions for holidays data
export const getHolidayById = (id: string): Holiday | undefined => {
  return mockHolidays.find((holiday) => holiday.id === id);
};

export const getHolidaysByRegion = (region: string): Holiday[] => {
  return mockHolidays.filter((holiday) => holiday.region === region);
};

export const getUpcomingHolidays = (count: number = 5): Holiday[] => {
  const today = new Date().toISOString().split("T")[0];
  return mockHolidays
    .filter((holiday) => holiday.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, count);
};

export const getTodayHolidays = (): Holiday[] => {
  const today = new Date().toISOString().split("T")[0];
  return mockHolidays.filter((holiday) => holiday.date === today);
};


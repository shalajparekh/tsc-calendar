import { UserShift, ShiftTiming, LeaveRecord } from "@/types";

// Shift timing definitions for each region
export const shiftTimings: Record<string, ShiftTiming[]> = {
  APAC: [
    { type: "Early", startTime: "06:00", endTime: "14:00", label: "Early (6 AM - 2 PM)" },
    { type: "Mid", startTime: "10:00", endTime: "18:00", label: "Mid (10 AM - 6 PM)" },
    { type: "Late", startTime: "14:00", endTime: "22:00", label: "Late (2 PM - 10 PM)" },
  ],
  EMEA: [
    { type: "Early", startTime: "07:00", endTime: "15:00", label: "Early (7 AM - 3 PM)" },
    { type: "Mid", startTime: "10:00", endTime: "18:00", label: "Mid (10 AM - 6 PM)" },
    { type: "Late", startTime: "14:00", endTime: "22:00", label: "Late (2 PM - 10 PM)" },
  ],
  AMER: [
    { type: "Early", startTime: "06:00", endTime: "14:00", label: "Early (6 AM - 2 PM)" },
    { type: "Mid", startTime: "10:00", endTime: "18:00", label: "Mid (10 AM - 6 PM)" },
    { type: "Late", startTime: "14:00", endTime: "22:00", label: "Late (2 PM - 10 PM)" },
  ],
};

// Helper to generate dates for the current week
const getWeekDates = (): string[] => {
  const dates: string[] = [];
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d.toISOString().split("T")[0]);
  }
  return dates;
};

const weekDates = getWeekDates();

// Mock user shifts - assign shifts to TSEs and TSMs for the current week
export const mockUserShifts: UserShift[] = [
  // APAC Shifts
  { id: "shift-1", userId: "user-apac-tsm-1", date: weekDates[0], shift: "Mid", region: "APAC" },
  { id: "shift-2", userId: "user-apac-tsm-1", date: weekDates[1], shift: "Mid", region: "APAC" },
  { id: "shift-3", userId: "user-apac-tsm-1", date: weekDates[2], shift: "Mid", region: "APAC" },
  { id: "shift-4", userId: "user-apac-tsm-1", date: weekDates[3], shift: "Mid", region: "APAC" },
  { id: "shift-5", userId: "user-apac-tsm-1", date: weekDates[4], shift: "Mid", region: "APAC" },
  
  { id: "shift-6", userId: "user-apac-tsm-2", date: weekDates[0], shift: "Late", region: "APAC" },
  { id: "shift-7", userId: "user-apac-tsm-2", date: weekDates[1], shift: "Late", region: "APAC" },
  { id: "shift-8", userId: "user-apac-tsm-2", date: weekDates[2], shift: "Late", region: "APAC" },
  { id: "shift-9", userId: "user-apac-tsm-2", date: weekDates[3], shift: "Late", region: "APAC" },
  { id: "shift-10", userId: "user-apac-tsm-2", date: weekDates[4], shift: "Late", region: "APAC" },
  
  { id: "shift-11", userId: "user-apac-tse-1", date: weekDates[0], shift: "Early", region: "APAC" },
  { id: "shift-12", userId: "user-apac-tse-1", date: weekDates[1], shift: "Early", region: "APAC" },
  { id: "shift-13", userId: "user-apac-tse-1", date: weekDates[2], shift: "Early", region: "APAC" },
  
  { id: "shift-14", userId: "user-apac-tse-2", date: weekDates[0], shift: "Mid", region: "APAC" },
  { id: "shift-15", userId: "user-apac-tse-2", date: weekDates[1], shift: "Mid", region: "APAC" },
  { id: "shift-16", userId: "user-apac-tse-2", date: weekDates[2], shift: "Mid", region: "APAC" },
  { id: "shift-17", userId: "user-apac-tse-2", date: weekDates[3], shift: "Mid", region: "APAC" },
  { id: "shift-18", userId: "user-apac-tse-2", date: weekDates[4], shift: "Mid", region: "APAC" },
  
  { id: "shift-19", userId: "user-apac-tse-3", date: weekDates[0], shift: "Late", region: "APAC" },
  { id: "shift-20", userId: "user-apac-tse-3", date: weekDates[1], shift: "Late", region: "APAC" },
  { id: "shift-21", userId: "user-apac-tse-3", date: weekDates[2], shift: "Late", region: "APAC" },
  { id: "shift-22", userId: "user-apac-tse-3", date: weekDates[3], shift: "Late", region: "APAC" },
  { id: "shift-23", userId: "user-apac-tse-3", date: weekDates[4], shift: "Late", region: "APAC" },
  
  { id: "shift-24", userId: "user-apac-tse-4", date: weekDates[0], shift: "Early", region: "APAC" },
  { id: "shift-25", userId: "user-apac-tse-4", date: weekDates[1], shift: "Early", region: "APAC" },
  { id: "shift-26", userId: "user-apac-tse-4", date: weekDates[2], shift: "Early", region: "APAC" },
  { id: "shift-27", userId: "user-apac-tse-4", date: weekDates[3], shift: "Early", region: "APAC" },
  { id: "shift-28", userId: "user-apac-tse-4", date: weekDates[4], shift: "Early", region: "APAC" },

  // EMEA Shifts
  { id: "shift-30", userId: "user-emea-tsm-1", date: weekDates[0], shift: "Mid", region: "EMEA" },
  { id: "shift-31", userId: "user-emea-tsm-1", date: weekDates[1], shift: "Mid", region: "EMEA" },
  { id: "shift-32", userId: "user-emea-tsm-1", date: weekDates[2], shift: "Mid", region: "EMEA" },
  { id: "shift-33", userId: "user-emea-tsm-1", date: weekDates[3], shift: "Mid", region: "EMEA" },
  { id: "shift-34", userId: "user-emea-tsm-1", date: weekDates[4], shift: "Mid", region: "EMEA" },
  
  { id: "shift-35", userId: "user-emea-tsm-2", date: weekDates[0], shift: "Late", region: "EMEA" },
  { id: "shift-36", userId: "user-emea-tsm-2", date: weekDates[1], shift: "Late", region: "EMEA" },
  { id: "shift-37", userId: "user-emea-tsm-2", date: weekDates[2], shift: "Late", region: "EMEA" },
  { id: "shift-38", userId: "user-emea-tsm-2", date: weekDates[3], shift: "Late", region: "EMEA" },
  { id: "shift-39", userId: "user-emea-tsm-2", date: weekDates[4], shift: "Late", region: "EMEA" },
  
  { id: "shift-40", userId: "user-emea-tse-1", date: weekDates[0], shift: "Early", region: "EMEA" },
  { id: "shift-41", userId: "user-emea-tse-1", date: weekDates[1], shift: "Early", region: "EMEA" },
  { id: "shift-42", userId: "user-emea-tse-1", date: weekDates[3], shift: "Early", region: "EMEA" },
  { id: "shift-43", userId: "user-emea-tse-1", date: weekDates[4], shift: "Early", region: "EMEA" },
  
  { id: "shift-44", userId: "user-emea-tse-2", date: weekDates[0], shift: "Mid", region: "EMEA" },
  { id: "shift-45", userId: "user-emea-tse-2", date: weekDates[1], shift: "Mid", region: "EMEA" },
  { id: "shift-46", userId: "user-emea-tse-2", date: weekDates[2], shift: "Mid", region: "EMEA" },
  { id: "shift-47", userId: "user-emea-tse-2", date: weekDates[3], shift: "Mid", region: "EMEA" },
  { id: "shift-48", userId: "user-emea-tse-2", date: weekDates[4], shift: "Mid", region: "EMEA" },
  
  { id: "shift-49", userId: "user-emea-tse-3", date: weekDates[0], shift: "Late", region: "EMEA" },
  { id: "shift-50", userId: "user-emea-tse-3", date: weekDates[1], shift: "Late", region: "EMEA" },
  { id: "shift-51", userId: "user-emea-tse-3", date: weekDates[2], shift: "Late", region: "EMEA" },
  { id: "shift-52", userId: "user-emea-tse-3", date: weekDates[3], shift: "Late", region: "EMEA" },
  { id: "shift-53", userId: "user-emea-tse-3", date: weekDates[4], shift: "Late", region: "EMEA" },

  // AMER Shifts
  { id: "shift-60", userId: "user-amer-tsm-1", date: weekDates[0], shift: "Mid", region: "AMER" },
  { id: "shift-61", userId: "user-amer-tsm-1", date: weekDates[1], shift: "Mid", region: "AMER" },
  { id: "shift-62", userId: "user-amer-tsm-1", date: weekDates[2], shift: "Mid", region: "AMER" },
  { id: "shift-63", userId: "user-amer-tsm-1", date: weekDates[3], shift: "Mid", region: "AMER" },
  { id: "shift-64", userId: "user-amer-tsm-1", date: weekDates[4], shift: "Mid", region: "AMER" },
  
  { id: "shift-65", userId: "user-amer-tsm-2", date: weekDates[0], shift: "Late", region: "AMER" },
  { id: "shift-66", userId: "user-amer-tsm-2", date: weekDates[1], shift: "Late", region: "AMER" },
  { id: "shift-67", userId: "user-amer-tsm-2", date: weekDates[2], shift: "Late", region: "AMER" },
  { id: "shift-68", userId: "user-amer-tsm-2", date: weekDates[3], shift: "Late", region: "AMER" },
  
  { id: "shift-70", userId: "user-amer-tse-1", date: weekDates[0], shift: "Early", region: "AMER" },
  { id: "shift-71", userId: "user-amer-tse-1", date: weekDates[1], shift: "Early", region: "AMER" },
  { id: "shift-72", userId: "user-amer-tse-1", date: weekDates[2], shift: "Early", region: "AMER" },
  { id: "shift-73", userId: "user-amer-tse-1", date: weekDates[3], shift: "Early", region: "AMER" },
  
  { id: "shift-74", userId: "user-amer-tse-2", date: weekDates[0], shift: "Mid", region: "AMER" },
  { id: "shift-75", userId: "user-amer-tse-2", date: weekDates[1], shift: "Mid", region: "AMER" },
  { id: "shift-76", userId: "user-amer-tse-2", date: weekDates[2], shift: "Mid", region: "AMER" },
  { id: "shift-77", userId: "user-amer-tse-2", date: weekDates[3], shift: "Mid", region: "AMER" },
  { id: "shift-78", userId: "user-amer-tse-2", date: weekDates[4], shift: "Mid", region: "AMER" },
  
  { id: "shift-79", userId: "user-amer-tse-3", date: weekDates[0], shift: "Late", region: "AMER" },
  { id: "shift-80", userId: "user-amer-tse-3", date: weekDates[1], shift: "Late", region: "AMER" },
  { id: "shift-81", userId: "user-amer-tse-3", date: weekDates[2], shift: "Late", region: "AMER" },
  { id: "shift-82", userId: "user-amer-tse-3", date: weekDates[3], shift: "Late", region: "AMER" },
  { id: "shift-83", userId: "user-amer-tse-3", date: weekDates[4], shift: "Late", region: "AMER" },
];

// Mock leave records
export const mockLeaveRecords: LeaveRecord[] = [
  // APAC leaves
  {
    id: "leave-1",
    userId: "user-apac-tse-1",
    startDate: weekDates[3],
    endDate: weekDates[4],
    type: "Annual",
    status: "Approved",
    reason: "Family vacation",
    approvedBy: "user-apac-tsm-1",
  },
  {
    id: "leave-2",
    userId: "user-apac-tse-3",
    startDate: weekDates[2],
    endDate: weekDates[2],
    type: "Sick",
    status: "Approved",
    reason: "Not feeling well",
    approvedBy: "user-apac-tsm-2",
  },
  
  // EMEA leaves
  {
    id: "leave-3",
    userId: "user-emea-tse-1",
    startDate: weekDates[2],
    endDate: weekDates[2],
    type: "PTO",
    status: "Approved",
    reason: "Personal appointment",
    approvedBy: "user-emea-tsm-1",
  },
  {
    id: "leave-4",
    userId: "user-emea-tsm-2",
    startDate: weekDates[4],
    endDate: weekDates[4],
    type: "Annual",
    status: "Approved",
    reason: "Day off",
    approvedBy: "user-emea-sm-1",
  },
  
  // AMER leaves
  {
    id: "leave-5",
    userId: "user-amer-tse-1",
    startDate: weekDates[4],
    endDate: weekDates[4],
    type: "PTO",
    status: "Approved",
    reason: "Personal time",
    approvedBy: "user-amer-tsm-1",
  },
  {
    id: "leave-6",
    userId: "user-amer-tsm-2",
    startDate: weekDates[4],
    endDate: weekDates[4],
    type: "Sick",
    status: "Approved",
    reason: "Doctor appointment",
    approvedBy: "user-amer-sm-1",
  },
];

// Helper functions
export const getUserShiftsForDate = (date: string): UserShift[] => {
  return mockUserShifts.filter((shift) => shift.date === date);
};

export const getUserShiftForDate = (userId: string, date: string): UserShift | undefined => {
  return mockUserShifts.find((shift) => shift.userId === userId && shift.date === date);
};

export const getShiftTimings = (region: string): ShiftTiming[] => {
  return shiftTimings[region] || shiftTimings.APAC;
};

export const isUserOnLeave = (userId: string, date: string): LeaveRecord | undefined => {
  return mockLeaveRecords.find(
    (leave) =>
      leave.userId === userId &&
      leave.status === "Approved" &&
      date >= leave.startDate &&
      date <= leave.endDate
  );
};

export const getLeavesForDate = (date: string): LeaveRecord[] => {
  return mockLeaveRecords.filter(
    (leave) =>
      leave.status === "Approved" &&
      date >= leave.startDate &&
      date <= leave.endDate
  );
};


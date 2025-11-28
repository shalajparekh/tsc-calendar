// Region types
export type Region = "APAC" | "EMEA" | "AMER";

// Role hierarchy: TSE < TSM < SeniorManager < Director < SeniorDirector
export type Role = "TSE" | "TSM" | "SeniorManager" | "Director" | "SeniorDirector";

// User interface
export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  region: Region;
  squadId: string;
  timezone: string; // e.g., "Asia/Kolkata", "Europe/London", "America/New_York"
  avatarInitials?: string;
}

// Squad (team) interface
export interface Squad {
  id: string;
  name: string;
  region: Region;
  tsmId: string;              // Technical Support Manager
  seniorManagerId: string;
  directorId: string;
  seniorDirectorId: string;
}

// Event types
export type EventType = "Leave" | "Handover" | "Meeting" | "Training";

// Calendar event interface
export interface CalendarEvent {
  id: string;
  type: EventType;
  title: string;
  description?: string;
  region: Region;             // Primary region
  squadId?: string;           // Associated squad
  userId?: string;            // Person on leave or attending
  start: string;              // ISO datetime in UTC
  end: string;                // ISO datetime in UTC
  fromRegion?: Region;        // For handovers: source region
  toRegion?: Region;          // For handovers: target region
  tsmInChargeId?: string;     // TSM manning the handover
  isRecurring?: boolean;
  recurrencePattern?: string; // e.g., "weekly", "daily"
}

// Holiday interface
export interface Holiday {
  id: string;
  name: string;
  date: string;               // YYYY-MM-DD format
  region: Region;
  isOptional?: boolean;
}

// Overlap window between regions
export interface OverlapWindow {
  fromRegion: Region;
  toRegion: Region;
  startTime: string;          // HH:mm format in local time
  endTime: string;            // HH:mm format in local time
  description: string;
  timezone: string;           // Reference timezone
}

// Filter state for calendar
export interface CalendarFilters {
  region: Region | "Global";
  squadId: string | "all";
  eventType: EventType | "all";
}

// Navigation item for sidebar
export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
}

// Shift types
export type ShiftType = "Early" | "Mid" | "Late";

// Shift timing definitions
export interface ShiftTiming {
  type: ShiftType;
  startTime: string; // HH:mm format
  endTime: string;   // HH:mm format
  label: string;
}

// User shift assignment for a specific date
export interface UserShift {
  id: string;
  userId: string;
  date: string;       // YYYY-MM-DD format
  shift: ShiftType;
  region: Region;
}

// Leave request/record
export interface LeaveRecord {
  id: string;
  userId: string;
  startDate: string;  // YYYY-MM-DD
  endDate: string;    // YYYY-MM-DD
  type: "Annual" | "Sick" | "PTO" | "Emergency" | "Other";
  status: "Pending" | "Approved" | "Rejected";
  reason?: string;
  approvedBy?: string;
}

// Availability status for a user on a specific day
export interface UserAvailability {
  userId: string;
  date: string;
  isAvailable: boolean;
  shift?: ShiftType;
  leaveType?: string;
}


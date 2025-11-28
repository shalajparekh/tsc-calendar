import { format, startOfWeek, endOfWeek, addDays, addWeeks, subWeeks, parseISO, isWithinInterval, isSameDay } from "date-fns";
import { formatInTimeZone, toZonedTime } from "date-fns-tz";

/**
 * Get the start of the week (Monday) for a given date
 */
export const getWeekStart = (date: Date): Date => {
  return startOfWeek(date, { weekStartsOn: 1 }); // Monday
};

/**
 * Get the end of the week (Sunday) for a given date
 */
export const getWeekEnd = (date: Date): Date => {
  return endOfWeek(date, { weekStartsOn: 1 }); // Sunday
};

/**
 * Get an array of dates for the week
 */
export const getWeekDays = (weekStart: Date): Date[] => {
  const days: Date[] = [];
  for (let i = 0; i < 7; i++) {
    days.push(addDays(weekStart, i));
  }
  return days;
};

/**
 * Navigate to next week
 */
export const getNextWeek = (currentWeekStart: Date): Date => {
  return addWeeks(currentWeekStart, 1);
};

/**
 * Navigate to previous week
 */
export const getPreviousWeek = (currentWeekStart: Date): Date => {
  return subWeeks(currentWeekStart, 1);
};

/**
 * Format date range for display (e.g., "Nov 24 – Nov 30")
 */
export const formatWeekRange = (weekStart: Date): string => {
  const weekEnd = addDays(weekStart, 6);
  const startMonth = format(weekStart, "MMM");
  const endMonth = format(weekEnd, "MMM");
  
  if (startMonth === endMonth) {
    return `${format(weekStart, "MMM d")} – ${format(weekEnd, "d")}`;
  }
  return `${format(weekStart, "MMM d")} – ${format(weekEnd, "MMM d")}`;
};

/**
 * Format date for calendar header (e.g., "Mon 24 Nov")
 */
export const formatDayHeader = (date: Date): { day: string; date: string } => {
  return {
    day: format(date, "EEE"),
    date: format(date, "d MMM"),
  };
};

/**
 * Format time for display (e.g., "09:00")
 */
export const formatTime = (date: Date | string, timezone?: string): string => {
  const d = typeof date === "string" ? parseISO(date) : date;
  if (timezone) {
    return formatInTimeZone(d, timezone, "HH:mm");
  }
  return format(d, "HH:mm");
};

/**
 * Format date and time for display
 */
export const formatDateTime = (date: Date | string, timezone?: string): string => {
  const d = typeof date === "string" ? parseISO(date) : date;
  if (timezone) {
    return formatInTimeZone(d, timezone, "MMM d, yyyy HH:mm");
  }
  return format(d, "MMM d, yyyy HH:mm");
};

/**
 * Get timezone abbreviation
 */
export const getTimezoneAbbr = (timezone: string): string => {
  const abbrs: Record<string, string> = {
    "Asia/Kolkata": "IST",
    "Asia/Singapore": "SGT",
    "Asia/Tokyo": "JST",
    "Europe/London": "GMT",
    "Europe/Paris": "CET",
    "Europe/Berlin": "CET",
    "Europe/Rome": "CET",
    "America/New_York": "EST",
    "America/Chicago": "CST",
    "America/Los_Angeles": "PST",
  };
  return abbrs[timezone] || timezone.split("/")[1] || timezone;
};

/**
 * Check if an event falls on a specific date
 */
export const isEventOnDate = (eventStart: string, eventEnd: string, date: Date): boolean => {
  const start = parseISO(eventStart);
  const end = parseISO(eventEnd);
  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(date);
  dayEnd.setHours(23, 59, 59, 999);
  
  // Check if event overlaps with the day
  return start <= dayEnd && end >= dayStart;
};

/**
 * Check if an event is at a specific time slot
 */
export const isEventAtTimeSlot = (eventStart: string, slotHour: number): boolean => {
  const start = parseISO(eventStart);
  const eventHour = start.getHours();
  
  // Allow some flexibility for time slots
  return eventHour >= slotHour && eventHour < slotHour + 3;
};

/**
 * Get the hour from an ISO datetime string
 */
export const getEventHour = (eventStart: string): number => {
  return parseISO(eventStart).getHours();
};

/**
 * Convert time to a different timezone
 */
export const convertToTimezone = (date: Date | string, timezone: string): Date => {
  const d = typeof date === "string" ? parseISO(date) : date;
  return toZonedTime(d, timezone);
};

/**
 * Check if a date is today
 */
export const isToday = (date: Date): boolean => {
  return isSameDay(date, new Date());
};

/**
 * Time slots for the calendar view
 */
export const TIME_SLOTS = [
  { hour: 7, label: "07:00" },
  { hour: 9, label: "09:00" },
  { hour: 12, label: "12:00" },
  { hour: 14, label: "14:00" },
  { hour: 18, label: "18:30" },
  { hour: 22, label: "22:00" },
];

/**
 * Get current week number
 */
export const getWeekNumber = (date: Date): number => {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
};


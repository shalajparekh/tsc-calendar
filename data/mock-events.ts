import { CalendarEvent } from "@/types";

// Helper to get current week dates
const getWeekDates = () => {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  monday.setHours(0, 0, 0, 0);
  
  return {
    mon: monday,
    tue: new Date(monday.getTime() + 1 * 24 * 60 * 60 * 1000),
    wed: new Date(monday.getTime() + 2 * 24 * 60 * 60 * 1000),
    thu: new Date(monday.getTime() + 3 * 24 * 60 * 60 * 1000),
    fri: new Date(monday.getTime() + 4 * 24 * 60 * 60 * 1000),
    sat: new Date(monday.getTime() + 5 * 24 * 60 * 60 * 1000),
    sun: new Date(monday.getTime() + 6 * 24 * 60 * 60 * 1000),
  };
};

const formatDate = (date: Date, hours: number, minutes: number = 0): string => {
  const d = new Date(date);
  d.setHours(hours, minutes, 0, 0);
  return d.toISOString();
};

const week = getWeekDates();

// Mock calendar events data
// TODO: Replace with API call to fetch events from backend
export const mockEvents: CalendarEvent[] = [
  // ========== APAC L2 Standup - Mon, Wed, Fri ==========
  {
    id: "event-1",
    type: "Meeting",
    title: "APAC L2 Standup",
    description: "Daily standup for APAC Support L2 team",
    region: "APAC",
    squadId: "squad-apac-1",
    start: formatDate(week.mon, 9, 0),
    end: formatDate(week.mon, 9, 30),
    isRecurring: true,
    recurrencePattern: "MWF",
  },
  {
    id: "event-2",
    type: "Meeting",
    title: "APAC L2 Standup",
    description: "Daily standup for APAC Support L2 team",
    region: "APAC",
    squadId: "squad-apac-1",
    start: formatDate(week.wed, 9, 0),
    end: formatDate(week.wed, 9, 30),
    isRecurring: true,
    recurrencePattern: "MWF",
  },
  {
    id: "event-3",
    type: "Meeting",
    title: "APAC L2 Standup",
    description: "Daily standup for APAC Support L2 team",
    region: "APAC",
    squadId: "squad-apac-1",
    start: formatDate(week.fri, 9, 0),
    end: formatDate(week.fri, 9, 30),
    isRecurring: true,
    recurrencePattern: "MWF",
  },

  // ========== EMEA Weekly Sync - Tue, Thu ==========
  {
    id: "event-4",
    type: "Meeting",
    title: "EMEA Weekly Sync",
    description: "Weekly sync for EMEA Engineering team",
    region: "EMEA",
    squadId: "squad-emea-2",
    start: formatDate(week.tue, 14, 0),
    end: formatDate(week.tue, 15, 0),
    isRecurring: true,
    recurrencePattern: "weekly",
  },
  {
    id: "event-5",
    type: "Meeting",
    title: "EMEA Weekly Sync",
    description: "Weekly sync for EMEA Support L2 team",
    region: "EMEA",
    squadId: "squad-emea-1",
    start: formatDate(week.thu, 14, 0),
    end: formatDate(week.thu, 15, 0),
    isRecurring: true,
    recurrencePattern: "weekly",
  },

  // ========== Handover Events ==========
  {
    id: "event-6",
    type: "Handover",
    title: "APAC-EMEA Alignment",
    description: "Handover meeting between APAC and EMEA L2 Leads",
    region: "APAC",
    fromRegion: "APAC",
    toRegion: "EMEA",
    tsmInChargeId: "user-apac-tsm-1",
    start: formatDate(week.mon, 18, 30),
    end: formatDate(week.mon, 19, 0),
  },
  {
    id: "event-7",
    type: "Handover",
    title: "EMEA-AMER Handoff",
    description: "Escalation handover from EMEA to AMER",
    region: "EMEA",
    fromRegion: "EMEA",
    toRegion: "AMER",
    tsmInChargeId: "user-emea-tsm-1",
    start: formatDate(week.tue, 16, 0),
    end: formatDate(week.tue, 17, 0),
  },
  {
    id: "event-8",
    type: "Handover",
    title: "APAC-AMER Direct",
    description: "Direct handover for critical escalations",
    region: "APAC",
    fromRegion: "APAC",
    toRegion: "AMER",
    tsmInChargeId: "user-apac-tsm-2",
    start: formatDate(week.wed, 7, 0),
    end: formatDate(week.wed, 8, 0),
  },

  // ========== Global Release Review ==========
  {
    id: "event-9",
    type: "Meeting",
    title: "Global Release Review",
    description: "Cross-region release review meeting",
    region: "EMEA",
    start: formatDate(week.wed, 18, 30),
    end: formatDate(week.wed, 19, 30),
  },

  // ========== Training Events ==========
  {
    id: "event-10",
    type: "Training",
    title: "AMER Training",
    description: "Training session for AMER New Hires",
    region: "AMER",
    squadId: "squad-amer-3",
    start: formatDate(week.wed, 22, 0),
    end: formatDate(week.wed, 23, 0),
  },

  // ========== Leave Events ==========
  {
    id: "event-11",
    type: "Leave",
    title: "Annual Leave",
    description: "Vikram on annual leave",
    region: "APAC",
    squadId: "squad-apac-1",
    userId: "user-apac-tse-1",
    start: formatDate(week.thu, 0, 0),
    end: formatDate(week.fri, 23, 59),
  },
  {
    id: "event-12",
    type: "Leave",
    title: "Sick Leave",
    description: "Oliver on sick leave",
    region: "EMEA",
    squadId: "squad-emea-1",
    userId: "user-emea-tse-1",
    start: formatDate(week.wed, 0, 0),
    end: formatDate(week.wed, 23, 59),
  },
  {
    id: "event-13",
    type: "Leave",
    title: "PTO",
    description: "Emily on PTO",
    region: "AMER",
    squadId: "squad-amer-1",
    userId: "user-amer-tse-1",
    start: formatDate(week.fri, 0, 0),
    end: formatDate(week.fri, 23, 59),
  },

  // ========== Additional APAC Events ==========
  {
    id: "event-14",
    type: "Meeting",
    title: "APAC Platform Review",
    description: "Platform team weekly review",
    region: "APAC",
    squadId: "squad-apac-3",
    start: formatDate(week.tue, 10, 0),
    end: formatDate(week.tue, 11, 0),
  },

  // ========== Additional EMEA Events ==========
  {
    id: "event-15",
    type: "Meeting",
    title: "EMEA Incident Review",
    description: "Weekly incident review",
    region: "EMEA",
    squadId: "squad-emea-1",
    start: formatDate(week.fri, 11, 0),
    end: formatDate(week.fri, 12, 0),
  },

  // ========== Additional AMER Events ==========
  {
    id: "event-16",
    type: "Meeting",
    title: "AMER Team Building",
    description: "Monthly team building activity",
    region: "AMER",
    squadId: "squad-amer-1",
    start: formatDate(week.thu, 20, 0),
    end: formatDate(week.thu, 21, 0),
  },

  // ========== More Handovers ==========
  {
    id: "event-17",
    type: "Handover",
    title: "APAC-EMEA Handover",
    description: "Daily handover APAC to EMEA",
    region: "APAC",
    fromRegion: "APAC",
    toRegion: "EMEA",
    tsmInChargeId: "user-apac-tsm-1",
    start: formatDate(week.fri, 12, 30),
    end: formatDate(week.fri, 13, 30),
  },
  {
    id: "event-18",
    type: "Handover",
    title: "EMEA-AMER Handover",
    description: "Daily handover EMEA to AMER",
    region: "EMEA",
    fromRegion: "EMEA",
    toRegion: "AMER",
    tsmInChargeId: "user-emea-tsm-2",
    start: formatDate(week.thu, 17, 0),
    end: formatDate(week.thu, 18, 0),
  },
];

// Helper functions for events data
export const getEventById = (id: string): CalendarEvent | undefined => {
  return mockEvents.find((event) => event.id === id);
};

export const getEventsByRegion = (region: string): CalendarEvent[] => {
  return mockEvents.filter((event) => event.region === region);
};

export const getEventsByType = (type: string): CalendarEvent[] => {
  return mockEvents.filter((event) => event.type === type);
};

export const getEventsByDate = (date: Date): CalendarEvent[] => {
  const dateStr = date.toISOString().split("T")[0];
  return mockEvents.filter((event) => event.start.startsWith(dateStr));
};

export const getHandovers = (): CalendarEvent[] => {
  return mockEvents.filter((event) => event.type === "Handover");
};

export const getLeaves = (): CalendarEvent[] => {
  return mockEvents.filter((event) => event.type === "Leave");
};

export const getTodayEvents = (): CalendarEvent[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  return mockEvents.filter((event) => {
    const eventStart = new Date(event.start);
    return eventStart >= today && eventStart < tomorrow;
  });
};


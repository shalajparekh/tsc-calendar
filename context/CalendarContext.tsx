"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { CalendarEvent, CalendarFilters, Region, EventType } from "@/types";
import { mockEvents } from "@/data/mock-events";

interface CalendarContextType {
  events: CalendarEvent[];
  filters: CalendarFilters;
  setFilters: (filters: CalendarFilters) => void;
  addEvent: (event: Omit<CalendarEvent, "id">) => CalendarEvent;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  getFilteredEvents: () => CalendarEvent[];
  getEventsByDate: (date: Date) => CalendarEvent[];
  getEventById: (id: string) => CalendarEvent | undefined;
  getTodayHandovers: () => CalendarEvent[];
  getTodayLeaves: () => CalendarEvent[];
  getEventCountByRegion: () => Record<Region, number>;
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

interface CalendarProviderProps {
  children: ReactNode;
}

const defaultFilters: CalendarFilters = {
  region: "Global",
  squadId: "all",
  eventType: "all",
};

export function CalendarProvider({ children }: CalendarProviderProps) {
  // TODO: Replace with API calls to fetch/manage events
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);
  const [filters, setFilters] = useState<CalendarFilters>(defaultFilters);

  // Generate unique ID for new events
  const generateId = (): string => {
    return `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // Add new event
  const addEvent = useCallback((eventData: Omit<CalendarEvent, "id">): CalendarEvent => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: generateId(),
    };
    setEvents((prev) => [...prev, newEvent]);
    // TODO: POST to backend API
    return newEvent;
  }, []);

  // Update existing event
  const updateEvent = useCallback((id: string, updates: Partial<CalendarEvent>) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, ...updates } : event))
    );
    // TODO: PUT/PATCH to backend API
  }, []);

  // Delete event
  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
    // TODO: DELETE to backend API
  }, []);

  // Get filtered events based on current filters
  const getFilteredEvents = useCallback((): CalendarEvent[] => {
    return events.filter((event) => {
      // Region filter
      if (filters.region !== "Global" && event.region !== filters.region) {
        return false;
      }
      // Squad filter
      if (filters.squadId !== "all" && event.squadId !== filters.squadId) {
        return false;
      }
      // Event type filter
      if (filters.eventType !== "all" && event.type !== filters.eventType) {
        return false;
      }
      return true;
    });
  }, [events, filters]);

  // Get events for a specific date
  const getEventsByDate = useCallback(
    (date: Date): CalendarEvent[] => {
      const dateStr = date.toISOString().split("T")[0];
      return getFilteredEvents().filter((event) => {
        const eventStart = event.start.split("T")[0];
        const eventEnd = event.end.split("T")[0];
        return dateStr >= eventStart && dateStr <= eventEnd;
      });
    },
    [getFilteredEvents]
  );

  // Get event by ID
  const getEventById = useCallback(
    (id: string): CalendarEvent | undefined => {
      return events.find((event) => event.id === id);
    },
    [events]
  );

  // Get today's handover events
  const getTodayHandovers = useCallback((): CalendarEvent[] => {
    const today = new Date().toISOString().split("T")[0];
    return events.filter(
      (event) =>
        event.type === "Handover" && event.start.split("T")[0] === today
    );
  }, [events]);

  // Get today's leave events
  const getTodayLeaves = useCallback((): CalendarEvent[] => {
    const today = new Date().toISOString().split("T")[0];
    return events.filter((event) => {
      if (event.type !== "Leave") return false;
      const eventStart = event.start.split("T")[0];
      const eventEnd = event.end.split("T")[0];
      return today >= eventStart && today <= eventEnd;
    });
  }, [events]);

  // Get event count by region
  const getEventCountByRegion = useCallback((): Record<Region, number> => {
    const counts: Record<Region, number> = {
      APAC: 0,
      EMEA: 0,
      AMER: 0,
    };
    events.forEach((event) => {
      counts[event.region]++;
    });
    return counts;
  }, [events]);

  const value: CalendarContextType = {
    events,
    filters,
    setFilters,
    addEvent,
    updateEvent,
    deleteEvent,
    getFilteredEvents,
    getEventsByDate,
    getEventById,
    getTodayHandovers,
    getTodayLeaves,
    getEventCountByRegion,
  };

  return (
    <CalendarContext.Provider value={value}>{children}</CalendarContext.Provider>
  );
}

export function useCalendar(): CalendarContextType {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error("useCalendar must be used within a CalendarProvider");
  }
  return context;
}


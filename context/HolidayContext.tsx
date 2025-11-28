"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Holiday, Region } from "@/types";
import { mockHolidays } from "@/data/mock-holidays";

interface HolidayContextType {
  holidays: Holiday[];
  addHoliday: (holiday: Omit<Holiday, "id">) => Holiday;
  updateHoliday: (id: string, updates: Partial<Holiday>) => void;
  deleteHoliday: (id: string) => void;
  getHolidaysByRegion: (region: Region) => Holiday[];
  getUpcomingHolidays: (count?: number) => Holiday[];
  getTodayHolidays: () => Holiday[];
}

const HolidayContext = createContext<HolidayContextType | undefined>(undefined);

interface HolidayProviderProps {
  children: ReactNode;
}

export function HolidayProvider({ children }: HolidayProviderProps) {
  // TODO: Replace with API calls to fetch/manage holidays
  const [holidays, setHolidays] = useState<Holiday[]>(mockHolidays);

  // Generate unique ID for new holidays
  const generateId = (): string => {
    return `holiday-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // Add new holiday
  const addHoliday = useCallback((holidayData: Omit<Holiday, "id">): Holiday => {
    const newHoliday: Holiday = {
      ...holidayData,
      id: generateId(),
    };
    setHolidays((prev) => [...prev, newHoliday]);
    // TODO: POST to backend API
    return newHoliday;
  }, []);

  // Update existing holiday
  const updateHoliday = useCallback((id: string, updates: Partial<Holiday>) => {
    setHolidays((prev) =>
      prev.map((holiday) => (holiday.id === id ? { ...holiday, ...updates } : holiday))
    );
    // TODO: PUT/PATCH to backend API
  }, []);

  // Delete holiday
  const deleteHoliday = useCallback((id: string) => {
    setHolidays((prev) => prev.filter((holiday) => holiday.id !== id));
    // TODO: DELETE to backend API
  }, []);

  // Get holidays by region
  const getHolidaysByRegion = useCallback(
    (region: Region): Holiday[] => {
      return holidays
        .filter((holiday) => holiday.region === region)
        .sort((a, b) => a.date.localeCompare(b.date));
    },
    [holidays]
  );

  // Get upcoming holidays
  const getUpcomingHolidays = useCallback(
    (count: number = 5): Holiday[] => {
      const today = new Date().toISOString().split("T")[0];
      return holidays
        .filter((holiday) => holiday.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, count);
    },
    [holidays]
  );

  // Get today's holidays
  const getTodayHolidays = useCallback((): Holiday[] => {
    const today = new Date().toISOString().split("T")[0];
    return holidays.filter((holiday) => holiday.date === today);
  }, [holidays]);

  const value: HolidayContextType = {
    holidays,
    addHoliday,
    updateHoliday,
    deleteHoliday,
    getHolidaysByRegion,
    getUpcomingHolidays,
    getTodayHolidays,
  };

  return (
    <HolidayContext.Provider value={value}>{children}</HolidayContext.Provider>
  );
}

export function useHolidays(): HolidayContextType {
  const context = useContext(HolidayContext);
  if (context === undefined) {
    throw new Error("useHolidays must be used within a HolidayProvider");
  }
  return context;
}


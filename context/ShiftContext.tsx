"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { UserShift, LeaveRecord, ShiftType, Region, User } from "@/types";
import { mockUserShifts, mockLeaveRecords } from "@/data/mock-shifts";

interface ShiftContextType {
  shifts: UserShift[];
  leaves: LeaveRecord[];
  addShift: (shift: Omit<UserShift, "id">) => UserShift;
  updateShift: (id: string, updates: Partial<UserShift>) => void;
  deleteShift: (id: string) => void;
  addLeave: (leave: Omit<LeaveRecord, "id">) => LeaveRecord;
  updateLeave: (id: string, updates: Partial<LeaveRecord>) => void;
  deleteLeave: (id: string) => void;
  getUserShiftForDate: (userId: string, date: string) => UserShift | undefined;
  getShiftsForDate: (date: string, region?: Region) => UserShift[];
  isUserOnLeave: (userId: string, date: string) => LeaveRecord | undefined;
  getLeavesForDate: (date: string, region?: Region, users?: User[]) => LeaveRecord[];
  getAvailableUsers: (date: string, region?: Region, shift?: ShiftType, users?: User[]) => { available: User[]; onLeave: User[] };
}

const ShiftContext = createContext<ShiftContextType | undefined>(undefined);

interface ShiftProviderProps {
  children: ReactNode;
}

export function ShiftProvider({ children }: ShiftProviderProps) {
  const [shifts, setShifts] = useState<UserShift[]>(mockUserShifts);
  const [leaves, setLeaves] = useState<LeaveRecord[]>(mockLeaveRecords);

  // Generate unique ID
  const generateId = (prefix: string): string => {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // Shift operations
  const addShift = useCallback((shiftData: Omit<UserShift, "id">): UserShift => {
    const newShift: UserShift = {
      ...shiftData,
      id: generateId("shift"),
    };
    setShifts((prev) => [...prev, newShift]);
    return newShift;
  }, []);

  const updateShift = useCallback((id: string, updates: Partial<UserShift>) => {
    setShifts((prev) =>
      prev.map((shift) => (shift.id === id ? { ...shift, ...updates } : shift))
    );
  }, []);

  const deleteShift = useCallback((id: string) => {
    setShifts((prev) => prev.filter((shift) => shift.id !== id));
  }, []);

  // Leave operations
  const addLeave = useCallback((leaveData: Omit<LeaveRecord, "id">): LeaveRecord => {
    const newLeave: LeaveRecord = {
      ...leaveData,
      id: generateId("leave"),
    };
    setLeaves((prev) => [...prev, newLeave]);
    return newLeave;
  }, []);

  const updateLeave = useCallback((id: string, updates: Partial<LeaveRecord>) => {
    setLeaves((prev) =>
      prev.map((leave) => (leave.id === id ? { ...leave, ...updates } : leave))
    );
  }, []);

  const deleteLeave = useCallback((id: string) => {
    setLeaves((prev) => prev.filter((leave) => leave.id !== id));
  }, []);

  // Query operations
  const getUserShiftForDate = useCallback(
    (userId: string, date: string): UserShift | undefined => {
      return shifts.find((shift) => shift.userId === userId && shift.date === date);
    },
    [shifts]
  );

  const getShiftsForDate = useCallback(
    (date: string, region?: Region): UserShift[] => {
      return shifts.filter((shift) => {
        if (shift.date !== date) return false;
        if (region && shift.region !== region) return false;
        return true;
      });
    },
    [shifts]
  );

  const isUserOnLeave = useCallback(
    (userId: string, date: string): LeaveRecord | undefined => {
      return leaves.find(
        (leave) =>
          leave.userId === userId &&
          leave.status === "Approved" &&
          date >= leave.startDate &&
          date <= leave.endDate
      );
    },
    [leaves]
  );

  const getLeavesForDate = useCallback(
    (date: string, region?: Region, users?: User[]): LeaveRecord[] => {
      const dateLeaves = leaves.filter(
        (leave) =>
          leave.status === "Approved" &&
          date >= leave.startDate &&
          date <= leave.endDate
      );

      if (!region) return dateLeaves;

      // Filter by region using user data
      const allUsers = users || [];
      return dateLeaves.filter((leave) => {
        const user = allUsers.find((u) => u.id === leave.userId);
        return user?.region === region;
      });
    },
    [leaves]
  );

  const getAvailableUsers = useCallback(
    (date: string, region?: Region, shift?: ShiftType, users?: User[]) => {
      // Get TSMs and TSEs only from provided users or return empty if no users
      const allUsers = users || [];
      const eligibleUsers = allUsers.filter(
        (user) =>
          (user.role === "TSM" || user.role === "TSE") &&
          (!region || user.region === region)
      );

      const onLeave: User[] = [];
      const available: User[] = [];

      eligibleUsers.forEach((user) => {
        const leaveRecord = isUserOnLeave(user.id, date);
        if (leaveRecord) {
          onLeave.push(user);
        } else {
          // Check if user has the specified shift (or any shift if not specified)
          const userShift = getUserShiftForDate(user.id, date);
          if (!shift || userShift?.shift === shift) {
            available.push(user);
          } else if (!userShift) {
            // No shift assigned - still available
            available.push(user);
          }
        }
      });

      return { available, onLeave };
    },
    [isUserOnLeave, getUserShiftForDate]
  );

  const value: ShiftContextType = {
    shifts,
    leaves,
    addShift,
    updateShift,
    deleteShift,
    addLeave,
    updateLeave,
    deleteLeave,
    getUserShiftForDate,
    getShiftsForDate,
    isUserOnLeave,
    getLeavesForDate,
    getAvailableUsers,
  };

  return <ShiftContext.Provider value={value}>{children}</ShiftContext.Provider>;
}

export function useShifts(): ShiftContextType {
  const context = useContext(ShiftContext);
  if (context === undefined) {
    throw new Error("useShifts must be used within a ShiftProvider");
  }
  return context;
}


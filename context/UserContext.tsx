"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { User, Role, Region } from "@/types";
import { mockUsers } from "@/data/mock-users";

interface UserContextType {
  users: User[];
  addUser: (user: Omit<User, "id">) => User;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  getUserById: (id: string) => User | undefined;
  getUsersByRegion: (region: Region) => User[];
  getUsersByRole: (role: Role) => User[];
  getUsersBySquad: (squadId: string) => User[];
  getTSMs: () => User[];
  getTSEs: () => User[];
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const [users, setUsers] = useState<User[]>(mockUsers);

  // Generate unique ID
  const generateId = (): string => {
    return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // Generate avatar initials from name
  const generateInitials = (name: string): string => {
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  // Add new user
  const addUser = useCallback((userData: Omit<User, "id">): User => {
    const newUser: User = {
      ...userData,
      id: generateId(),
      avatarInitials: userData.avatarInitials || generateInitials(userData.name),
    };
    setUsers((prev) => [...prev, newUser]);
    // TODO: POST to backend API
    return newUser;
  }, []);

  // Update existing user
  const updateUser = useCallback((id: string, updates: Partial<User>) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, ...updates } : user))
    );
    // TODO: PUT/PATCH to backend API
  }, []);

  // Delete user
  const deleteUser = useCallback((id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
    // TODO: DELETE to backend API
  }, []);

  // Get user by ID
  const getUserById = useCallback(
    (id: string): User | undefined => {
      return users.find((user) => user.id === id);
    },
    [users]
  );

  // Get users by region
  const getUsersByRegion = useCallback(
    (region: Region): User[] => {
      return users.filter((user) => user.region === region);
    },
    [users]
  );

  // Get users by role
  const getUsersByRole = useCallback(
    (role: Role): User[] => {
      return users.filter((user) => user.role === role);
    },
    [users]
  );

  // Get users by squad
  const getUsersBySquad = useCallback(
    (squadId: string): User[] => {
      return users.filter((user) => user.squadId === squadId);
    },
    [users]
  );

  // Get all TSMs
  const getTSMs = useCallback((): User[] => {
    return users.filter((user) => user.role === "TSM");
  }, [users]);

  // Get all TSEs
  const getTSEs = useCallback((): User[] => {
    return users.filter((user) => user.role === "TSE");
  }, [users]);

  const value: UserContextType = {
    users,
    addUser,
    updateUser,
    deleteUser,
    getUserById,
    getUsersByRegion,
    getUsersByRole,
    getUsersBySquad,
    getTSMs,
    getTSEs,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUsers(): UserContextType {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUsers must be used within a UserProvider");
  }
  return context;
}


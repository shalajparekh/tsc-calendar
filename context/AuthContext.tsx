"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { User } from "@/types";
import { mockUsers } from "@/data/mock-users";

// Default user - TSM with admin-like permissions for demo
const defaultUser = mockUsers.find((u) => u.id === "user-apac-tsm-1") || mockUsers[0];

// Alternative user for testing TSE (read-only) mode
export const tseUser = mockUsers.find((u) => u.role === "TSE") || mockUsers[5];

interface AuthContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  switchToTSE: () => void;
  switchToTSM: () => void;
  isAuthenticated: boolean;
  userTimezone: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // TODO: Replace with real authentication logic
  const [currentUser, setCurrentUser] = useState<User>(defaultUser);

  const switchToTSE = useCallback(() => {
    const tse = mockUsers.find((u) => u.role === "TSE");
    if (tse) {
      setCurrentUser(tse);
    }
  }, []);

  const switchToTSM = useCallback(() => {
    const tsm = mockUsers.find((u) => u.role === "TSM");
    if (tsm) {
      setCurrentUser(tsm);
    }
  }, []);

  const value: AuthContextType = {
    currentUser,
    setCurrentUser,
    switchToTSE,
    switchToTSM,
    isAuthenticated: true, // Always true in mock mode
    userTimezone: currentUser.timezone,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useCurrentUser(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useCurrentUser must be used within an AuthProvider");
  }
  return context;
}

// Convenience hook for just getting the user
export function useUser(): User {
  const { currentUser } = useCurrentUser();
  return currentUser;
}


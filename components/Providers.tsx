"use client";

import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import { CalendarProvider } from "@/context/CalendarContext";
import { HolidayProvider } from "@/context/HolidayContext";
import { ShiftProvider } from "@/context/ShiftContext";
import { UserProvider } from "@/context/UserContext";
import { Sidebar } from "@/components/layout/Sidebar";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <UserProvider>
        <CalendarProvider>
          <HolidayProvider>
            <ShiftProvider>
              <div className="flex min-h-screen bg-background">
                {/* Sidebar */}
                <Sidebar />
                
                {/* Main Content */}
                <main className="flex-1 ml-60">
                  {children}
                </main>
              </div>
            </ShiftProvider>
          </HolidayProvider>
        </CalendarProvider>
      </UserProvider>
    </AuthProvider>
  );
}


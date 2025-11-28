"use client";

import React, { useState } from "react";
import { useCurrentUser } from "@/context/AuthContext";
import { useCalendar } from "@/context/CalendarContext";
import { Region } from "@/types";
import { formatWeekRange, getWeekStart, getTimezoneAbbr } from "@/lib/date-utils";
import { canEditEvents } from "@/lib/permissions";

interface TopHeaderProps {
  title?: string;
  subtitle?: string;
  showWeekNav?: boolean;
  weekStart?: Date;
  onWeekChange?: (date: Date) => void;
}

export function TopHeader({
  title = "Global Team Calendar",
  subtitle = "One view for APAC, EMEA and AMER — automatically aligned to your local timezone.",
  showWeekNav = false,
  weekStart,
  onWeekChange,
}: TopHeaderProps) {
  const { currentUser, switchToTSE, switchToTSM } = useCurrentUser();
  const { filters, setFilters } = useCalendar();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const regions: (Region | "Global")[] = ["Global", "APAC", "EMEA", "AMER"];
  const currentWeekStart = weekStart || getWeekStart(new Date());

  const handleRegionChange = (region: Region | "Global") => {
    setFilters({ ...filters, region });
  };

  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Title and Week Range */}
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-semibold text-text-primary">{title}</h1>
                {showWeekNav && (
                  <span className="px-3 py-1 bg-surface-light rounded-full text-sm text-text-secondary border border-border">
                    Week of {formatWeekRange(currentWeekStart)}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-text-muted">{subtitle}</p>
            </div>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-4">
            {/* Region Toggle */}
            <div className="flex items-center bg-surface-light rounded-lg p-1 border border-border">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => handleRegionChange(region)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                    filters.region === region
                      ? "bg-surface text-text-primary shadow-sm"
                      : "text-text-muted hover:text-text-secondary"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            {/* Timezone Pill */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-light rounded-full border border-border">
              <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-text-secondary">
                {currentUser.timezone.split("/")[1]?.replace("_", " ")} ({getTimezoneAbbr(currentUser.timezone)})
              </span>
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-1.5 bg-surface-light rounded-full border border-border hover:border-border-light transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-apac to-emea flex items-center justify-center text-xs font-bold text-white">
                  {currentUser.avatarInitials || currentUser.name.charAt(0)}
                </div>
                <span className="text-sm text-text-primary font-medium">
                  {currentUser.name}
                </span>
                <span className="text-xs px-1.5 py-0.5 bg-surface rounded text-text-muted">
                  {currentUser.role}
                </span>
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-surface border border-border rounded-xl shadow-xl py-2">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="text-sm font-medium text-text-primary">{currentUser.name}</p>
                    <p className="text-xs text-text-muted">{currentUser.email}</p>
                    <p className="text-xs text-text-muted mt-1">
                      {currentUser.role} · {currentUser.region}
                    </p>
                  </div>
                  <div className="px-2 py-2">
                    <p className="px-2 text-xs font-medium text-text-muted uppercase tracking-wider mb-2">
                      Switch Role (Demo)
                    </p>
                    <button
                      onClick={() => {
                        switchToTSM();
                        setShowUserMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                        canEditEvents(currentUser)
                          ? "bg-apac/10 text-apac"
                          : "text-text-secondary hover:bg-surface-light"
                      }`}
                    >
                      TSM (Can Edit)
                    </button>
                    <button
                      onClick={() => {
                        switchToTSE();
                        setShowUserMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                        !canEditEvents(currentUser)
                          ? "bg-emea/10 text-emea"
                          : "text-text-secondary hover:bg-surface-light"
                      }`}
                    >
                      TSE (Read Only)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}


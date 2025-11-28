"use client";

import React, { useState } from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { CalendarWeekView } from "@/components/calendar/CalendarWeekView";
import { CalendarFilters } from "@/components/calendar/CalendarFilters";
import { EventModal } from "@/components/calendar/EventModal";
import { OverlapPanel } from "@/components/shared/OverlapPanel";
import { RegionCoverage } from "@/components/shared/RegionCoverage";
import { QuickFilters } from "@/components/shared/QuickFilters";
import { Button } from "@/components/ui/Button";
import { useCurrentUser } from "@/context/AuthContext";
import { useCalendar } from "@/context/CalendarContext";
import { canEditEvents } from "@/lib/permissions";
import {
  getWeekStart,
  getNextWeek,
  getPreviousWeek,
  formatWeekRange,
} from "@/lib/date-utils";

export default function CalendarPage() {
  const { currentUser } = useCurrentUser();
  const { getFilteredEvents } = useCalendar();
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"Week" | "Day" | "Month">("Week");

  const canEdit = canEditEvents(currentUser);
  const filteredEvents = getFilteredEvents();

  const handlePrevWeek = () => setWeekStart(getPreviousWeek(weekStart));
  const handleNextWeek = () => setWeekStart(getNextWeek(weekStart));
  const handleToday = () => setWeekStart(getWeekStart(new Date()));

  return (
    <div className="min-h-screen bg-background">
      <TopHeader
        title="Global Team Calendar"
        subtitle="One view for APAC, EMEA and AMER — automatically aligned to your local timezone."
        showWeekNav
        weekStart={weekStart}
      />

      <div className="p-6">
        <div className="flex gap-6">
          {/* Main Calendar Area */}
          <div className="flex-1">
            {/* Week View Header */}
            <div className="bg-surface rounded-xl border border-border p-4 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-semibold text-text-primary">Week view</h2>
                    <span className="text-sm text-text-muted">
                      (All events converted to your local time)
                    </span>
                  </div>
                  <p className="text-sm text-text-muted mt-1">
                    Hover or click on an event to see region tags and meeting details.
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-text-secondary">
                    This week: {filteredEvents.length} events
                  </span>
                  <div className="flex items-center bg-surface-light rounded-lg p-1 border border-border">
                    {(["Week", "Day", "Month"] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setViewMode(mode)}
                        className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${
                          viewMode === mode
                            ? "bg-surface text-text-primary shadow-sm"
                            : "text-text-muted hover:text-text-secondary"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Week Navigation */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevWeek}
                    className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-light rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={handleToday}
                    className="px-3 py-1.5 text-sm font-medium text-text-secondary hover:text-text-primary bg-surface-light rounded-lg border border-border hover:border-border-light transition-colors"
                  >
                    Today
                  </button>
                  <button
                    onClick={handleNextWeek}
                    className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-light rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <span className="ml-2 text-sm font-medium text-text-primary">
                    {formatWeekRange(weekStart)}
                  </span>
                </div>
                <CalendarFilters />
              </div>
            </div>

            {/* Calendar Grid */}
            <CalendarWeekView weekStart={weekStart} />

            {/* Bottom Action Bar */}
            <div className="mt-4 bg-surface rounded-xl border border-border p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-text-muted">
                  Manage your global schedule in one place. Start by adding a recurring standup or creating a cross-region sync.
                </p>
                <div className="flex items-center gap-3">
                  {canEdit && (
                    <Button onClick={() => setIsCreateModalOpen(true)}>
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Create event
                    </Button>
                  )}
                  <Button variant="secondary">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Suggest best time
                  </Button>
                  {canEdit && (
                    <>
                      <Button variant="secondary">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Add holiday layer
                      </Button>
                      <Button variant="secondary">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Configure teams
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 space-y-4 shrink-0">
            <OverlapPanel />
            <RegionCoverage />
            <QuickFilters />
          </div>
        </div>
      </div>

      {/* Create Event Modal */}
      <EventModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}


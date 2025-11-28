"use client";

import React from "react";
import { useCalendar } from "@/context/CalendarContext";
import { formatTime } from "@/lib/date-utils";
import { Badge, getRegionBadgeVariant, getEventBadgeVariant } from "@/components/ui/Badge";

export function MiniCalendar() {
  const { events } = useCalendar();

  // Get upcoming events (next 5)
  const now = new Date();
  const upcomingEvents = events
    .filter((event) => new Date(event.start) > now)
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
    .slice(0, 5);

  const formatEventDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    }
  };

  return (
    <div className="bg-surface rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text-primary">Upcoming Events</h3>
        <span className="text-xs text-text-muted">Next 5</span>
      </div>

      {upcomingEvents.length === 0 ? (
        <p className="text-sm text-text-muted py-4 text-center">
          No upcoming events
        </p>
      ) : (
        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-start gap-3 p-3 bg-surface-light rounded-lg hover:bg-surface-lighter transition-colors cursor-pointer"
            >
              <div className="shrink-0 text-center">
                <p className="text-xs text-text-muted">
                  {formatEventDate(event.start)}
                </p>
                <p className="text-sm font-medium text-text-primary">
                  {formatTime(event.start)}
                </p>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">
                  {event.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={getRegionBadgeVariant(event.region)} size="sm">
                    {event.region}
                  </Badge>
                  <Badge variant={getEventBadgeVariant(event.type)} size="sm">
                    {event.type}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


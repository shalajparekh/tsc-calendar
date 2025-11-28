"use client";

import React, { useState, useMemo } from "react";
import { useCalendar } from "@/context/CalendarContext";
import { EventCard } from "./EventCard";
import { EventModal } from "./EventModal";
import { CalendarEvent } from "@/types";
import {
  getWeekDays,
  formatDayHeader,
  TIME_SLOTS,
  isToday,
  getEventHour,
} from "@/lib/date-utils";
import { parseISO, isSameDay } from "date-fns";

interface CalendarWeekViewProps {
  weekStart: Date;
  onEventClick?: (event: CalendarEvent) => void;
}

export function CalendarWeekView({ weekStart, onEventClick }: CalendarWeekViewProps) {
  const { getFilteredEvents } = useCalendar();
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const weekDays = useMemo(() => getWeekDays(weekStart).slice(0, 6), [weekStart]); // Mon-Sat
  const events = getFilteredEvents();

  // Group events by day and time slot
  const getEventsForCell = (day: Date, slotHour: number): CalendarEvent[] => {
    return events.filter((event) => {
      const eventStart = parseISO(event.start);
      const eventEnd = parseISO(event.end);
      const eventHour = eventStart.getHours();

      // Check if event spans this day
      const dayStart = new Date(day);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(day);
      dayEnd.setHours(23, 59, 59, 999);

      const eventSpansDay = eventStart <= dayEnd && eventEnd >= dayStart;

      // For all-day events (Leave), show in first slot only
      if (event.type === "Leave") {
        return eventSpansDay && slotHour === TIME_SLOTS[0].hour;
      }

      // Check if event is in this time slot (with some flexibility)
      const isInSlot = eventHour >= slotHour && eventHour < slotHour + 3;

      return isSameDay(eventStart, day) && isInSlot;
    });
  };

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
    onEventClick?.(event);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <>
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        {/* Header Row */}
        <div className="grid grid-cols-[70px_repeat(6,1fr)] border-b border-border">
          {/* Timezone Label */}
          <div className="p-3 bg-surface-light border-r border-border">
            <span className="text-xs font-medium text-text-muted">IST</span>
          </div>

          {/* Day Headers */}
          {weekDays.map((day, index) => {
            const { day: dayName, date } = formatDayHeader(day);
            const today = isToday(day);

            return (
              <div
                key={index}
                className={`p-3 text-center border-r border-border last:border-r-0 ${
                  today ? "bg-apac/5" : "bg-surface-light"
                }`}
              >
                <p className={`text-sm font-medium ${today ? "text-apac" : "text-text-secondary"}`}>
                  {dayName}
                </p>
                <p className={`text-lg font-semibold ${today ? "text-apac" : "text-text-primary"}`}>
                  {date}
                </p>
              </div>
            );
          })}
        </div>

        {/* Time Slot Rows */}
        {TIME_SLOTS.map((slot) => (
          <div
            key={slot.hour}
            className="grid grid-cols-[70px_repeat(6,1fr)] border-b border-border last:border-b-0"
          >
            {/* Time Label */}
            <div className="p-2 bg-surface-light border-r border-border flex items-start justify-center">
              <span className="text-xs font-medium text-text-muted">{slot.label}</span>
            </div>

            {/* Day Cells */}
            {weekDays.map((day, dayIndex) => {
              const cellEvents = getEventsForCell(day, slot.hour);
              const today = isToday(day);

              return (
                <div
                  key={dayIndex}
                  className={`min-h-[100px] p-1.5 border-r border-border last:border-r-0 ${
                    today ? "bg-apac/5" : ""
                  }`}
                >
                  <div className="space-y-1">
                    {cellEvents.slice(0, 3).map((event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        compact
                        onClick={() => handleEventClick(event)}
                      />
                    ))}
                    {cellEvents.length > 3 && (
                      <p className="text-xs text-text-muted text-center py-1">
                        +{cellEvents.length - 3} more
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Event Modal */}
      <EventModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        event={selectedEvent}
      />
    </>
  );
}


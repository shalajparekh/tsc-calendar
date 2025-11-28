"use client";

import React from "react";
import { useCalendar } from "@/context/CalendarContext";
import { Select } from "@/components/ui/Select";
import { mockSquads } from "@/data/mock-squads";
import { EventType } from "@/types";

export function CalendarFilters() {
  const { filters, setFilters } = useCalendar();

  const squadOptions = [
    { value: "all", label: "All Squads" },
    ...mockSquads.map((squad) => ({
      value: squad.id,
      label: `${squad.region} - ${squad.name}`,
    })),
  ];

  const eventTypeOptions: { value: EventType | "all"; label: string }[] = [
    { value: "all", label: "All Events" },
    { value: "Leave", label: "Leave" },
    { value: "Handover", label: "Handover" },
    { value: "Meeting", label: "Meeting" },
    { value: "Training", label: "Training" },
  ];

  return (
    <div className="flex items-center gap-4">
      <Select
        options={squadOptions}
        value={filters.squadId}
        onChange={(value) => setFilters({ ...filters, squadId: value })}
      />
      <Select
        options={eventTypeOptions}
        value={filters.eventType}
        onChange={(value) => setFilters({ ...filters, eventType: value as EventType | "all" })}
      />
    </div>
  );
}


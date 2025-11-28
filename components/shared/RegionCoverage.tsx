"use client";

import React from "react";
import { useCalendar } from "@/context/CalendarContext";
import { Badge } from "@/components/ui/Badge";
import { Region } from "@/types";

export function RegionCoverage() {
  const { getEventCountByRegion } = useCalendar();
  const counts = getEventCountByRegion();

  const regions: { region: Region; color: string; glowClass: string }[] = [
    { region: "APAC", color: "bg-apac text-white", glowClass: "badge-glow-apac" },
    { region: "EMEA", color: "bg-emea text-white", glowClass: "badge-glow-emea" },
    { region: "AMER", color: "bg-amer text-white", glowClass: "badge-glow-amer" },
  ];

  return (
    <div className="bg-surface rounded-xl border border-border p-4">
      <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">
        Region Coverage
      </h3>

      <div className="flex flex-wrap gap-2">
        {regions.map(({ region, color, glowClass }) => (
          <span
            key={region}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${color} ${glowClass}`}
          >
            {region} · {counts[region]} events
          </span>
        ))}
      </div>

      <p className="mt-4 text-sm text-text-secondary">
        <span className="font-medium">Today&apos;s focus:</span> keep APAC & EMEA coverage tight during the release window.
      </p>
    </div>
  );
}


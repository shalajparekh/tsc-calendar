"use client";

import React, { useState } from "react";

interface FilterOption {
  id: string;
  label: string;
}

const filterOptions: FilterOption[] = [
  { id: "l2-support", label: "L2 Support" },
  { id: "on-call", label: "On-call schedule" },
  { id: "releases", label: "Releases" },
  { id: "training", label: "Training" },
  { id: "leadership", label: "Leadership" },
];

export function QuickFilters() {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filterId: string) => {
    setActiveFilters((prev) =>
      prev.includes(filterId)
        ? prev.filter((id) => id !== filterId)
        : [...prev, filterId]
    );
  };

  return (
    <div className="bg-surface rounded-xl border border-border p-4">
      <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">
        Quick Filters
      </h3>

      <div className="flex flex-wrap gap-2">
        {filterOptions.map((option) => {
          const isActive = activeFilters.includes(option.id);
          return (
            <button
              key={option.id}
              onClick={() => toggleFilter(option.id)}
              className={`px-3 py-1.5 text-sm rounded-full border transition-all ${
                isActive
                  ? "bg-apac/10 text-apac border-apac/30"
                  : "bg-surface-light text-text-secondary border-border hover:border-border-light"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-text-muted leading-relaxed">
        In the live app, clicking these will filter the calendar in real time.
      </p>
    </div>
  );
}


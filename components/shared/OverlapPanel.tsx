"use client";

import React from "react";
import { useCurrentUser } from "@/context/AuthContext";
import { overlapWindows } from "@/data/overlap-windows";
import { getTimezoneAbbr } from "@/lib/date-utils";

export function OverlapPanel() {
  const { currentUser } = useCurrentUser();
  const timezone = currentUser.timezone;
  const timezoneAbbr = getTimezoneAbbr(timezone);

  return (
    <div className="bg-surface rounded-xl border border-border p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-text-primary">Overlap hours</h3>
          <p className="text-xs text-text-muted">(today)</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-text-muted">Based on local time:</p>
          <p className="text-sm text-text-secondary">{timezone.split("/")[1]?.replace("_", " ")}</p>
        </div>
      </div>

      {/* Smart Suggestions Button */}
      <button className="w-full mb-4 px-3 py-2 text-xs font-medium text-text-secondary bg-surface-light rounded-lg border border-border hover:border-border-light transition-colors">
        SMART SUGGESTIONS
      </button>

      {/* Overlap Bars */}
      <div className="space-y-3 mb-6">
        {overlapWindows.map((window, index) => {
          const hasOverlap = window.startTime !== "00:00";
          return (
            <div key={index} className="flex items-center gap-3">
              <span className="text-xs text-text-muted w-24 shrink-0">
                {window.fromRegion}-{window.toRegion}
              </span>
              <div className="flex-1 h-2 bg-surface-light rounded-full overflow-hidden">
                {hasOverlap && (
                  <div
                    className={`h-full rounded-full ${
                      window.fromRegion === "APAC" && window.toRegion === "EMEA"
                        ? "bg-gradient-to-r from-apac to-emea w-3/4 ml-[12%]"
                        : window.fromRegion === "EMEA" && window.toRegion === "AMER"
                        ? "bg-gradient-to-r from-emea to-amer w-2/3 ml-[25%]"
                        : "bg-surface-lighter w-1/4 ml-[75%]"
                    }`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Overlap Times */}
      <div className="space-y-4">
        {overlapWindows.map((window, index) => {
          const hasOverlap = window.startTime !== "00:00";
          return (
            <div key={index} className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-text-primary">
                  {window.fromRegion}-{window.toRegion}
                </p>
                <p className="text-xs text-text-muted mt-0.5">{window.description}</p>
              </div>
              <span className={`text-sm font-medium ${hasOverlap ? "text-text-primary" : "text-text-muted"}`}>
                {hasOverlap ? `${window.startTime} – ${window.endTime}` : "No clean window"}
              </span>
            </div>
          );
        })}
      </div>

      {/* Help Text */}
      <p className="mt-4 text-xs text-text-muted leading-relaxed">
        Use &quot;Suggest best time&quot; to auto-pick a slot that fits all selected regions and teams.
      </p>
    </div>
  );
}


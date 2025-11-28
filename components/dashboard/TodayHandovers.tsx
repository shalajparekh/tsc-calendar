"use client";

import React from "react";
import { useCalendar } from "@/context/CalendarContext";
import { useUsers } from "@/context/UserContext";
import { formatTime } from "@/lib/date-utils";

export function TodayHandovers() {
  const { getTodayHandovers } = useCalendar();
  const { getUserById } = useUsers();
  const handovers = getTodayHandovers();

  return (
    <div className="bg-surface rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text-primary">Today&apos;s Handovers</h3>
        <span className="text-xs px-2 py-1 bg-amber-500/10 text-amber-400 rounded-full">
          {handovers.length} scheduled
        </span>
      </div>

      {handovers.length === 0 ? (
        <p className="text-sm text-text-muted py-4 text-center">
          No handovers scheduled for today
        </p>
      ) : (
        <div className="space-y-3">
          {handovers.map((handover) => {
            const tsmInCharge = handover.tsmInChargeId
              ? getUserById(handover.tsmInChargeId)
              : null;

            return (
              <div
                key={handover.id}
                className="p-3 bg-surface-light rounded-lg border-l-4 border-amber-500"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-amber-400">
                      {handover.fromRegion}
                    </span>
                    <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    <span className="text-sm font-medium text-amber-400">
                      {handover.toRegion}
                    </span>
                  </div>
                  <span className="text-xs text-text-muted">
                    {formatTime(handover.start)} - {formatTime(handover.end)}
                  </span>
                </div>
                <p className="text-sm text-text-secondary mt-1">{handover.title}</p>
                {tsmInCharge && (
                  <p className="text-xs text-text-muted mt-1">
                    TSM: {tsmInCharge.name}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


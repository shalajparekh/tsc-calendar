"use client";

import React from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { Badge } from "@/components/ui/Badge";
import { useCalendar } from "@/context/CalendarContext";
import { useCurrentUser } from "@/context/AuthContext";
import { useUsers } from "@/context/UserContext";
import { overlapWindows } from "@/data/overlap-windows";
import { formatTime, getTimezoneAbbr } from "@/lib/date-utils";
import { CalendarEvent, Region } from "@/types";

export default function OverlapPage() {
  const { events } = useCalendar();
  const { currentUser } = useCurrentUser();
  const { getUserById } = useUsers();
  const handovers = events.filter((e) => e.type === "Handover");

  // Group handovers by overlap window
  const getHandoversForWindow = (fromRegion: Region, toRegion: Region): CalendarEvent[] => {
    return handovers.filter(
      (h) =>
        (h.fromRegion === fromRegion && h.toRegion === toRegion) ||
        (h.fromRegion === toRegion && h.toRegion === fromRegion)
    );
  };

  const overlapPairs: { from: Region; to: Region; color: string; gradient: string }[] = [
    { from: "APAC", to: "EMEA", color: "from-apac to-emea", gradient: "bg-gradient-to-r from-apac/20 to-emea/20" },
    { from: "EMEA", to: "AMER", color: "from-emea to-amer", gradient: "bg-gradient-to-r from-emea/20 to-amer/20" },
    { from: "APAC", to: "AMER", color: "from-apac to-amer", gradient: "bg-gradient-to-r from-apac/20 to-amer/20" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <TopHeader
        title="Overlap Finder"
        subtitle="Find optimal meeting times and view handover schedules between regions."
      />

      <div className="p-6">
        {/* Timezone Info */}
        <div className="mb-6 p-4 bg-surface rounded-xl border border-border">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-text-primary">Your Timezone</h3>
              <p className="text-sm text-text-muted mt-1">
                All times shown are converted to your local timezone
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-surface-light rounded-lg border border-border">
              <svg className="w-5 h-5 text-apac" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-text-primary font-medium">
                {currentUser.timezone.split("/")[1]?.replace("_", " ")} ({getTimezoneAbbr(currentUser.timezone)})
              </span>
            </div>
          </div>
        </div>

        {/* Overlap Windows */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {overlapPairs.map(({ from, to, color, gradient }) => {
            const window = overlapWindows.find(
              (w) =>
                (w.fromRegion === from && w.toRegion === to) ||
                (w.fromRegion === to && w.toRegion === from)
            );
            const hasOverlap = window && window.startTime !== "00:00";
            const windowHandovers = getHandoversForWindow(from, to);

            return (
              <div
                key={`${from}-${to}`}
                className={`rounded-xl border border-border overflow-hidden`}
              >
                {/* Header */}
                <div className={`p-4 ${gradient}`}>
                  <div className="flex items-center gap-2">
                    <span className={`font-bold text-lg bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                      {from}
                    </span>
                    <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    <span className={`font-bold text-lg bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                      {to}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 bg-surface">
                  {/* Overlap Time */}
                  <div className="mb-4">
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">
                      Overlap Window
                    </p>
                    {hasOverlap ? (
                      <p className="text-xl font-bold text-text-primary">
                        {window.startTime} – {window.endTime}
                      </p>
                    ) : (
                      <p className="text-lg font-medium text-text-muted">No clean window</p>
                    )}
                    <p className="text-sm text-text-secondary mt-1">
                      {window?.description || "Minimal overlap – use sparingly"}
                    </p>
                  </div>

                  {/* Visual Bar */}
                  <div className="mb-4">
                    <div className="h-3 bg-surface-light rounded-full overflow-hidden">
                      {hasOverlap && (
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${color}`}
                          style={{
                            width: from === "APAC" && to === "AMER" ? "20%" : "60%",
                            marginLeft: from === "APAC" && to === "AMER" ? "70%" : "20%",
                          }}
                        />
                      )}
                    </div>
                  </div>

                  {/* Scheduled Handovers */}
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-2">
                      Scheduled Handovers ({windowHandovers.length})
                    </p>
                    {windowHandovers.length === 0 ? (
                      <p className="text-sm text-text-muted py-2">No handovers scheduled</p>
                    ) : (
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {windowHandovers.slice(0, 3).map((handover) => {
                          const tsm = handover.tsmInChargeId
                            ? getUserById(handover.tsmInChargeId)
                            : null;
                          return (
                            <div
                              key={handover.id}
                              className="p-2 bg-surface-light rounded-lg"
                            >
                              <p className="text-sm font-medium text-text-primary">
                                {handover.title}
                              </p>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-xs text-text-muted">
                                  {formatTime(handover.start)} - {formatTime(handover.end)}
                                </span>
                                {tsm && (
                                  <span className="text-xs text-text-secondary">
                                    TSM: {tsm.name}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* All Handovers List */}
        <div className="bg-surface rounded-xl border border-border p-5">
          <h3 className="font-semibold text-text-primary mb-4">All Scheduled Handovers</h3>
          
          {handovers.length === 0 ? (
            <p className="text-text-muted py-4 text-center">No handovers scheduled</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase">
                      Title
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase">
                      Route
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase">
                      Time
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase">
                      TSM In Charge
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {handovers.map((handover) => {
                    const tsm = handover.tsmInChargeId
                      ? getUserById(handover.tsmInChargeId)
                      : null;
                    const date = new Date(handover.start);

                    return (
                      <tr key={handover.id} className="table-row">
                        <td className="px-4 py-3">
                          <span className="text-sm text-text-primary">{handover.title}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Badge variant={handover.fromRegion?.toLowerCase() as any} size="sm">
                              {handover.fromRegion}
                            </Badge>
                            <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                            <Badge variant={handover.toRegion?.toLowerCase() as any} size="sm">
                              {handover.toRegion}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div>
                            <p className="text-sm text-text-primary">
                              {date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                            </p>
                            <p className="text-xs text-text-muted">
                              {formatTime(handover.start)} - {formatTime(handover.end)}
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {tsm ? (
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-medium text-amber-400">
                                {tsm.avatarInitials}
                              </div>
                              <span className="text-sm text-text-secondary">{tsm.name}</span>
                            </div>
                          ) : (
                            <span className="text-sm text-text-muted">Unassigned</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


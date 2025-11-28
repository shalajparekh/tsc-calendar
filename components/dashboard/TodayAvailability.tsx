"use client";

import React from "react";
import { useShifts } from "@/context/ShiftContext";
import { useUsers } from "@/context/UserContext";
import { Badge, getRegionBadgeVariant } from "@/components/ui/Badge";
import { Region, ShiftType } from "@/types";

const shiftColors: Record<ShiftType, { bg: string; text: string }> = {
  Early: { bg: "bg-amber-500/10", text: "text-amber-400" },
  Mid: { bg: "bg-blue-500/10", text: "text-blue-400" },
  Late: { bg: "bg-purple-500/10", text: "text-purple-400" },
};

export function TodayAvailability() {
  const { getAvailableUsers, getUserShiftForDate } = useShifts();
  const { users } = useUsers();
  const today = new Date().toISOString().split("T")[0];

  const regions: Region[] = ["APAC", "EMEA", "AMER"];

  return (
    <div className="bg-surface rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text-primary">Today&apos;s Team Availability</h3>
        <span className="text-xs text-text-muted">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {regions.map((region) => {
          const { available, onLeave } = getAvailableUsers(today, region, undefined, users);
          const colorMap = {
            APAC: { border: "border-apac/30", headerBg: "bg-apac/10", headerText: "text-apac" },
            EMEA: { border: "border-emea/30", headerBg: "bg-emea/10", headerText: "text-emea" },
            AMER: { border: "border-amer/30", headerBg: "bg-amer/10", headerText: "text-amer" },
          };
          const colors = colorMap[region];

          // Group available users by shift
          const byShift: Record<ShiftType | "Unassigned", typeof available> = {
            Early: [],
            Mid: [],
            Late: [],
            Unassigned: [],
          };

          available.forEach((user) => {
            const shift = getUserShiftForDate(user.id, today);
            if (shift) {
              byShift[shift.shift].push(user);
            } else {
              byShift.Unassigned.push(user);
            }
          });

          return (
            <div key={region} className={`rounded-xl border ${colors.border} overflow-hidden`}>
              {/* Header */}
              <div className={`px-4 py-3 ${colors.headerBg} border-b ${colors.border}`}>
                <div className="flex items-center justify-between">
                  <span className={`font-semibold ${colors.headerText}`}>{region}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-green-400">{available.length} available</span>
                    {onLeave.length > 0 && (
                      <span className="text-xs text-red-400">{onLeave.length} on leave</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-3 space-y-3 max-h-64 overflow-y-auto">
                {/* By Shift */}
                {(["Early", "Mid", "Late"] as ShiftType[]).map((shift) => {
                  const users = byShift[shift];
                  if (users.length === 0) return null;

                  const shiftColor = shiftColors[shift];

                  return (
                    <div key={shift}>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`px-2 py-0.5 rounded text-xs ${shiftColor.bg} ${shiftColor.text}`}
                        >
                          {shift}
                        </span>
                        <span className="text-xs text-text-muted">{users.length}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {users.map((user) => (
                          <span
                            key={user.id}
                            className="px-2 py-1 bg-surface-light rounded text-xs text-text-secondary"
                            title={`${user.name} (${user.role})`}
                          >
                            {user.avatarInitials}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {/* Unassigned */}
                {byShift.Unassigned.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-xs bg-surface-light text-text-muted">
                        No Shift
                      </span>
                      <span className="text-xs text-text-muted">{byShift.Unassigned.length}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {byShift.Unassigned.map((user) => (
                        <span
                          key={user.id}
                          className="px-2 py-1 bg-surface-light rounded text-xs text-text-muted"
                          title={`${user.name} (${user.role})`}
                        >
                          {user.avatarInitials}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* On Leave */}
                {onLeave.length > 0 && (
                  <div className="pt-2 border-t border-border">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-xs bg-red-500/10 text-red-400">
                        On Leave
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {onLeave.map((user) => (
                        <span
                          key={user.id}
                          className="px-2 py-1 bg-red-500/10 rounded text-xs text-red-400"
                          title={`${user.name} (${user.role})`}
                        >
                          {user.avatarInitials}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {available.length === 0 && onLeave.length === 0 && (
                  <p className="text-xs text-text-muted text-center py-2">
                    No TSEs/TSMs assigned
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


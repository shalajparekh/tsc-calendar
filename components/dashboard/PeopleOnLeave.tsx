"use client";

import React from "react";
import { useShifts } from "@/context/ShiftContext";
import { useUsers } from "@/context/UserContext";
import { getSquadById } from "@/data/mock-squads";
import { Badge, getRegionBadgeVariant } from "@/components/ui/Badge";
import { format } from "date-fns";

export function PeopleOnLeave() {
  const { getLeavesForDate, leaves } = useShifts();
  const { users, getUserById } = useUsers();
  const today = new Date().toISOString().split("T")[0];
  const todayLeaves = getLeavesForDate(today, undefined, users);

  // Also get upcoming leaves for the next 7 days
  const upcomingLeaves = leaves
    .filter((leave) => {
      const startDate = leave.startDate;
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 7);
      return (
        leave.status === "Approved" &&
        startDate > today &&
        startDate <= nextWeek.toISOString().split("T")[0]
      );
    })
    .slice(0, 3);

  return (
    <div className="bg-surface rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text-primary">People on Leave</h3>
        <span className="text-xs px-2 py-1 bg-red-500/10 text-red-400 rounded-full">
          {todayLeaves.length} today
        </span>
      </div>

      {/* Today's Leaves */}
      {todayLeaves.length === 0 ? (
        <p className="text-sm text-text-muted py-4 text-center">
          No one is on leave today
        </p>
      ) : (
        <div className="space-y-3">
          {todayLeaves.map((leave) => {
            const user = getUserById(leave.userId);
            if (!user) return null;

            return (
              <div
                key={leave.id}
                className="flex items-center justify-between p-3 bg-red-500/5 border border-red-500/20 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-sm font-medium text-red-400">
                    {user.avatarInitials || "?"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {user.name}
                    </p>
                    <p className="text-xs text-text-muted">
                      {user.role} · {leave.type}
                    </p>
                  </div>
                </div>
                <Badge variant={getRegionBadgeVariant(user.region)} size="sm">
                  {user.region}
                </Badge>
              </div>
            );
          })}
        </div>
      )}

      {/* Upcoming Leaves */}
      {upcomingLeaves.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">
            Upcoming Leaves
          </p>
          <div className="space-y-2">
            {upcomingLeaves.map((leave) => {
              const user = getUserById(leave.userId);
              if (!user) return null;

              return (
                <div
                  key={leave.id}
                  className="flex items-center justify-between p-2 bg-surface-light rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-text-primary">
                      {user.name}
                    </span>
                    <Badge variant={getRegionBadgeVariant(user.region)} size="sm">
                      {user.region}
                    </Badge>
                  </div>
                  <span className="text-xs text-text-muted">
                    {format(new Date(leave.startDate), "MMM d")}
                    {leave.startDate !== leave.endDate && (
                      <> - {format(new Date(leave.endDate), "MMM d")}</>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

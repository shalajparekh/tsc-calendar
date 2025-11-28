"use client";

import React from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { TodayHandovers } from "@/components/dashboard/TodayHandovers";
import { PeopleOnLeave } from "@/components/dashboard/PeopleOnLeave";
import { MiniCalendar } from "@/components/dashboard/MiniCalendar";
import { TodayAvailability } from "@/components/dashboard/TodayAvailability";
import { useCalendar } from "@/context/CalendarContext";
import { useShifts } from "@/context/ShiftContext";
import { useUsers } from "@/context/UserContext";
import { Region } from "@/types";

export default function Home() {
  const { getEventCountByRegion, events, getTodayHandovers, getTodayLeaves } = useCalendar();
  const { getAvailableUsers } = useShifts();
  const { users } = useUsers();
  const regionCounts = getEventCountByRegion();
  const todayHandovers = getTodayHandovers();
  const todayLeaves = getTodayLeaves();
  
  const today = new Date().toISOString().split("T")[0];
  const apacAvailability = getAvailableUsers(today, "APAC", undefined, users);
  const emeaAvailability = getAvailableUsers(today, "EMEA", undefined, users);
  const amerAvailability = getAvailableUsers(today, "AMER", undefined, users);
  const totalOnLeave = apacAvailability.onLeave.length + emeaAvailability.onLeave.length + amerAvailability.onLeave.length;

  const stats = [
    {
      label: "Total Events",
      value: events.length,
      color: "text-text-primary",
      bgColor: "bg-surface-light",
    },
    {
      label: "APAC Available",
      value: apacAvailability.available.length,
      color: "text-apac",
      bgColor: "bg-apac/10",
    },
    {
      label: "EMEA Available",
      value: emeaAvailability.available.length,
      color: "text-emea",
      bgColor: "bg-emea/10",
    },
    {
      label: "AMER Available",
      value: amerAvailability.available.length,
      color: "text-amer",
      bgColor: "bg-amer/10",
    },
    {
      label: "Today's Handovers",
      value: todayHandovers.length,
      color: "text-amber-400",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "On Leave Today",
      value: totalOnLeave,
      color: "text-red-400",
      bgColor: "bg-red-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <TopHeader
        title="Dashboard"
        subtitle="Overview of your global team calendar and today's activities."
      />

      <div className="p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-6 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border border-border ${stat.bgColor}`}
            >
              <p className="text-xs text-text-muted font-medium">{stat.label}</p>
              <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Today's Handovers */}
          <TodayHandovers />

          {/* People on Leave */}
          <PeopleOnLeave />
        </div>

        {/* Availability Section */}
        <div className="mt-6">
          <TodayAvailability />
        </div>

        {/* Upcoming Events */}
        <div className="mt-6">
          <MiniCalendar />
        </div>

        {/* Region Summary */}
        <div className="mt-6 bg-surface rounded-xl border border-border p-5">
          <h3 className="font-semibold text-text-primary mb-4">Region Summary</h3>
          <div className="grid grid-cols-3 gap-6">
            {(["APAC", "EMEA", "AMER"] as Region[]).map((region) => {
              const regionEvents = events.filter((e) => e.region === region);
              const handovers = regionEvents.filter((e) => e.type === "Handover");
              const leaves = regionEvents.filter((e) => e.type === "Leave");
              const meetings = regionEvents.filter((e) => e.type === "Meeting");

              const colorMap = {
                APAC: { bg: "bg-apac/10", border: "border-apac/30", text: "text-apac" },
                EMEA: { bg: "bg-emea/10", border: "border-emea/30", text: "text-emea" },
                AMER: { bg: "bg-amer/10", border: "border-amer/30", text: "text-amer" },
              };

              const colors = colorMap[region];

              return (
                <div
                  key={region}
                  className={`p-4 rounded-xl border ${colors.border} ${colors.bg}`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-lg font-bold ${colors.text}`}>{region}</span>
                    <span className="text-sm text-text-muted">
                      ({regionEvents.length} events)
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Meetings</span>
                      <span className="text-text-primary font-medium">{meetings.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Handovers</span>
                      <span className="text-amber-400 font-medium">{handovers.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Leaves</span>
                      <span className="text-purple-400 font-medium">{leaves.length}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

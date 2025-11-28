"use client";

import React from "react";
import { CalendarEvent, Region } from "@/types";
import { formatTime } from "@/lib/date-utils";
import { useUsers } from "@/context/UserContext";
import { getSquadById } from "@/data/mock-squads";

interface EventCardProps {
  event: CalendarEvent;
  onClick?: () => void;
  compact?: boolean;
}

const regionColors: Record<Region, { border: string; bg: string; text: string }> = {
  APAC: {
    border: "border-l-apac",
    bg: "bg-apac/10",
    text: "text-apac",
  },
  EMEA: {
    border: "border-l-emea",
    bg: "bg-emea/10",
    text: "text-emea",
  },
  AMER: {
    border: "border-l-amer",
    bg: "bg-amer/10",
    text: "text-amer",
  },
};

const eventTypeColors: Record<string, { bg: string; text: string }> = {
  Leave: { bg: "bg-purple-500/10", text: "text-purple-400" },
  Handover: { bg: "bg-amber-500/10", text: "text-amber-400" },
  Meeting: { bg: "bg-blue-500/10", text: "text-blue-400" },
  Training: { bg: "bg-green-500/10", text: "text-green-400" },
};

export function EventCard({ event, onClick, compact = false }: EventCardProps) {
  const { getUserById } = useUsers();
  const colors = regionColors[event.region];
  const typeColors = eventTypeColors[event.type] || eventTypeColors.Meeting;
  const user = event.userId ? getUserById(event.userId) : null;
  const squad = event.squadId ? getSquadById(event.squadId) : null;
  const tsmInCharge = event.tsmInChargeId ? getUserById(event.tsmInChargeId) : null;

  const startTime = formatTime(event.start);
  const endTime = formatTime(event.end);

  if (compact) {
    return (
      <div
        onClick={onClick}
        className={`event-card p-2 rounded-lg border-l-2 ${colors.border} ${colors.bg} cursor-pointer hover:opacity-90 transition-all`}
      >
        <p className={`text-xs font-medium ${colors.text} truncate`}>{event.title}</p>
        <p className="text-[10px] text-text-muted mt-0.5">
          {startTime}–{endTime}
        </p>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`event-card p-3 rounded-lg border-l-4 ${colors.border} bg-surface-light cursor-pointer hover:bg-surface-lighter transition-all`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h4 className={`font-semibold text-sm ${colors.text}`}>{event.title}</h4>
        <span className={`text-[10px] px-1.5 py-0.5 rounded ${typeColors.bg} ${typeColors.text}`}>
          {event.type}
        </span>
      </div>

      {/* Details */}
      <div className="mt-2 space-y-1">
        {/* Squad info */}
        {squad && (
          <p className="text-xs text-text-secondary">
            {squad.region} · {squad.name}
          </p>
        )}

        {/* Time */}
        <p className="text-xs text-text-muted">
          {startTime}–{endTime}
        </p>

        {/* User info for Leave events */}
        {event.type === "Leave" && user && (
          <p className="text-xs text-text-secondary flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            {user.name}
          </p>
        )}

        {/* Handover info */}
        {event.type === "Handover" && (
          <div className="mt-1 pt-1 border-t border-border">
            <p className="text-xs text-amber-400 flex items-center gap-1">
              <span className="font-medium">{event.fromRegion}</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <span className="font-medium">{event.toRegion}</span>
            </p>
            {tsmInCharge && (
              <p className="text-[10px] text-text-muted mt-0.5">
                TSM: {tsmInCharge.name}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}


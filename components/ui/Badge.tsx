"use client";

import React from "react";
import { Region, EventType } from "@/types";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "apac" | "emea" | "amer" | "leave" | "handover" | "meeting" | "training";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  size = "md",
  className = "",
}: BadgeProps) {
  const variants = {
    default: "bg-surface-light text-text-secondary border-border",
    apac: "bg-apac-bg text-apac border-apac/30",
    emea: "bg-emea-bg text-emea border-emea/30",
    amer: "bg-amer-bg text-amer border-amer/30",
    leave: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    handover: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    meeting: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    training: "bg-green-500/10 text-green-400 border-green-500/30",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}

// Helper to get badge variant from region
export function getRegionBadgeVariant(region: Region): BadgeProps["variant"] {
  const regionMap: Record<Region, BadgeProps["variant"]> = {
    APAC: "apac",
    EMEA: "emea",
    AMER: "amer",
  };
  return regionMap[region];
}

// Helper to get badge variant from event type
export function getEventBadgeVariant(type: EventType): BadgeProps["variant"] {
  const typeMap: Record<EventType, BadgeProps["variant"]> = {
    Leave: "leave",
    Handover: "handover",
    Meeting: "meeting",
    Training: "training",
  };
  return typeMap[type];
}


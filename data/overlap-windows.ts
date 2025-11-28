import { OverlapWindow } from "@/types";

// Pre-defined overlap windows between regions
// Times are in IST (Asia/Kolkata) as reference
export const overlapWindows: OverlapWindow[] = [
  {
    fromRegion: "APAC",
    toRegion: "EMEA",
    startTime: "12:30",
    endTime: "15:30",
    description: "Ideal for L2 sync & incident review",
    timezone: "Asia/Kolkata",
  },
  {
    fromRegion: "EMEA",
    toRegion: "AMER",
    startTime: "16:00",
    endTime: "19:00",
    description: "Good for escalations handoff",
    timezone: "Asia/Kolkata",
  },
  {
    fromRegion: "APAC",
    toRegion: "AMER",
    startTime: "00:00",
    endTime: "00:00", // No clean window
    description: "Minimal overlap – use sparingly",
    timezone: "Asia/Kolkata",
  },
];

export const getOverlapWindow = (
  fromRegion: string,
  toRegion: string
): OverlapWindow | undefined => {
  return overlapWindows.find(
    (window) =>
      (window.fromRegion === fromRegion && window.toRegion === toRegion) ||
      (window.fromRegion === toRegion && window.toRegion === fromRegion)
  );
};

export const hasCleanOverlap = (fromRegion: string, toRegion: string): boolean => {
  const window = getOverlapWindow(fromRegion, toRegion);
  if (!window) return false;
  return window.startTime !== "00:00" || window.endTime !== "00:00";
};


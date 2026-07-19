import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case "low":
      return "text-green-400";
    case "moderate":
    case "medium":
      return "text-yellow-400";
    case "high":
      return "text-orange-400";
    case "very high":
    case "critical":
      return "text-red-400";
    default:
      return "text-gray-400";
  }
}

export function getDensityColor(density: number): string {
  if (density < 30) return "#22c55e";
  if (density < 55) return "#eab308";
  if (density < 75) return "#f97316";
  return "#ef4444";
}

export function getAlertSeverityStyles(severity: string) {
  switch (severity) {
    case "critical":
      return {
        bg: "bg-red-500/10",
        border: "border-red-500/30",
        text: "text-red-400",
        badge: "bg-red-500/20 text-red-300",
        dot: "bg-red-500",
      };
    case "high":
      return {
        bg: "bg-orange-500/10",
        border: "border-orange-500/30",
        text: "text-orange-400",
        badge: "bg-orange-500/20 text-orange-300",
        dot: "bg-orange-500",
      };
    case "medium":
      return {
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        text: "text-yellow-400",
        badge: "bg-yellow-500/20 text-yellow-300",
        dot: "bg-yellow-500",
      };
    default:
      return {
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        text: "text-blue-400",
        badge: "bg-blue-500/20 text-blue-300",
        dot: "bg-blue-500",
      };
  }
}

"use client";
import { useProfiles } from "@/lib/useProfiles";

/**
 * Dashboard title, wired to the active child profile (plan §5): greets
 * the child whose profile this device is on. Falls back to a plain
 * greeting while profiles load, for guests, and when the account's
 * original profile has no name set yet.
 */
export default function DashboardGreeting() {
  const { data } = useProfiles();
  const active = data?.profiles.find((p) => p.id === data.activeId);
  const name = active?.name?.trim();
  return <>Good morning{name ? `, ${name}` : ""} 🍁</>;
}

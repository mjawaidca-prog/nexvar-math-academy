"use client";
import { useSyncExternalStore } from "react";

/**
 * True when the site is running inside the native store shell (Stage 2).
 * The shell appends "NexvarMathApp" to the WebView user agent. Inside the
 * shell, web (Stripe) purchase and billing-management entry points hide
 * themselves (App Review 3.1.1 / Play payments policy); the only purchase
 * path is the native in-app-purchase paywall, opened through the WebView
 * bridge (lib/iapBridge.ts). Defaults to false during SSR and the first
 * paint, then resolves from the user agent.
 *
 * The user agent is an external, session-constant value, so it is read
 * through useSyncExternalStore (the React 19 pattern for browser facts)
 * rather than state set from an effect.
 */
function subscribeNoop(): () => void {
  return () => {};
}

function getUserAgent(): string {
  return window.navigator.userAgent;
}

function getServerUserAgent(): string {
  return "";
}

export function useInAppShell(): boolean {
  const ua = useSyncExternalStore(subscribeNoop, getUserAgent, getServerUserAgent);
  return ua.includes("NexvarMathApp");
}

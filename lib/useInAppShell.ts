"use client";
import { useEffect, useState } from "react";

/**
 * True when the site is running inside the native store shell (Stage 2).
 * The shell appends "NexvarMathApp" to the WebView user agent. Store apps
 * are sign-in only — subscriptions are sold on the open web — so purchase
 * and billing-management entry points hide themselves when this is true
 * (App Review 3.1.1 / Play payments policy). Defaults to false during SSR
 * and the first paint, then resolves after mount.
 */
export function useInAppShell(): boolean {
  const [inShell, setInShell] = useState(false);
  useEffect(() => {
    setInShell(window.navigator.userAgent.includes("NexvarMathApp"));
  }, []);
  return inShell;
}

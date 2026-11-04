"use client";
import { useEffect, useState } from "react";
import type { ProgressSummary } from "./progress";

export type ProgressData = ProgressSummary;

/**
 * Fetches /api/progress once on mount. Returns null while loading, when the
 * database is not configured, or on any failure — callers fall back to their
 * mocked / position-based display in that case.
 */
export function useProgress(): ProgressData | null {
  const [data, setData] = useState<ProgressData | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/progress")
      .then((r) => r.json())
      .then((json) => {
        if (live && json && json.ok === true) setData(json as ProgressData);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  return data;
}

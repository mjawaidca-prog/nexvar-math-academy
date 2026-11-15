"use client";
import { useEffect, useState } from "react";
import type { AccessState, Plan } from "./access";

export interface ProfileViewData {
  id: string;
  name: string | null;
  grade: number;
  /** "Alberta" | "BC" | "United States" (province machinery, lib/provinces.ts). */
  province: string;
  xp: number;
  locked: boolean;
}

export interface ProfilesData {
  ok: true;
  signedIn: boolean;
  state: AccessState | "guest";
  plan: Plan | null;
  /** Profiles that may record new work; null for guests. */
  allowance: number | null;
  /** Profiles the account may create in total; null for guests. */
  creationCap: number | null;
  profiles: ProfileViewData[];
  activeId: string;
}

/**
 * Reads GET /api/profiles once on mount. `settled` becomes true when the
 * fetch finishes either way; `data` is null when the API is unavailable
 * (callers fail open for display — the API is the enforcement point).
 */
export function useProfiles(): { settled: boolean; data: ProfilesData | null } {
  const [state, setState] = useState<{ settled: boolean; data: ProfilesData | null }>({
    settled: false,
    data: null,
  });

  useEffect(() => {
    let live = true;
    fetch("/api/profiles")
      .then((r) => r.json())
      .then((json) => {
        if (live) {
          setState({
            settled: true,
            data: json && json.ok === true ? (json as ProfilesData) : null,
          });
        }
      })
      .catch(() => {
        if (live) setState({ settled: true, data: null });
      });
    return () => {
      live = false;
    };
  }, []);

  return state;
}

/** Display name for a profile: its set name, else a neutral fallback. */
export function profileDisplayName(p: ProfileViewData): string {
  return p.name?.trim() ? p.name : "Student";
}

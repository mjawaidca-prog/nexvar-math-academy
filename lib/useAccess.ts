"use client";
import { useEffect, useState } from "react";
import type { AccessInfo } from "./access";

/**
 * Reads the `access` block from GET /api/progress once on mount.
 * `settled` becomes true when the fetch finishes either way; `access` is
 * null when the API is unavailable (callers fail open for display — the
 * API itself is the enforcement point).
 */
type AccessCheck = { settled: boolean; access: AccessInfo | null; studentId: string | null };

export function useAccess(): AccessCheck {
  const [state, setState] = useState<AccessCheck>({
    settled: false,
    access: null,
    studentId: null,
  });

  useEffect(() => {
    let live = true;
    fetch("/api/progress")
      .then((r) => r.json())
      .then((json) => {
        if (live) {
          setState({
            settled: true,
            access: json?.ok === true ? (json.access ?? null) : null,
            studentId: json?.ok === true && typeof json.studentId === "string" ? json.studentId : null,
          });
        }
      })
      .catch(() => {
        if (live) setState({ settled: true, access: null, studentId: null });
      });
    return () => {
      live = false;
    };
  }, []);

  return state;
}

"use client";
import { useEffect, useState } from "react";
import type { AccessInfo } from "./access";

/**
 * Reads the `access` block from GET /api/progress once on mount.
 * `settled` becomes true when the fetch finishes either way; `access` is
 * null when the API is unavailable (callers fail open for display — the
 * API itself is the enforcement point).
 */
export function useAccess(): { settled: boolean; access: AccessInfo | null } {
  const [state, setState] = useState<{ settled: boolean; access: AccessInfo | null }>({
    settled: false,
    access: null,
  });

  useEffect(() => {
    let live = true;
    fetch("/api/progress")
      .then((r) => r.json())
      .then((json) => {
        if (live) {
          setState({
            settled: true,
            access: json && json.ok === true ? (json.access ?? null) : null,
          });
        }
      })
      .catch(() => {
        if (live) setState({ settled: true, access: null });
      });
    return () => {
      live = false;
    };
  }, []);

  return state;
}

"use client";
import { useEffect, useState } from "react";
import type { EarnedCertificate } from "./certificates";

export interface CertificatesData {
  ok: true;
  student: { name: string; grade: number };
  certificates: EarnedCertificate[];
}

/**
 * Reads GET /api/certificates once on mount. `settled` becomes true when
 * the fetch finishes either way; `data` is null when the API is
 * unavailable (callers show their empty / failed state — the API itself
 * is the source of truth for what was earned).
 */
export function useCertificates(): {
  settled: boolean;
  data: CertificatesData | null;
} {
  const [state, setState] = useState<{
    settled: boolean;
    data: CertificatesData | null;
  }>({ settled: false, data: null });

  useEffect(() => {
    let live = true;
    fetch("/api/certificates")
      .then((r) => r.json())
      .then((json) => {
        if (live) {
          setState({
            settled: true,
            data: json && json.ok === true ? (json as CertificatesData) : null,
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

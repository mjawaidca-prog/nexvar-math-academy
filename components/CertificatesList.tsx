"use client";
import Link from "next/link";
import { useCertificates } from "@/lib/useCertificates";

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * The earned-certificates list for the ACTIVE child profile (the API
 * resolves the profile from the same context as every other page, so
 * switching profiles changes the list). Data comes from
 * GET /api/certificates; see lib/certificates.ts for the earning rule.
 */
export default function CertificatesList() {
  const { settled, data } = useCertificates();

  if (!settled) {
    return <p className="text-ink3 font-semibold">Loading certificates…</p>;
  }

  const certs = data?.certificates ?? [];
  if (certs.length === 0) {
    return (
      <section className="bg-white border border-line rounded-[20px] p-8 max-w-[760px]">
        <div className="text-[34px]">🏅</div>
        <h3 className="font-display font-bold text-[20px] mt-3">
          No certificates yet — the fridge is waiting
        </h3>
        <p className="text-ink2 text-[14.5px] leading-relaxed mt-2 max-w-[560px]">
          Master a unit to earn your first certificate. When{" "}
          {data?.student.name ?? "your child"} passes a unit quiz — Quiz A
          or Quiz B — a printable certificate for that unit appears here,
          with their name on it.
        </p>
        <Link
          href="/grades"
          className="inline-block mt-5 bg-maple text-white font-bold px-5 py-2.5 rounded-[11px] text-[14px]"
        >
          Browse grades →
        </Link>
      </section>
    );
  }

  return (
    <div>
      <p className="text-ink2 text-[14.5px] font-semibold mb-4">
        {certs.length} certificate{certs.length === 1 ? "" : "s"} earned by{" "}
        {data?.student.name ?? "your child"} — pick one to print it.
      </p>
      <div className="grid gap-3.5 md:grid-cols-2">
        {certs.map((c) => (
          <div
            key={c.unitSlug}
            className="bg-white border border-line rounded-[16px] px-5 py-4 flex items-start justify-between gap-4"
          >
            <div>
              <div className="font-display font-bold text-[16px]">
                🏅 {c.unitSlug.toUpperCase()} · {c.unitTitle}
              </div>
              <div className="text-ink3 text-[13px] font-semibold mt-0.5">
                {c.gradeLabel} · Earned {fmtDate(c.earnedAt)} · Quiz {c.form}{" "}
                passed with {c.scorePct}%
              </div>
            </div>
            <Link
              href={`/certificates/${c.unitSlug}`}
              className="shrink-0 bg-maple-soft text-maple font-bold text-[13.5px] px-3.5 py-2 rounded-[10px]"
            >
              Print →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

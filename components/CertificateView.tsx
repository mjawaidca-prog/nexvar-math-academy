"use client";
import Link from "next/link";
import MapleLeafMark from "./MapleLeafMark";
import PrintButton from "./PrintButton";
import { useCertificates } from "@/lib/useCertificates";

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * One unit's certificate page. INTEGRITY: the certificate renders only
 * when GET /api/certificates (the active profile's own record) contains
 * an earned certificate for this unit — the same data path as the
 * /certificates list. Anything else shows the not-yet-earned state.
 */
export default function CertificateView({
  unitSlug,
  unitTitle,
  gradeLabel,
  quizHref,
}: {
  unitSlug: string;
  unitTitle: string;
  gradeLabel: string;
  quizHref: string;
}) {
  const { settled, data } = useCertificates();

  if (!settled) {
    return (
      <p className="text-ink3 font-semibold max-w-[1020px] mx-auto">
        Loading certificate…
      </p>
    );
  }

  if (!data) {
    return (
      <div className="max-w-[760px] mx-auto bg-white border border-line rounded-[20px] p-8">
        <h1 className="font-display font-bold text-[20px]">
          This certificate could not be loaded
        </h1>
        <p className="text-ink2 text-[14.5px] mt-2">
          Please try again in a moment.{" "}
          <Link href="/certificates" className="text-maple-deep underline">
            Back to Certificates
          </Link>
        </p>
      </div>
    );
  }

  const cert = data.certificates.find((c) => c.unitSlug === unitSlug);

  if (!cert) {
    return (
      <div className="max-w-[760px] mx-auto bg-white border border-line rounded-[20px] p-8">
        <div className="text-[34px]">🔒</div>
        <h1 className="font-display font-bold text-[22px] mt-3">
          Not yet earned
        </h1>
        <p className="text-ink2 text-[14.5px] leading-relaxed mt-2">
          {data.student.name} hasn&rsquo;t mastered{" "}
          <strong>
            {gradeLabel} · {unitTitle}
          </strong>{" "}
          yet. This certificate unlocks as soon as they pass the unit quiz —
          then it will appear here with their name on it, ready to print.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <Link
            href={quizHref}
            className="bg-maple text-white font-bold px-5 py-2.5 rounded-[11px] text-[14px]"
          >
            Take the unit quiz →
          </Link>
          <Link
            href="/certificates"
            className="font-bold text-[14px] border border-line px-5 py-2.5 rounded-[11px] bg-white"
          >
            ← All certificates
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1020px] mx-auto">
      <div className="flex items-start justify-between gap-4 print:hidden mb-6">
        <Link
          href="/certificates"
          className="font-bold text-[13.5px] border border-line px-4 py-2 rounded-[10px] bg-white"
        >
          ← All certificates
        </Link>
        <PrintButton label="Print this certificate" />
      </div>

      <style>{`@page { size: landscape; margin: 8mm; }`}</style>
      <div
        className="bg-white rounded-[16px] p-[10px] shadow-[0_18px_50px_rgba(42,37,32,0.13)] print:shadow-none"
        style={{
          printColorAdjust: "exact",
          WebkitPrintColorAdjust: "exact",
        }}
      >
        <div className="border-[3px] border-maple rounded-[10px] p-[6px]">
          <div className="border border-gold rounded-[6px] px-6 py-9 sm:px-12 sm:py-11 text-center text-ink">
            <div className="flex items-center justify-center gap-2.5">
              <MapleLeafMark size={30} />
              <span className="font-display font-extrabold text-[19px] tracking-[0.08em] uppercase">
                Nexvar Math <span className="text-maple">Academy</span>
              </span>
            </div>
            <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink3 mt-1.5">
              math.nexvarlab.com · Alberta, Canada
            </div>

            <h1 className="font-display font-extrabold text-maple text-[42px] leading-tight mt-7">
              Certificate of Mastery
            </h1>
            <div className="flex items-center justify-center gap-3 mt-3">
              <span className="inline-block w-16 border-t-2 border-gold" />
              <MapleLeafMark size={16} color="#E0A23C" />
              <span className="inline-block w-16 border-t-2 border-gold" />
            </div>

            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-ink3 mt-7">
              This certificate is proudly presented to
            </p>
            <div className="font-display font-extrabold text-[46px] leading-tight mt-2">
              {data.student.name}
            </div>
            <p className="text-[16px] font-semibold text-ink2 mt-2">
              has mastered
            </p>
            <div className="font-display font-bold text-[27px] leading-snug mt-1.5">
              {gradeLabel} · {unitTitle}
            </div>
            {cert.badge ? (
              <div className="inline-block mt-4 bg-gold-soft text-ink font-bold text-[13.5px] px-4 py-1.5 rounded-full">
                🏅 Badge earned: {cert.badge}
              </div>
            ) : null}

            <p className="text-[12px] text-ink3 font-medium mt-7">
              Alberta curriculum outcome {cert.outcome} · Unit{" "}
              {unitSlug.toUpperCase()} · Quiz {cert.form} passed with{" "}
              {cert.scorePct}%
            </p>

            <div className="flex items-end justify-between gap-8 mt-10 text-left">
              <div>
                <div className="font-display font-bold text-[17px]">
                  {fmtDate(cert.earnedAt)}
                </div>
                <div className="border-t border-line3 mt-1 pt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink3">
                  Date earned
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-[24px] italic text-ink"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  Nexvar Learning Team
                </div>
                <div className="border-t border-line3 mt-1 pt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink3">
                  Nexvar Learning Team
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-ink3 text-[13px] font-medium mt-6 print:hidden">
        Tip: in the print dialog, choose “Save as PDF” or print in colour
        on a single sheet — the certificate is laid out for landscape.
      </p>
    </div>
  );
}

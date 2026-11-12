import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import CertificatesList from "@/components/CertificatesList";

export const metadata: Metadata = {
  title: "Mastery Certificates — Nexvar Math Academy",
  description:
    "Printable mastery certificates for every unit quiz your child has passed at Nexvar Math Academy — one per unit, with their name on it, ready for the fridge.",
};

/**
 * Mastery certificates index (upgrade plan follow-on): every earned
 * certificate for the ACTIVE child profile. Earning rule: a passing
 * unit quiz result (Quiz A or B) — see lib/certificates.ts.
 */
export default function CertificatesPage() {
  return (
    <AppShell title="Certificates">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          Mastery certificates
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          Every time your child passes a unit quiz, they earn a certificate
          for that unit — their name, the unit, and the day they mastered
          it. Print it for the fridge: it is the same celebration the
          academy shows online, on paper.
        </p>
      </div>
      <CertificatesList />
    </AppShell>
  );
}

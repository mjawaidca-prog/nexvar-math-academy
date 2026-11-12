import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CertificateView from "@/components/CertificateView";
import {
  CURRICULUM,
  gradeLabelOfUnit,
  quizHref,
  unitOf,
} from "@/lib/curriculum";

export function generateStaticParams() {
  return CURRICULUM.flatMap((g) =>
    g.units.map((u) => ({ unitSlug: u.unitId }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ unitSlug: string }>;
}): Promise<Metadata> {
  const { unitSlug } = await params;
  const unit = unitOf(unitSlug);
  return {
    title: unit
      ? `Certificate — ${unit.title} | Nexvar Math Academy`
      : "Certificate | Nexvar Math Academy",
  };
}

/**
 * One unit's printable mastery certificate (standalone print page, the
 * worksheets/report pattern). Unit facts resolve server-side from the
 * curriculum registry; whether the ACTIVE profile actually earned this
 * unit is verified client-side against GET /api/certificates — an
 * unearned unit never renders a certificate (see CertificateView).
 */
export default async function CertificatePage({
  params,
}: {
  params: Promise<{ unitSlug: string }>;
}) {
  const { unitSlug } = await params;
  const unit = unitOf(unitSlug);
  if (!unit) notFound();

  return (
    <main className="min-h-screen bg-cream px-5 py-8 print:bg-white print:px-0 print:py-0">
      <CertificateView
        unitSlug={unitSlug}
        unitTitle={unit.title}
        gradeLabel={gradeLabelOfUnit(unitSlug) ?? ""}
        quizHref={quizHref(unitSlug, "A")}
      />
    </main>
  );
}

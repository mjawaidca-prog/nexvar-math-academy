"use client";
import Link from "next/link";
import { useProfiles, profileDisplayName } from "@/lib/useProfiles";

/**
 * Dashboard card shown only when the ACTIVE child profile is on the
 * US path (US-0 machinery): points the family at the US catalogue.
 * Mirrors BcDashboardLink — renders nothing for other regions,
 * guests, or while loading. (No profile can select the United States
 * until a US band opens, so this is dormant machinery in US-0.)
 */
export default function UsDashboardLink() {
  const { settled, data } = useProfiles();
  if (!settled || !data || !data.signedIn) return null;
  const active = data.profiles.find((p) => p.id === data.activeId);
  if (!active || active.province !== "United States") return null;

  return (
    <section className="bg-white border border-line rounded-[20px] p-6 mb-6">
      <h3 className="font-display font-bold text-[19px]">
        {profileDisplayName(active)}&rsquo;s US catalogue
      </h3>
      <p className="text-[14px] text-ink2 mt-1.5 leading-relaxed">
        This profile follows the United States catalogue, built on the
        Common Core math standards. Lessons are grouped by standard
        domain, in US grade and course order — shared lessons keep the
        progress already earned.
      </p>
      <Link href="/us" className="inline-block mt-3.5 bg-maple hover:bg-maple-deep text-white font-bold px-5 py-2.5 rounded-[11px] text-[14px]">
        Open the US catalogue →
      </Link>
    </section>
  );
}

"use client";
import Link from "next/link";
import { useProfiles, profileDisplayName } from "@/lib/useProfiles";

/**
 * Dashboard card shown only when the ACTIVE child profile is on the
 * BC path (BC-0 machinery): points the family at the BC catalogue.
 * Renders nothing for Alberta profiles, guests, or while loading —
 * mirroring ReviewCard's render-nothing-when-inapplicable behaviour.
 */
export default function BcDashboardLink() {
  const { settled, data } = useProfiles();
  if (!settled || !data || !data.signedIn) return null;
  const active = data.profiles.find((p) => p.id === data.activeId);
  if (!active || active.province !== "BC") return null;

  return (
    <section className="bg-white border border-line rounded-[20px] p-6 mb-6">
      <h3 className="font-display font-bold text-[19px]">
        {profileDisplayName(active)}&rsquo;s BC catalogue
      </h3>
      <p className="text-[14px] text-ink2 mt-1.5 leading-relaxed">
        This profile follows the British Columbia curriculum. Lessons are
        grouped by BC Content statement, in BC grade order — shared
        lessons keep the progress already earned.
      </p>
      <Link href="/bc" className="inline-block mt-3.5 bg-maple hover:bg-maple-deep text-white font-bold px-5 py-2.5 rounded-[11px] text-[14px]">
        Open the BC catalogue →
      </Link>
    </section>
  );
}

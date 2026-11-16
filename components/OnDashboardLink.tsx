"use client";
import Link from "next/link";
import { useProfiles, profileDisplayName } from "@/lib/useProfiles";

/**
 * Dashboard card shown only when the ACTIVE child profile is on the
 * Ontario path (ON-0 machinery): points the family at the ON
 * catalogue. Mirrors SkDashboardLink / UsDashboardLink — renders
 * nothing for other provinces, guests, or while loading. (No profile
 * can select Ontario until an ON band opens, so this is dormant
 * machinery in ON-0.)
 */
export default function OnDashboardLink() {
  const { settled, data } = useProfiles();
  if (!settled || !data || !data.signedIn) return null;
  const active = data.profiles.find((p) => p.id === data.activeId);
  if (!active || active.province !== "Ontario") return null;

  return (
    <section className="bg-white border border-line rounded-[20px] p-6 mb-6">
      <h3 className="font-display font-bold text-[19px]">
        {profileDisplayName(active)}&rsquo;s ON catalogue
      </h3>
      <p className="text-[14px] text-ink2 mt-1.5 leading-relaxed">
        This profile follows the Ontario catalogue, mapped to
        Ontario&rsquo;s own math expectations. Lessons are grouped by
        strand, in ON grade and course order — shared lessons
        keep the progress already earned.
      </p>
      <Link href="/on" className="inline-block mt-3.5 bg-maple hover:bg-maple-deep text-white font-bold px-5 py-2.5 rounded-[11px] text-[14px]">
        Open the ON catalogue →
      </Link>
    </section>
  );
}

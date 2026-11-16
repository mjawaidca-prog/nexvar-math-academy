"use client";
import Link from "next/link";
import { useProfiles, profileDisplayName } from "@/lib/useProfiles";

/**
 * Small client island for the /mb catalogue page: ties the page to
 * the ACTIVE child profile. Mirrors OnProfileNote / SkProfileNote.
 * Renders nothing until profile data settles (the catalogue below is
 * fully usable without it).
 */
export default function MbProfileNote() {
  const { settled, data } = useProfiles();
  if (!settled || !data) return null;
  const active = data.profiles.find((p) => p.id === data.activeId);
  if (!active) return null;

  if (active.province === "Manitoba") {
    return (
      <p className="bg-mblue-soft border border-mblue/20 rounded-[14px] px-4 py-3 text-[14px] font-semibold mb-6">
        You are viewing {profileDisplayName(active)}&rsquo;s Manitoba
        catalogue — {active.grade >= 10 ? "Grade 10 courses" : active.grade === 9 ? "Grade 9 (10F)" : `Grade ${active.grade}`}.
        Lessons are shared with the other provincial catalogues where
        the curricula agree, so progress carries across provinces.
      </p>
    );
  }
  return (
    <p className="bg-gold-soft border border-gold/40 rounded-[14px] px-4 py-3 text-[14px] font-semibold mb-6">
      {profileDisplayName(active)} is on the {active.province} path.
      Manitoba opens grade band by grade band once its lessons
      pass the same checks as Alberta&rsquo;s — until then this
      catalogue is a preview.{" "}
      <Link href="/dashboard" className="text-maple-deep underline">
        Manage profiles on the dashboard →
      </Link>
    </p>
  );
}

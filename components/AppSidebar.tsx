"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MapleLeafMark from "./MapleLeafMark";
import { useProfiles, profileDisplayName } from "@/lib/useProfiles";
import { useProgress } from "@/lib/useProgress";

const ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "▦" },
  { href: "/grades/1", label: "Grade 1", icon: "▤" },
  { href: "/grades/2", label: "Grade 2", icon: "▤" },
  { href: "/grades/3", label: "Grade 3", icon: "▤" },
  { href: "/grades/4", label: "Grade 4", icon: "▤" },
  { href: "/grades/5", label: "Grade 5", icon: "▤" },
  { href: "/grades/6", label: "Grade 6", icon: "▤" },
  { href: "/grades/7", label: "Grade 7", icon: "▤" },
  { href: "/grades/8", label: "Grade 8", icon: "▤" },
  { href: "/grades/9", label: "Grade 9", icon: "▤" },
  { href: "/grades/10", label: "Grade 10", icon: "▤" },
  { href: "/practice", label: "Practice", icon: "✎" },
  { href: "/review", label: "Review", icon: "↻" },
  { href: "/ai-tutor", label: "Maple", icon: "✦" },
  { href: "/live", label: "Live", icon: "●" },
  { href: "/parent", label: "Parent", icon: "♥" },
  { href: "/teach", label: "For Teachers", icon: "✿" },
  { href: "/guided", label: "Guided Class", icon: "★" },
  { href: "/curriculum", label: "Curriculum Map", icon: "▦" },
  { href: "/curriculum/bc", label: "BC Curriculum", icon: "▦" },
  { href: "/curriculum/sk", label: "SK Curriculum", icon: "▦" },
  { href: "/curriculum/on", label: "ON Curriculum", icon: "▦" },
  { href: "/curriculum/mb", label: "MB Curriculum", icon: "▦" },
  { href: "/curriculum/us", label: "US Curriculum", icon: "▦" },
  { href: "/videos", label: "Watch & Learn", icon: "▶" },
  { href: "/worksheets", label: "Worksheets", icon: "⎙" },
  { href: "/placement", label: "Find Your Level", icon: "⌖" },
  { href: "/certificates", label: "Certificates", icon: "🏅" },
];

export default function AppSidebar() {
  const pathname = usePathname();
  // The chip names the ACTIVE child profile (plan §5). Until real data
  // loads it shows the same neutral defaults the placeholder surfaces use.
  const { data: profilesData } = useProfiles();
  const progress = useProgress();
  const activeProfile = profilesData?.profiles.find(
    (p) => p.id === profilesData.activeId
  );
  const chipName = activeProfile
    ? profileDisplayName(activeProfile)
    : profilesData
      ? "Student"
      : "Loading…";
  const chipStreak = progress?.student.streak;
  return (
    <aside className="hidden lg:flex flex-col w-[248px] shrink-0 bg-white border-r border-line min-h-screen sticky top-0 h-screen p-5">
      <Link href="/" className="flex items-center gap-2.5 px-1">
        <MapleLeafMark size={28} />
        <span className="font-display font-extrabold text-[18px] tracking-tight">
          Nexvar Math <span className="text-maple">Academy</span>
        </span>
      </Link>
      <div className="mt-6 flex items-center gap-3 bg-cream border border-line rounded-[14px] p-3">
        <div className="w-10 h-10 rounded-full bg-maple text-white font-display font-bold flex items-center justify-center">
          {chipName.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="font-bold text-[14px] leading-tight">{chipName}</div>
          <div className="text-[12px] text-ink2 font-semibold">
            {activeProfile
              ? `Grade ${activeProfile.grade} · ${activeProfile.province}`
              : profilesData
                ? "No profile set up yet"
                : "Loading…"}
          </div>
        </div>
        <div className="ml-auto text-gold font-extrabold text-[13px]">⚡ {chipStreak ?? "—"}</div>
      </div>
      <nav className="mt-6 flex flex-col gap-1">
        {ITEMS.map((it) => {
          const active = pathname === it.href || (it.href !== "/dashboard" && pathname.startsWith(it.href));
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] font-semibold text-[14.5px] ${
                active ? "bg-maple-soft text-maple" : "text-ink2 hover:bg-cream hover:text-ink"
              }`}
            >
              <span className="w-5 text-center">{it.icon}</span> {it.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto">
        {profilesData && !profilesData.signedIn && (
          <Link
            href="/sign-in"
            className="flex items-center gap-3 px-3.5 py-2.5 mb-3 rounded-[12px] font-semibold text-[14.5px] text-ink2 hover:bg-cream hover:text-ink"
          >
            <span className="w-5 text-center">⚿</span> Sign in
          </Link>
        )}
        {profilesData?.signedIn && (
          <div className="px-3.5 py-2.5 mb-3 text-[13px] font-semibold text-ink3">
            ✓ Signed in
          </div>
        )}
        <div className="bg-ink text-white rounded-[14px] p-4">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-gold">Teacher Studio</div>
          <p className="text-[13px] mt-1.5 text-white/80 leading-snug">Class overview, assignments and analytics.</p>
          <span className="inline-block mt-3 bg-white/10 text-white text-[12.5px] font-bold px-3 py-1.5 rounded-full">Coming in Phase 5</span>
        </div>
      </div>
    </aside>
  );
}

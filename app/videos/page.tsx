import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import { CURRICULUM, learnHref } from "@/lib/curriculum";
import { VIDEO_LESSON_IDS } from "@/lib/video-manifest";
import { lessonVideo } from "@/lib/videos";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Watch & Learn — Nexvar Math Academy",
  description:
    "Short Watch & Learn videos that open Nexvar Math Academy lessons — watch the worked example first, then practise. New videos are added as each unit rolls out.",
};

/**
 * The Watch & Learn index: every lesson video that is LIVE, in one
 * place. The list is driven entirely by VIDEO_LESSON_IDS (the same
 * manifest that switches the player on inside each lesson page), so
 * this page grows on its own as the rollout waves switch more
 * lessons live — there is no second list to keep in sync.
 */
export default function VideosPage() {
  const groups = CURRICULUM.map((grade) => ({
    label: grade.label,
    units: grade.units
      .map((unit) => ({
        unitId: unit.unitId,
        title: unit.title,
        lessons: unit.lessons.filter((l) => VIDEO_LESSON_IDS.has(l.id)),
      }))
      .filter((u) => u.lessons.length > 0),
  })).filter((g) => g.units.length > 0);

  const total = groups.reduce(
    (n, g) => n + g.units.reduce((m, u) => m + u.lessons.length, 0),
    0
  );

  return (
    <AppShell title="Watch & Learn">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          Watch the lesson first — then practise
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          Every Watch &amp; Learn video walks through the lesson&apos;s
          worked example in about a minute and a half, with a friendly
          voice and a moment to think. Pick a video to open its lesson —
          the player sits right at the top, and the practice questions
          follow below. {total} {total === 1 ? "video is" : "videos are"}{" "}
          live so far, and new units are being added as they roll out.
        </p>
      </div>

      {groups.map((grade) => (
        <section key={grade.label} className="mb-10">
          <h3 className="font-display font-extrabold text-[20px]">
            {grade.label}
          </h3>
          {grade.units.map((unit) => (
            <div key={unit.unitId} className="mt-4">
              <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink3">
                {unit.title}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
                {unit.lessons.map((lesson) => {
                  const video = lessonVideo(lesson.id);
                  if (!video) return null;
                  return (
                    <Link
                      key={lesson.id}
                      href={learnHref(unit.unitId, lesson.id)}
                      className="block bg-white border border-line rounded-[16px] overflow-hidden hover:border-maple/50 transition-colors"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={video.poster}
                        alt=""
                        className="w-full aspect-video object-cover"
                        loading="lazy"
                      />
                      <div className="p-4">
                        <div className="font-display font-bold text-[15.5px] leading-snug">
                          {lesson.code} · {lesson.title}
                        </div>
                        <div className="text-ink2 text-[13px] mt-1">
                          {grade.label} · {unit.title}
                        </div>
                        <div className="text-maple font-bold text-[13px] mt-2">
                          ▶ Watch &amp; Learn
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      ))}
    </AppShell>
  );
}

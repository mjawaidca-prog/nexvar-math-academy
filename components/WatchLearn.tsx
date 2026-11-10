"use client";
import { useRef, useState } from "react";

/**
 * Watch & Learn player (pilot, Nov 2026): sits at the top of a lesson
 * page, before the teaching cycle — watch first, then learn, then
 * practise. Reports one completed view to /api/video-view when the
 * student reaches 90% or the end, so the pilot can measure whether
 * watching changes practice completion. Reporting is fire-and-forget;
 * it never blocks or breaks the lesson.
 */
export default function WatchLearn({
  lessonSlug,
  src,
  poster,
}: {
  lessonSlug: string;
  src: string;
  poster: string;
}) {
  const sent = useRef(false);
  const [watched, setWatched] = useState(false);

  function report() {
    if (sent.current) return;
    sent.current = true;
    setWatched(true);
    try {
      void fetch("/api/video-view", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonSlug }),
        keepalive: true,
      });
    } catch {
      /* analytics only — never surface an error to the student */
    }
  }

  return (
    <section className="bg-white border border-line rounded-[20px] p-5 mt-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="font-display font-bold text-[18px]">
          ▶ Watch &amp; Learn — start here
        </h2>
        {watched ? (
          <span className="bg-mgreen-soft text-mgreen font-bold text-[12.5px] px-3 py-1 rounded-full">
            ✓ Watched
          </span>
        ) : (
          <span className="text-ink3 font-semibold text-[12.5px]">
            A short video of this lesson&rsquo;s worked example
          </span>
        )}
      </div>
      <video
        className="w-full rounded-[14px] mt-3.5 bg-black"
        controls
        preload="none"
        poster={poster}
        src={src}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration > 0 && v.currentTime / v.duration >= 0.9) report();
        }}
        onEnded={report}
      />
      <p className="text-ink2 text-[13.5px] mt-3">
        Watch the example first — then work through the lesson below and
        try the practice. If you get stuck, Maple is at the side of the
        page to help.
      </p>
    </section>
  );
}

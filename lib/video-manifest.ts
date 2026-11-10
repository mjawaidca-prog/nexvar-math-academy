/**
 * Watch & Learn — lessons that HAVE a rendered video in the public
 * "lesson-videos" storage bucket.
 *
 * A lesson id appears here only once its MP4 + poster have actually
 * been generated and uploaded; lib/videos.ts shows no player for any
 * other lesson. Grow this set wave by wave as renders land (the full
 * 604-lesson render manifest lives in video-pilot/manifest.json).
 *
 * Pilot wave (Nov 2026): Grade 6 fractions unit U04, lessons f1–f11.
 */
export const VIDEO_LESSON_IDS = new Set<string>([
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "f10",
  "f11",
]);

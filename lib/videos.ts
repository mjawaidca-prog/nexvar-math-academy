/**
 * Watch & Learn lesson videos.
 *
 * Each video is generated from the lesson's own teaching content
 * (goal, worked example, self-explanation, paired problem) and hosted
 * in the public Supabase Storage bucket "lesson-videos". A lesson
 * shows a player only when its id is in VIDEO_LESSON_IDS
 * (lib/video-manifest.ts) — i.e. only once its video has actually
 * been rendered and uploaded. File naming is uniform for every
 * lesson: <lessonId>-watch-learn.mp4 + <lessonId>-poster.jpg.
 */
import { VIDEO_LESSON_IDS, US_VIDEO_LESSON_IDS } from "./video-manifest";

const VIDEO_BASE =
  "https://hwdzpvdlfzaldagkrxuo.supabase.co/storage/v1/object/public/lesson-videos";

export interface LessonVideo {
  src: string;
  poster: string;
}

export function lessonVideo(
  lessonId: string,
  region?: string,
): LessonVideo | null {
  // United States profiles: lessons whose US adaptation changes the
  // teaching content (data/usvariants.ts) have their own US render,
  // named <lessonId>-us-watch-learn.mp4 / <lessonId>-us-poster.jpg.
  // US-only lessons carry a single standard-named render and fall
  // through to the default branch. Every other region — and every
  // caller that passes no region — gets exactly the Canadian files,
  // unchanged.
  if (region === "United States" && US_VIDEO_LESSON_IDS.has(lessonId)) {
    return {
      src: `${VIDEO_BASE}/${lessonId}-us-watch-learn.mp4`,
      poster: `${VIDEO_BASE}/${lessonId}-us-poster.jpg`,
    };
  }
  if (!VIDEO_LESSON_IDS.has(lessonId)) return null;
  return {
    src: `${VIDEO_BASE}/${lessonId}-watch-learn.mp4`,
    poster: `${VIDEO_BASE}/${lessonId}-poster.jpg`,
  };
}

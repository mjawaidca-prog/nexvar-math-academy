import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { US_ALL_PLACEMENTS, usGradeParamOfLesson } from "@/lib/us";
import { resolveLessonContent, resolveLessonTitle } from "@/lib/variants";
import { getUSUnitLesson, usUnitIdOfLesson } from "@/data/usregistry";

// Generic practice route for the US catalogue (US-0 machinery),
// mirroring the BC practice page — including its param naming: the
// first segment (param name "lessonId") carries the UNIT id and
// "unitLessonId" the lesson id. URLs are
// /us/<grade>/practice/<unitId>/<lessonId>. Items resolve through
// the US variant layer; progress records under the shared lesson id.
// NOTE (2026-11-16): no generateStaticParams here on purpose.
// Lesson pages render on demand: prerendering every (grade, unit)
// pair emitted one Vercel route entry each and pushed the deployment
// past Vercel's 2,048-route limit (2,503 at the Manitoba push).
// Pages resolve lessons from the in-code registries and call
// notFound() for unknown params, so dynamic rendering is correct.

// These pages read the student session (AppShell/progress), which
// cannot be prerendered into a static shell — Cache Components
// requires opting out with instant = false so the route blocks on
// the server and renders per request.
export const instant = false;


export default async function USPracticePage({
  params,
}: {
  params: Promise<{ grade: string; lessonId: string; unitLessonId: string }>;
}) {
  const { grade, lessonId: unitId, unitLessonId: lessonId } = await params;
  if (usGradeParamOfLesson(lessonId) !== grade) notFound();
  const found = getUSUnitLesson(unitId, lessonId);
  if (!found) notFound();
  const { unit, lesson } = found;
  const content = resolveLessonContent(lessonId, found.content, "United States");
  const minScore = content.items.length >= 10 ? 8 : 7;

  return (
    <AppShell title={`Practice · ${unit.meta.title} — ${lesson.code} ${resolveLessonTitle(lessonId, lesson.title, "United States")}`}>
      <PracticeRunner
        lessonSlug={lesson.id}
        unitSlug={unitId}
        items={content.items}
        withHints
        gateItems={gateItemsOfItems(content.items)}
        minScore={minScore}
        title={`${lesson.code} practice`}
        finishNote="Below mastery, the next step is a corrective in a different representation, then a parallel-form retake with new numbers. Two loops maximum, then a human steps in."
      />
    </AppShell>
  );
}

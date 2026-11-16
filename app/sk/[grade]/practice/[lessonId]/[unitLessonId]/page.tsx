import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { SK_ALL_PLACEMENTS, skGradeParamOfLesson } from "@/lib/sk";
import { getSKUnitLesson, skUnitIdOfLesson } from "@/data/skregistry";

// Generic practice route for the SK catalogue (SK-0 machinery),
// mirroring the US practice page — including its param naming: the
// first segment (param name "lessonId") carries the UNIT id and
// "unitLessonId" the lesson id. URLs are
// /sk/<grade>/practice/<unitId>/<lessonId>. Progress records under
// the shared lesson id.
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


export default async function SKPracticePage({
  params,
}: {
  params: Promise<{ grade: string; lessonId: string; unitLessonId: string }>;
}) {
  const { grade, lessonId: unitId, unitLessonId: lessonId } = await params;
  if (skGradeParamOfLesson(lessonId) !== grade) notFound();
  const found = getSKUnitLesson(unitId, lessonId);
  if (!found) notFound();
  const { unit, lesson, content } = found;
  const minScore = content.items.length >= 10 ? 8 : 7;

  return (
    <AppShell title={`Practice · ${unit.meta.title} — ${lesson.code} ${lesson.title}`}>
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

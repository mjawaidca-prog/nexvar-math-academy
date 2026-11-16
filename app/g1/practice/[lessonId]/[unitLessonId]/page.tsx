import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { G1_ALL_UNITS, getG1UnitLesson } from "@/data/g1catalog";

// NOTE on the odd param names: same nested-segment pattern as the Grade 6
// generic practice route (Next.js forbids two sibling dynamic segments with
// different names). Here the first segment (param name "lessonId") actually
// carries the G1 UNIT id (g1u01…g1u13) and "unitLessonId" carries the lesson
// id (e.g. g1u01-1). The URLs are exactly /g1/practice/<unitId>/<lessonId>.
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


export default async function G1UnitLessonPracticePage({
  params,
}: {
  params: Promise<{ lessonId: string; unitLessonId: string }>;
}) {
  const { lessonId: unitId, unitLessonId: lessonId } = await params;
  const found = getG1UnitLesson(unitId, lessonId);
  if (!found) notFound();
  const { unit, lesson, content } = found;

  return (
    <AppShell title={`Practice · ${unit.meta.title} — ${lesson.code} ${lesson.title}`}>
      <PracticeRunner
        lessonSlug={lesson.id}
        unitSlug={unitId}
        items={content.items}
        withHints
        gateItems={gateItemsOfItems(content.items)}
        minScore={7}
        title={`${lesson.code} practice`}
        finishNote="Below mastery, the next step is a corrective in a different representation, then a parallel-form retake with new numbers. Two loops maximum, then a human steps in."
      />
    </AppShell>
  );
}

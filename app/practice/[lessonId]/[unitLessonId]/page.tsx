import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { ALL_UNITS, gateItemsOfItems, getUnitLesson } from "@/data/catalog";

// NOTE on the odd param names: Next.js forbids two sibling dynamic segments
// with different names, and /practice/[lessonId] (the U04 route) already owns
// this level — so the generic U01–U03 practice route nests inside it. Here
// the first segment (param name "lessonId") actually carries the UNIT id
// (u01…u03) and "unitLessonId" carries the lesson id (e.g. u01-1). The URLs
// are exactly /practice/<unitId>/<lessonId> as intended.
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


export default async function UnitLessonPracticePage({
  params,
}: {
  params: Promise<{ lessonId: string; unitLessonId: string }>;
}) {
  const { lessonId: unitId, unitLessonId: lessonId } = await params;
  const found = getUnitLesson(unitId, lessonId);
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
        minScore={8}
        title={`${lesson.code} practice`}
        finishNote="Below mastery, the next step is a corrective in a different representation, then a parallel-form retake with new numbers. Two loops maximum, then a human steps in."
      />
    </AppShell>
  );
}

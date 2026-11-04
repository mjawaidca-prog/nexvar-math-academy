import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { C10_ALL_UNITS, getC10UnitLesson } from "@/data/c10catalog";

// NOTE on the odd param names: same nested-segment pattern as the Grade 6
// generic practice route (Next.js forbids two sibling dynamic segments with
// different names). Here the first segment (param name "lessonId") actually
// carries the C10 UNIT id (c10u01…c10u08) and "unitLessonId" carries the lesson
// id (e.g. c10u01-1). The URLs are exactly /c10/practice/<unitId>/<lessonId>.
export function generateStaticParams() {
  return C10_ALL_UNITS.flatMap((u) =>
    u.lessons.map((l) => ({ lessonId: u.meta.unitId, unitLessonId: l.id })),
  );
}

export default async function C10UnitLessonPracticePage({
  params,
}: {
  params: Promise<{ lessonId: string; unitLessonId: string }>;
}) {
  const { lessonId: unitId, unitLessonId: lessonId } = await params;
  const found = getC10UnitLesson(unitId, lessonId);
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

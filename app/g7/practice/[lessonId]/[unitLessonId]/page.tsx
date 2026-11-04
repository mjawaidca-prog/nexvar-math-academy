import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { G7_ALL_UNITS, getG7UnitLesson } from "@/data/g7catalog";

// NOTE on the odd param names: same nested-segment pattern as the Grade 6
// generic practice route (Next.js forbids two sibling dynamic segments with
// different names). Here the first segment (param name "lessonId") actually
// carries the G7 UNIT id (g7u01…g7u10) and "unitLessonId" carries the lesson
// id (e.g. g7u01-1). The URLs are exactly /g7/practice/<unitId>/<lessonId>.
export function generateStaticParams() {
  return G7_ALL_UNITS.flatMap((u) =>
    u.lessons.map((l) => ({ lessonId: u.meta.unitId, unitLessonId: l.id })),
  );
}

export default async function G7UnitLessonPracticePage({
  params,
}: {
  params: Promise<{ lessonId: string; unitLessonId: string }>;
}) {
  const { lessonId: unitId, unitLessonId: lessonId } = await params;
  const found = getG7UnitLesson(unitId, lessonId);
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

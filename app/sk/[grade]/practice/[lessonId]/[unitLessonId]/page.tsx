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
export function generateStaticParams() {
  const params: { grade: string; lessonId: string; unitLessonId: string }[] = [];
  for (const lessonId of Object.keys(SK_ALL_PLACEMENTS)) {
    const grade = skGradeParamOfLesson(lessonId);
    const unitId = skUnitIdOfLesson(lessonId);
    if (grade && unitId) {
      params.push({ grade, lessonId: unitId, unitLessonId: lessonId });
    }
  }
  // Placeholder for the zero-lesson case — see the learn route's note.
  return params.length
    ? params
    : [{ grade: "g1", lessonId: "__placeholder__", unitLessonId: "__placeholder__" }];
}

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

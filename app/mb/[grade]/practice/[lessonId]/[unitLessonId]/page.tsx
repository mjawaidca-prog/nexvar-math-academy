import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { MB_ALL_PLACEMENTS, mbGradeParamOfLesson } from "@/lib/mb";
import { getMBUnitLesson, mbUnitIdOfLesson } from "@/data/mbregistry";

// Generic practice route for the MB catalogue (MB-0 machinery),
// mirroring the ON practice page — including its param naming: the
// first segment (param name "lessonId") carries the UNIT id and
// "unitLessonId" the lesson id. URLs are
// /mb/<grade>/practice/<unitId>/<lessonId>. Progress records under
// the shared lesson id.
export function generateStaticParams() {
  const params: { grade: string; lessonId: string; unitLessonId: string }[] = [];
  for (const lessonId of Object.keys(MB_ALL_PLACEMENTS)) {
    const grade = mbGradeParamOfLesson(lessonId);
    const unitId = mbUnitIdOfLesson(lessonId);
    if (grade && unitId) {
      params.push({ grade, lessonId: unitId, unitLessonId: lessonId });
    }
  }
  // Placeholder for the zero-lesson case — see the learn route's note.
  return params.length
    ? params
    : [{ grade: "g1", lessonId: "__placeholder__", unitLessonId: "__placeholder__" }];
}

export default async function MBPracticePage({
  params,
}: {
  params: Promise<{ grade: string; lessonId: string; unitLessonId: string }>;
}) {
  const { grade, lessonId: unitId, unitLessonId: lessonId } = await params;
  if (mbGradeParamOfLesson(lessonId) !== grade) notFound();
  const found = getMBUnitLesson(unitId, lessonId);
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

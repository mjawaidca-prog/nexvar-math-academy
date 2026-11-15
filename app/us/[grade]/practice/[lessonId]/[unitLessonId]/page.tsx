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
export function generateStaticParams() {
  const params: { grade: string; lessonId: string; unitLessonId: string }[] = [];
  for (const lessonId of Object.keys(US_ALL_PLACEMENTS)) {
    const grade = usGradeParamOfLesson(lessonId);
    const unitId = usUnitIdOfLesson(lessonId);
    if (grade && unitId) {
      params.push({ grade, lessonId: unitId, unitLessonId: lessonId });
    }
  }
  // Placeholder for the zero-lesson case — see the learn route's note.
  return params.length
    ? params
    : [{ grade: "g1", lessonId: "__placeholder__", unitLessonId: "__placeholder__" }];
}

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

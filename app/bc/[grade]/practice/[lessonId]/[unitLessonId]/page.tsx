import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import {
  BC_ONLY_UNITS,
  bcGradeParamOfUnit,
  getBCUnitLesson,
} from "@/data/bccatalog";

// Generic practice route for BC-ONLY units (BC-0 machinery), mirroring
// the g3 practice page — including its param naming: the first segment
// (param name "lessonId") carries the UNIT id and "unitLessonId" the
// lesson id. URLs are /bc/<grade>/practice/<unitId>/<lessonId>.
export function generateStaticParams() {
  const params = BC_ONLY_UNITS.flatMap((u) =>
    u.lessons.map((l) => ({
      grade: bcGradeParamOfUnit(u.meta.unitId),
      lessonId: u.meta.unitId,
      unitLessonId: l.id,
    })),
  );
  // Placeholder for the zero-unit case — see the learn route's note.
  return params.length
    ? params
    : [{ grade: "g1", lessonId: "__placeholder__", unitLessonId: "__placeholder__" }];
}

export default async function BCPracticePage({
  params,
}: {
  params: Promise<{ grade: string; lessonId: string; unitLessonId: string }>;
}) {
  const { grade, lessonId: unitId, unitLessonId: lessonId } = await params;
  if (bcGradeParamOfUnit(unitId) !== grade) notFound();
  const found = getBCUnitLesson(unitId, lessonId);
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

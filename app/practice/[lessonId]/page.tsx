import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { PracticeRunner } from "@/components/ProgressRunner";
import { ALL_LESSON_IDS, gateItemsOf, getLesson } from "@/data/lessons";

export function generateStaticParams() {
  return ALL_LESSON_IDS.map((lessonId) => ({ lessonId }));
}

export default async function LessonPracticePage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const content = getLesson(lessonId);
  if (!content) notFound();
  const { lesson, items } = content;

  return (
    <AppShell title={`Practice · Fractions — ${lesson.code} ${lesson.title}`}>
      <PracticeRunner
        lessonSlug={lesson.id}
        unitSlug="u04"
        items={items}
        withHints
        gateItems={gateItemsOf(items)}
        minScore={8}
        title={`${lesson.code} practice`}
        finishNote="Below mastery, the next step is a corrective in the other representation — the number line if bars failed, bars if the line failed — then a parallel-form retake with new numbers. Two loops maximum, then a human steps in."
      />
    </AppShell>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import TeachingCycle from "@/components/TeachingCycle";
import UnitProgressRail from "@/components/UnitProgressRail";
import WatchLearn from "@/components/WatchLearn";
import { lessonVideo } from "@/lib/videos";
import {
  SK_ALL_PLACEMENTS,
  SK_GRADE_LABELS,
  skGradeParamOfLesson,
  skKeyOfGradeParam,
} from "@/lib/sk";
import { getSKUnitLesson, skUnitIdOfLesson } from "@/data/skregistry";

// Generic learn route for the SK catalogue (SK-0 machinery). Like
// the /us routes — and unlike /bc, which serves only BC-only units
// while shared lessons keep canonical URLs — the /sk routes serve
// EVERY placed lesson from the shared registry (data/skregistry.ts):
// Saskatchewan re-places 216 of its 589 lessons to a different grade
// or pathway than their Alberta home, so the SK path renders shared
// lessons itself. Progress is keyed by lesson id, so a lesson keeps
// one progress record whichever province's path renders it. Mirrors
// the US learn page's structure.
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


export default async function SKLessonPage({
  params,
}: {
  params: Promise<{ grade: string; unitId: string; lessonId: string }>;
}) {
  const { grade, unitId, lessonId } = await params;
  // The lesson must actually be placed at this SK grade/pathway.
  if (skGradeParamOfLesson(lessonId) !== grade) notFound();
  const found = getSKUnitLesson(unitId, lessonId);
  if (!found) notFound();
  const { unit, lesson, content } = found;
  const { goal, vocab, teaching, items } = content;
  const placement = SK_ALL_PLACEMENTS[lessonId];
  const key = skKeyOfGradeParam(grade);
  const gradeLabel = key ? SK_GRADE_LABELS[key] : grade;
  const video = lessonVideo(lessonId);
  const unitLabel = `${unitId.toUpperCase()} ${unit.meta.title}`;
  const minScore = items.length >= 10 ? 8 : 7;
  // Rail: this source unit's lessons that sit at the SAME SK
  // grade/pathway (siblings placed elsewhere belong to other SK
  // grades' rails; class C siblings are not in the SK view).
  const railLessons = unit.lessons.filter(
    (l) => skGradeParamOfLesson(l.id) === grade,
  );

  return (
    <AppShell title={`SK › ${gradeLabel} › ${unitLabel}`}>
      <div className="grid lg:grid-cols-[1fr_320px] gap-7 items-start">
        <div>
          <div className="text-[13px] font-semibold text-ink3">
            <Link href="/sk" className="hover:text-maple">Saskatchewan</Link>
            {" › "}
            <Link href="/sk" className="hover:text-maple">{gradeLabel}</Link>
            {" › "}
            <span className="text-ink2">{lesson.code}</span>
          </div>
          <div className="flex gap-2 flex-wrap mt-3.5">
            <span className="bg-mblue-soft text-mblue text-[11.5px] font-bold px-3 py-1 rounded-full">SASKATCHEWAN</span>
            <span className="bg-maple-soft text-maple text-[11.5px] font-bold px-3 py-1 rounded-full">SK {placement.codes.join(" · ")}</span>
          </div>
          <h1 className="font-display font-extrabold text-[32px] leading-tight tracking-tight mt-3.5">
            {lesson.code} · {lesson.title}
          </h1>
          <div className="bg-mblue-soft border border-mblue/20 rounded-[16px] p-5 mt-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-mblue">Learning goal</div>
            <p className="font-semibold text-[16px] mt-1.5 leading-relaxed">“{goal}”</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            {vocab.map((v) => (
              <div key={v.term} className="bg-white border border-line rounded-[14px] p-4">
                <span className="font-display font-bold text-[15.5px] text-maple">{v.term}</span>
                <span className="text-ink2 text-[14px]"> — {v.def}</span>
              </div>
            ))}
          </div>
          {video ? (
            <WatchLearn lessonSlug={lessonId} src={video.src} poster={video.poster} />
          ) : null}
          <div className="mt-7">
            <TeachingCycle teaching={teaching} />
          </div>
          <div className="bg-gold-soft border border-gold/40 rounded-[16px] p-5 mt-6">
            <div className="font-display font-bold text-[17px]">Ready to practise?</div>
            <p className="text-[15px] mt-1.5">
              {items.length} scored questions with a 3-rung hint ladder. Mastery needs {minScore}/{items.length} plus both gate questions.
            </p>
            <div className="flex gap-3 mt-4 flex-wrap">
              <Link href={`/sk/${grade}/practice/${unitId}/${lesson.id}`} className="bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">
                Start practice →
              </Link>
              <Link href={`/sk/${grade}/quiz/${unitId}`} className="bg-white border border-line3 font-bold px-6 py-3 rounded-[13px]">
                Take the unit quiz
              </Link>
            </div>
          </div>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24">
          <Link href={`/ai-tutor?unit=${encodeURIComponent(unitLabel)}&lesson=${encodeURIComponent(lesson.title)}`} className="block bg-gradient-to-br from-mblue to-[#2c5f9e] text-white rounded-[20px] p-6">
            <div className="font-display font-bold text-[18px]">Stuck? Ask Maple 🍁</div>
            <p className="text-white/85 text-[13.5px] mt-1">Maple guides with hints and questions — hint first, never the answer.</p>
            <span className="inline-block mt-3 bg-white text-mblue font-bold px-4 py-2 rounded-[11px] text-[13px]">Ask Maple</span>
          </Link>
          <UnitProgressRail
            unitId={unitId}
            unitTitle={unit.meta.title}
            lessons={railLessons}
            currentId={lessonId}
            learnBase={`/sk/${grade}/learn`}
          />
        </aside>
      </div>
    </AppShell>
  );
}

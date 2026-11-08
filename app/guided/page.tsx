import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import GuidedPanel from "@/components/GuidedPanel";

export const metadata: Metadata = {
  title: "Guided Classes — Nexvar Math Academy",
  description:
    "Two ways to learn at Nexvar Math Academy: go at your own pace, or join a free Guided Class with a weekly plan set and monitored by our learning team. Included with every subscription.",
};

export default function GuidedPage() {
  return (
    <AppShell title="Guided Classes">
      <div className="mb-6 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          Two ways to learn — one subscription
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          Every Nexvar Math Academy account includes the whole academy.
          The choice is simply how your child uses it — and you can
          switch anytime, in one tap, without losing anything.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 max-w-[900px] mb-8">
        <div className="bg-white border border-line rounded-[20px] p-6">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink3">
            Path 1 · Always included
          </div>
          <h3 className="font-display font-bold text-[20px] mt-1.5">Self-Paced</h3>
          <p className="text-ink2 text-[14.5px] leading-relaxed mt-2">
            Your family is in control. All 604 lessons, quizzes and the
            Maple coach, in any order, at any pace — pick up exactly
            where your child left off, on any device.
          </p>
          <ul className="mt-3 space-y-1.5 text-[14px] font-medium text-ink2">
            <li>✓ Every lesson and quiz, unlocked by your plan</li>
            <li>✓ Start anywhere — no schedule to keep</li>
            <li>✓ Parent dashboard with progress and mastery</li>
          </ul>
        </div>
        <div className="bg-white border-2 border-maple rounded-[20px] p-6">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-maple-deep">
            Path 2 · Included free
          </div>
          <h3 className="font-display font-bold text-[20px] mt-1.5">
            Guided Class with Maple
          </h3>
          <p className="text-ink2 text-[14.5px] leading-relaxed mt-2">
            We set the plan; your child follows it. Each week, your
            child&rsquo;s class — led by Maple, our class guide — gets
            its lessons and quiz for the week, following the Alberta
            curriculum in order. Our learning team watches progress and
            sends parents a short weekly update.
          </p>
          <ul className="mt-3 space-y-1.5 text-[14px] font-medium text-ink2">
            <li>✓ A weekly plan, set for you — no guessing what&rsquo;s next</li>
            <li>✓ Completion and mastery monitored by our team</li>
            <li>✓ Assigned work stays open even if a plan lapses</li>
            <li>✓ Full self-paced access stays on — race ahead anytime</li>
          </ul>
        </div>
      </div>

      <GuidedPanel />

      <div className="max-w-[760px] mt-8 space-y-4 text-ink2 text-[14.5px] leading-relaxed">
        <p>
          <strong className="text-ink">Who runs the Guided Classes?</strong>{" "}
          The classes are led by Maple, the academy&rsquo;s class guide —
          the same coach your child meets in lessons — with weekly plans
          set and progress monitored by the Nexvar learning team in
          Calgary. It is guided practice, not live tutoring: for
          real-time teaching, watch for our future Live Learning classes.
        </p>
        <p>
          <strong className="text-ink">Does it cost extra?</strong> No.
          The Guided Class is included with every account — during your
          free month and on any plan. Leave anytime from your dashboard;
          your child&rsquo;s progress and access are unaffected.
        </p>
        <p>
          <strong className="text-ink">Can my child be in two classes?</strong>{" "}
          Yes — a Guided Class and a school teacher&rsquo;s class can run
          side by side. All communication is with parents; we never
          message children directly.
        </p>
      </div>
    </AppShell>
  );
}

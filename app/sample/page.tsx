import type { Metadata } from "next";
import Link from "next/link";
import MarketingNav from "@/components/MarketingNav";
import MapleLeafMark from "@/components/MapleLeafMark";

export const metadata: Metadata = {
  title:
    "Grade 6 Fractions Practice Alberta — Try a Free Sample Lesson | Nexvar Math Academy",
  description:
    "Alberta Grade 5, 6 and 7 math practice with answers. See one real Grade 6 fractions problem with its worked solution, then try Nexvar Math Academy free for 30 days — no credit card. 604 Alberta lessons in 123 units.",
};

/**
 * Free sample-lesson page for the December pilot (parent acquisition).
 *
 * SAMPLE SOURCE — the problem and worked solution below are the F1
 * lesson's OWN worked example, lifted verbatim from the live lesson:
 *   Lesson F1 "Sharing Fairly: Division Becomes a Fraction"
 *   Grade 6 · Unit U04 Fractions · Alberta outcome AB-MAT6-N5
 *   Source in this repo: app/app/learn/u04/f1/LessonTabs.tsx
 *   ("Worked example" tab) and app/data/u04.ts.
 * Do not swap in a different problem without re-verifying it against
 * the live lesson it claims to come from.
 */

const solutionSteps = [
  {
    n: 1,
    title: "What is shared?",
    text: "5 bars — the amount shared is the numerator.",
  },
  {
    n: 2,
    title: "How many share?",
    text: "8 students — the number sharing is the denominator.",
  },
  {
    n: 3,
    title: "Write it",
    text: "5 ÷ 8 = 5/8 of a bar each.",
  },
];

const howItWorks = [
  {
    n: 1,
    icon: "▶",
    title: "The lesson",
    text: "Your child learns the topic in a short, Alberta-aligned lesson built around worked examples like the one above.",
  },
  {
    n: 2,
    icon: "✎",
    title: "Practice",
    text: "They practise the skill at their own grade level, with help that appears one hint at a time.",
  },
  {
    n: 3,
    icon: "✓",
    title: "Quiz A and Quiz B",
    text: "Every lesson includes two quizzes — Quiz A and Quiz B — so your child can check what they actually learned, and then check it again.",
  },
];

function TrialButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/sign-in"
      className={`inline-block bg-maple hover:bg-maple-deep text-white font-bold px-7 py-3.5 rounded-[14px] text-[16px] ${className}`}
    >
      Start my 30-day free trial
    </Link>
  );
}

export default function SamplePage() {
  return (
    <div>
      <MarketingNav active="/sample" />
      {/* HEADLINE */}
      <section className="bg-gradient-to-b from-sky to-cream">
        <div className="max-w-[1240px] mx-auto px-5 py-14">
          <span className="inline-block bg-maple-soft text-maple font-bold text-[12px] uppercase tracking-[0.12em] px-3.5 py-1.5 rounded-full">
            Free sample lesson · Grade 6 · Fractions
          </span>
          <h1 className="font-display font-extrabold text-[40px] md:text-[54px] leading-[1.08] tracking-[-0.025em] mt-5 max-w-[820px]">
            Can your child explain this Grade 6 fractions answer?
          </h1>
          <p className="text-[18px] text-ink2 leading-relaxed mt-5 max-w-[640px]">
            See one Alberta-aligned lesson at your child&apos;s grade — the
            real problem, and the worked solution behind the answer — then
            try 30 days free with no credit card.
          </p>
        </div>
      </section>

      {/* SAMPLE PROBLEM */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16 -mt-2">
        <div className="grid md:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
          <div className="bg-white border-[1.5px] border-maple rounded-[24px] p-6 md:p-7 shadow-[0_14px_34px_rgba(200,57,43,0.10)]">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-mblue">
              Grade 6 · Fractions · Lesson F1
            </div>
            <div className="font-display font-bold text-[24px] mt-2">
              Sharing Fairly: Division Becomes a Fraction
            </div>
            <p className="font-display font-bold text-[21px] leading-snug mt-4">
              5 granola bars shared equally among 8 students. How much does
              each student get?
            </p>
            {/* One student's share: 5/8 of one bar */}
            <div className="mt-5">
              <div className="flex h-9 rounded-[10px] overflow-hidden border border-line3 max-w-[420px]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-maple border-r border-white/60" style={{ width: "12.5%" }} />
                ))}
                <div className="bg-line2 flex-1" />
              </div>
              <p className="text-[13.5px] font-semibold text-ink2 mt-2">
                One bar, split into 8 equal parts — each student&apos;s share
                is 5 of those parts: <strong className="text-ink">5/8 of a bar</strong>.
              </p>
            </div>
            <Link
              href="/learn/u04/f1"
              className="inline-block mt-5 font-bold text-maple"
            >
              See the full lesson →
            </Link>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-[26px] tracking-tight">
              The worked solution
            </h2>
            <div className="space-y-3 mt-4">
              {solutionSteps.map((s) => (
                <div
                  key={s.n}
                  className="bg-white border border-line rounded-[18px] p-5 flex gap-4"
                >
                  <span className="font-display font-extrabold text-maple text-[20px] leading-none mt-0.5">
                    {s.n}
                  </span>
                  <div>
                    <div className="font-display font-bold text-[17px]">{s.title}</div>
                    <p className="text-ink2 text-[15px] leading-relaxed mt-1">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <details className="bg-gold-soft border border-gold/40 rounded-[18px] px-5 py-4 mt-3 group">
              <summary className="font-bold text-[15.5px] cursor-pointer list-none flex justify-between">
                Check yourself: why is 8 the denominator in 5/8?
                <span className="text-maple font-extrabold">+</span>
              </summary>
              <p className="text-ink2 leading-relaxed mt-2.5 text-[15px]">
                Because 8 students are sharing — not because 8 bars are
                shared. The denominator always counts how many are sharing;
                the numerator counts how much is being shared.
              </p>
            </details>
          </div>
        </div>
        <p className="text-ink2 text-[16px] leading-relaxed mt-8 max-w-[760px]">
          This is what one lesson looks like inside Nexvar Math Academy — a
          real Alberta curriculum problem, with the answer explained, not
          just marked.
        </p>
        <TrialButton className="mt-5" />
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16">
        <h2 className="font-display font-extrabold text-[32px] tracking-tight">How it works</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-7">
          {howItWorks.map((s) => (
            <div
              key={s.n}
              className="bg-white border border-line rounded-[20px] p-6 shadow-[0_6px_18px_rgba(42,37,32,0.05)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[26px]">{s.icon}</span>
                <span className="font-display font-extrabold text-ink3">0{s.n}</span>
              </div>
              <h3 className="font-display font-bold text-[20px] mt-3">{s.title}</h3>
              <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="text-ink2 leading-relaxed mt-6 max-w-[760px] text-[15.5px]">
          Every question on the Academy went through the same checking
          process. AI agents independently solved and verified each question
          in a three-part review.
        </p>
      </section>

      {/* FULL LIBRARY */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16">
        <div className="bg-white border border-line rounded-[22px] p-7 md:p-8">
          <h2 className="font-display font-extrabold text-[28px] tracking-tight">The full library</h2>
          <ul className="mt-4 space-y-2.5 text-[15.5px] font-medium text-ink2">
            <li>
              ✓ <strong className="text-ink">604 Alberta lessons in 123 units</strong>,
              aligned to the Alberta curriculum.
            </li>
            <li>✓ <strong className="text-ink">Quiz A and Quiz B in every lesson.</strong></li>
            <li>
              ✓ Curriculum maps also live for{" "}
              <strong className="text-ink">
                British Columbia, Saskatchewan, Ontario (partial coverage) and Manitoba
              </strong>
              .
            </li>
          </ul>
        </div>
      </section>

      {/* START FREE */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16">
        <div className="bg-gradient-to-br from-maple to-maple-deep text-white rounded-[28px] p-8 md:p-10 relative overflow-hidden">
          <div className="absolute opacity-[0.08] -right-6 -top-8">
            <MapleLeafMark size={220} color="#ffffff" />
          </div>
          <h2 className="font-display font-extrabold text-[32px] leading-tight">
            Start free for 30 days
          </h2>
          <ul className="mt-4 space-y-2 text-white/90 font-medium text-[15.5px]">
            <li>✓ 30-day free trial — no credit card required.</li>
            <li>✓ Student plan: CAD $19/month or $169/year.</li>
            <li>✓ Family plan: CAD $34/month or $299/year.</li>
            <li>✓ Prices include GST.</li>
          </ul>
          <p className="text-white/85 leading-relaxed mt-4 max-w-[640px]">
            Sign up, open one lesson with your child, and finish Quiz A
            together — that&apos;s the whole first step.
          </p>
          <Link
            href="/sign-in"
            className="inline-block mt-6 bg-white text-maple font-bold px-8 py-3.5 rounded-[14px]"
          >
            Start my 30-day free trial
          </Link>
        </div>
      </section>

      {/* FOR TEACHERS */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16">
        <div className="bg-white border border-line rounded-[22px] p-7">
          <h3 className="font-display font-bold text-[22px]">For teachers</h3>
          <p className="text-ink2 mt-2 leading-relaxed text-[15px] max-w-[720px]">
            Are you an Alberta teacher? There is a free teacher version of
            Nexvar Math Academy — create a class, share one code, and follow
            your students&apos; progress.{" "}
            <Link href="/teach" className="font-bold text-maple">
              See the free teacher version →
            </Link>
          </p>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="max-w-[1240px] mx-auto px-5 py-7 flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-2 font-display font-bold">
            <MapleLeafMark size={22} /> Nexvar Math Academy
          </span>
          <span className="ml-auto text-ink3 text-[13.5px] font-medium">
            © 2026 Nexvar Math Academy ·{" "}
            <Link href="/privacy" className="hover:text-maple">Privacy</Link> ·{" "}
            <Link href="/terms" className="hover:text-maple">Terms</Link> · Built for
            Canadian families 🍁
          </span>
        </div>
      </footer>
    </div>
  );
}

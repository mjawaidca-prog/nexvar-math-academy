import Link from "next/link";
import AppShell from "@/components/AppShell";
import DashboardStats from "@/components/DashboardStats";
import DashboardGreeting from "@/components/DashboardGreeting";
import ProfileSwitcher from "@/components/ProfileSwitcher";
import BcDashboardLink from "@/components/BcDashboardLink";
import UsDashboardLink from "@/components/UsDashboardLink";
import SkDashboardLink from "@/components/SkDashboardLink";
import OnDashboardLink from "@/components/OnDashboardLink";
import MbDashboardLink from "@/components/MbDashboardLink";
import DeleteAccountButton from "@/components/DeleteAccountButton";
import SignOutButton from "@/components/SignOutButton";
import JoinClassCard from "@/components/JoinClassCard";
import AssignmentsCard from "@/components/AssignmentsCard";
import GuidedClassCard from "@/components/GuidedClassCard";
import PlacementCard from "@/components/PlacementCard";
import ReviewCard from "@/components/ReviewCard";
import TrialBanner from "@/components/TrialBanner";
import ProgressBar from "@/components/ProgressBar";

function GoalRing() {
  const r = 34, c = 2 * Math.PI * r, pct = 5 / 7;
  return (
    <div className="relative w-[92px] h-[92px]">
      <svg width="92" height="92" className="-rotate-90">
        <circle cx="46" cy="46" r={r} fill="none" stroke="#F0E9E0" strokeWidth="9" />
        <circle cx="46" cy="46" r={r} fill="none" stroke="#E0A23C" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-extrabold text-[19px]">5/7</span>
        <span className="text-[10px] font-bold text-ink3 uppercase tracking-wide">days</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <AppShell title={<DashboardGreeting />}>
      <TrialBanner />
      <ProfileSwitcher />
      <BcDashboardLink />
      <UsDashboardLink />
      <SkDashboardLink />
      <OnDashboardLink />
      <MbDashboardLink />
      <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="space-y-5">
          <section className="bg-gradient-to-br from-maple to-maple-deep text-white rounded-[24px] p-7 shadow-[0_22px_50px_rgba(200,57,43,0.28)]">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/75">Continue learning · U04 Fractions</div>
            <h2 className="font-display font-extrabold text-[27px] mt-2 leading-tight">F1 · Sharing Fairly: Division Becomes a Fraction</h2>
            <div className="mt-4"><ProgressBar value={63} color="#ffffff" height={9} /></div>
            <div className="flex items-center justify-between mt-2 text-[13px] font-semibold text-white/85"><span>Unit progress 63%</span><span>Outcome AB-MAT6-N5</span></div>
            <Link href="/learn/u04/f1" className="inline-block mt-5 bg-white text-maple font-bold px-6 py-3 rounded-[13px]">Resume lesson →</Link>
          </section>
          <div className="grid md:grid-cols-2 gap-4">
            <section className="bg-white border border-line rounded-[20px] p-6">
              <span className="bg-mblue-soft text-mblue text-[11px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full">Today's lesson</span>
              <h3 className="font-display font-bold text-[19px] mt-3">Fractions as quotients — bars & the number line</h3>
              <p className="text-ink2 text-[14px] mt-1.5">Goal: name a fair share as a fraction, in both directions.</p>
              <Link href="/learn/u04/f1" className="inline-block mt-4 font-bold text-mblue text-[14.5px]">Open lesson →</Link>
            </section>
            <section className="bg-white border border-line rounded-[20px] p-6">
              <span className="bg-mgreen-soft text-mgreen text-[11px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full">Practice</span>
              <h3 className="font-display font-bold text-[19px] mt-3">10 scored questions, hint ladder on</h3>
              <p className="text-ink2 text-[14px] mt-1.5">Mastery: 8/10 plus the two gate questions.</p>
              <Link href="/practice" className="inline-block mt-4 font-bold text-mgreen text-[14.5px]">Start practice →</Link>
            </section>
          </div>
          <section className="bg-white border border-line rounded-[20px] p-6">
            <h3 className="font-display font-bold text-[19px]">Topics to review</h3>
            <p className="text-[13px] text-ink3 font-medium">Spaced-repetition queue (mocked)</p>
            <div className="space-y-4 mt-4">
              {[["Equivalent fractions — same quotient, new name", 45, "#3E7BC9"], ["Placing fractions on the 0–2 number line", 30, "#E0A23C"]].map(([t, v, c]) => (
                <div key={t as string} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="font-semibold text-[14.5px] mb-1.5">{t}</div>
                    <ProgressBar value={v as number} color={c as string} height={7} />
                  </div>
                  <span className="font-bold text-maple text-[13.5px] border border-maple/40 px-3.5 py-1.5 rounded-full">Review</span>
                </div>
              ))}
            </div>
          </section>
          <DashboardStats />
        </div>
        <aside className="space-y-4">
          <Link href="/ai-tutor" className="block bg-gradient-to-br from-mblue to-[#2c5f9e] text-white rounded-[20px] p-6">
            <div className="font-display font-bold text-[19px]">Ask Maple</div>
            <p className="text-white/85 text-[14px] mt-1">Stuck? Maple gives a hint, never the answer.</p>
            <span className="inline-block mt-3.5 bg-white text-mblue font-bold px-4 py-2 rounded-[11px] text-[13.5px]">Chat with Maple →</span>
          </Link>
          <section className="bg-white border border-line rounded-[20px] p-6 flex items-center gap-5">
            <GoalRing />
            <div>
              <h3 className="font-display font-bold text-[17px]">Weekly goal</h3>
              <p className="text-ink2 text-[13.5px] mt-0.5">5 of 7 days active. Two more days to hit this week's goal.</p>
            </div>
          </section>
          <section className="bg-white border border-line rounded-[20px] p-6">
            <h3 className="font-display font-bold text-[17px]">Badges</h3>
            <div className="flex flex-wrap gap-3 mt-3.5">
              {[["🍁", "#E0A23C", "Number Novice"], ["🍁", "#3FAE6E", "Decimal Pro"], ["🍁", "#3E7BC9", "Factor Finder"]].map(([leaf, c, name]) => (
                <div key={name as string} className="text-center">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-[22px]" style={{ background: `${c}22`, border: `2px solid ${c}` }}>{leaf}</div>
                  <div className="text-[10.5px] font-bold text-ink2 mt-1.5 leading-tight w-14">{name}</div>
                </div>
              ))}
              {["Fractions", "Ratios & Percent", "Algebra", "Geometry", "Measurement", "Patterns & Functions", "Relative Frequency"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              <div className="w-full text-[11px] font-bold uppercase tracking-[0.12em] text-ink3 mt-1">Grades 1-3 badges</div>
              {["Numbers to 20", "Counting to 100", "Comparing Quantities", "Making 10", "Addition", "Subtraction", "Missing Numbers & Fact Families", "Halves", "2-D Shapes", "3-D Objects & Symmetry", "Length & Size", "Patterns & Cycles", "Time & Seasons", "Data"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              {["Place Value", "Skip Counting", "Even & Odd", "Comparing Numbers", "Addition & Subtraction", "Unit Fractions", "Shapes", "Measuring Length", "Patterns", "Time & Duration", "Data & Graphs"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              {["Place Value", "Money", "Addition & Subtraction", "Multiplication & Division", "Facts & Strategies", "Fractions", "Equality & Equations", "Shape Properties", "Length & Perimeter", "Angles", "Sequences", "Telling Time", "Data & Graphs"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              <div className="w-full text-[11px] font-bold uppercase tracking-[0.12em] text-ink3 mt-1">Grade 4 badges</div>
              {["Place Value", "Addition & Subtraction", "Primes & Factors", "Multiplication & Division", "Fractions", "Percents", "Equality & Equations", "Shape Properties", "Area & Angles", "Sequences", "Time & Duration", "Data & Scale"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              <div className="w-full text-[11px] font-bold uppercase tracking-[0.12em] text-ink3 mt-1">Grade 5 badges</div>
              {["Place Value", "Addition & Subtraction", "Divisibility", "Multiplication & Division", "Fractions", "Fraction Sums", "Ratios", "Expressions & Equations", "Symmetry", "Coordinate Grids", "Area & Perimeter", "Pattern Rules", "Frequency & Mode"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              <div className="w-full text-[11px] font-bold uppercase tracking-[0.12em] text-ink3 mt-1">Grade 7 badges</div>
              {["Number Sense", "Decimals & Percent", "Fraction Operations", "Integers II", "Linear Relations", "Equations", "Circles", "Geometry II", "Data Analysis", "Probability"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              <div className="w-full text-[11px] font-bold uppercase tracking-[0.12em] text-ink3 mt-1">Grade 8 badges</div>
              {["Rational Numbers", "Roots & Irrationals", "Proportionality", "Monomials & Powers", "Linear Equations", "Inequalities", "Similarity", "Pythagoras & Angles", "Surface Area", "Linear Functions", "Distribution Shape", "Independent & Dependent"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              <div className="w-full text-[11px] font-bold uppercase tracking-[0.12em] text-ink3 mt-1">Grade 9 badges</div>
              {["Real Numbers", "Exponents & Powers of 10", "Polynomials", "Quadratics & Inequalities", "Triangles", "Composite Solids", "Linear Functions", "Spread & Box Plots", "Probability of Events"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              <div className="w-full text-[11px] font-bold uppercase tracking-[0.12em] text-ink3 mt-1">Mathematics 10C badges</div>
              {["Measurement Systems", "Surface & Volume", "Trigonometry", "Factors & Roots", "Exponents", "Polynomials", "Linear Functions", "Systems"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
              <div className="w-full text-[11px] font-bold uppercase tracking-[0.12em] text-ink3 mt-1">Mathematics 10-3 badges</div>
              {["SI Measurement", "Imperial Measurement", "Measuring Length", "Area & Surface Area", "Pythagoras", "Similarity", "Trigonometry", "Lines & Angles", "Pricing & Currency", "Income & Pay", "Spatial Puzzles"].map((name) => (
                <div key={name} className="text-center opacity-70">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-line3 flex items-center justify-center text-[20px]">🔒</div>
                  <div className="text-[10.5px] font-bold text-ink3 mt-1.5 w-14 leading-tight">{name}</div>
                </div>
              ))}
            </div>
          </section>
          <section className="bg-white border border-line rounded-[20px] p-6">
            <h3 className="font-display font-bold text-[17px]">Certificates</h3>
            <p className="text-ink2 text-[13.5px] mt-1">A printable certificate for every unit quiz passed — name, unit, and the day it was mastered.</p>
            <Link href="/certificates" className="inline-block mt-3 font-bold text-maple text-[14.5px]">View mastery certificates →</Link>
          </section>
          <section className="bg-white border border-line rounded-[20px] p-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-maple">Next live class (mocked)</div>
            <h3 className="font-display font-bold text-[18px] mt-2">Fractions Clinic — Grade 6</h3>
            <p className="text-ink2 text-[14px] mt-1">Tue 4:00 PM MT · Ms. Claire Tremblay · 45 min</p>
            <span className="inline-block mt-3.5 bg-mgreen text-white font-bold px-4 py-2 rounded-[11px] text-[13.5px]">Add to calendar</span>
          </section>
        </aside>
      </div>
      <PlacementCard />
      <GuidedClassCard />
      <AssignmentsCard />
      <ReviewCard />
      <JoinClassCard />
      <section className="bg-white border border-line rounded-[20px] p-6 mt-6">
        <h3 className="font-display font-bold text-[19px]">Account</h3>
        <SignOutButton />
        <div className="border-t border-line mt-6 pt-5">
          <p className="text-ink2 text-[14px] mb-4 max-w-[640px]">
            Deleting your account permanently removes your sign-in, every
            child profile, and all learning progress. If you only need a
            break, your progress is kept even after a trial or subscription
            ends — there is no need to delete.
          </p>
          <DeleteAccountButton />
        </div>
      </section>
    </AppShell>
  );
}

import Link from "next/link";
import MarketingNav from "@/components/MarketingNav";
import MapleLeafMark from "@/components/MapleLeafMark";
import SubscribeButton from "@/components/SubscribeButton";

const steps = [
  { n: 1, icon: "▶", title: "Learn", text: "Short, focused lessons built outcome-by-outcome from Alberta's official curriculum — a worked example first, then you try." },
  { n: 2, icon: "✎", title: "Practice", text: "Guided questions with a hint ladder — help appears one rung at a time." },
  { n: 3, icon: "✓", title: "Quiz", text: "A mastery check for every lesson. Score 80% and answer both gate questions to pass — otherwise you get a corrective and a fresh retake." },
  { n: 4, icon: "🍁", title: "Master", text: "Earn XP and badges and keep your streak going. Your best score always sticks — progress never drops." },
];

const plans = [
  { key: "student" as const, name: "Student", price: 19, features: ["1 child", "All 602 lessons & practice", "Quizzes & badges", "Hint ladders — help, never answers", "Progress saved on any device"], popular: false },
  { key: "family" as const, name: "Family", price: 34, features: ["Up to 4 children", "Everything in Student", "Parent dashboard", "XP, streaks & mastery tracking"], popular: true },
];

const faqs = [
  { q: "Which curriculum does Nexvar Math follow?", a: "Lessons are built outcome-by-outcome from Alberta's official programs of study, and the full Grades 1–10 path is built and checked: the renewed K–6 curriculum for Grades 1–6, the in-force Program of Studies for Grade 7, Alberta's June 2026 draft curriculum for Grades 8–9, and the 2008 Program of Studies for Grade 10. We only claim coverage we have actually built and checked." },
  { q: "Does the AI coach just give answers?", a: "No. Help in every lesson is hint-first by design: a guiding question, then one hint at a time up a three-rung ladder — never the final answer handed over." },
  { q: "What ages is it for?", a: "Nexvar Math covers Alberta Grades 1–10, and every grade's path is complete today — younger children work through 8-question lessons with shorter mastery checks, older students through the full senior-high courses." },
  { q: "Can I cancel anytime?", a: "Yes. Every plan begins with a free month — no card needed to start. Paid plans are monthly, billed in CAD, and cancellable anytime, and your child's progress stays saved if you cancel." },
];

export default function Home() {
  return (
    <div>
      <MarketingNav active="/" />
      {/* HERO */}
      <section className="bg-gradient-to-b from-sky to-cream">
        <div className="max-w-[1240px] mx-auto px-5 py-16 grid md:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
          <div>
            <span className="inline-block bg-maple-soft text-maple font-bold text-[12px] uppercase tracking-[0.12em] px-3.5 py-1.5 rounded-full">
              Aligned to the Alberta curriculum
            </span>
            <h1 className="font-display font-extrabold text-[44px] md:text-[60px] leading-[1.05] tracking-[-0.025em] mt-5">
              Master Canadian math, <span className="text-maple">one lesson at a time.</span>
            </h1>
            <p className="text-[18px] text-ink2 leading-relaxed mt-5 max-w-[520px]">
              Guided lessons, practice with hint ladders and a hint-first AI coach — built outcome-by-outcome from Alberta's official curriculum, now covering Grades 1–10.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/grades" className="bg-maple hover:bg-maple-deep text-white font-bold px-7 py-3.5 rounded-[14px] text-[16px]">Explore grades</Link>
              <Link href="/learn/u04/f1" className="bg-white border border-line3 font-bold px-7 py-3.5 rounded-[14px] text-[16px] hover:border-ink3">Try a sample lesson</Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-[14px] font-semibold text-ink2">
              <span>✓ Grades 1–10</span><span>✓ 602 lessons</span><span>✓ First month free</span>
            </div>
          </div>
          <div className="relative">
            <div className="animate-float bg-white border-[1.5px] border-maple rounded-[24px] p-6 shadow-[0_14px_34px_rgba(200,57,43,0.12)]">
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-mblue">Grade 6 · Fractions · Lesson F1</div>
              <div className="font-display font-bold text-[24px] mt-2">Sharing Fairly: Division Becomes a Fraction</div>
              <p className="text-ink2 text-[15px] mt-2">3 pizzas shared by 4 friends is 3 ÷ 4 = <strong className="text-ink">3/4</strong> of a pizza each.</p>
              <div className="mt-4 flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex-1 h-7 rounded-md overflow-hidden flex border border-line3">
                    <div className="bg-maple" style={{ width: "75%" }} /><div className="bg-line2 flex-1" />
                  </div>
                ))}
              </div>
              <Link href="/learn/u04/f1" className="inline-block mt-5 bg-maple text-white font-bold px-5 py-2.5 rounded-[12px] text-[14.5px]">Resume lesson →</Link>
            </div>
            <div className="absolute -bottom-6 -left-4 bg-gold-soft border border-gold/40 rounded-[16px] px-4 py-3 font-bold text-[14px] shadow">🏅 Fractions badge — in progress</div>
            <div className="absolute -top-8 right-2 animate-float" style={{ animationDelay: "0.3s" }}><MapleLeafMark size={64} /></div>
          </div>
        </div>
      </section>
      {/* TRUST STRIP */}
      <section className="border-y border-line bg-white">
        <div className="max-w-[1240px] mx-auto px-5 py-7 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["Grades 1–10", "Alberta coverage"], ["602", "lessons built & checked"], ["246", "unit quizzes — A and B forms"], ["80% + gates", "to master every lesson"]].map(([v, l]) => (
            <div key={l}><div className="font-display font-extrabold text-[30px]">{v}</div><div className="text-ink2 font-semibold text-[13.5px]">{l}</div></div>
          ))}
        </div>
      </section>
      {/* HOW IT WORKS */}
      <section className="max-w-[1240px] mx-auto px-5 py-16">
        <h2 className="font-display font-extrabold text-[36px] tracking-tight">How it works</h2>
        <div className="grid md:grid-cols-4 gap-4 mt-7">
          {steps.map((s) => (
            <div key={s.n} className="bg-white border border-line rounded-[20px] p-6 shadow-[0_6px_18px_rgba(42,37,32,0.05)]">
              <div className="flex items-center justify-between"><span className="text-[26px]">{s.icon}</span><span className="font-display font-extrabold text-ink3">0{s.n}</span></div>
              <h3 className="font-display font-bold text-[20px] mt-3">{s.title}</h3>
              <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      {/* AI COACH */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16">
        <div className="bg-gradient-to-br from-mblue to-[#2c5f9e] text-white rounded-[28px] p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display font-extrabold text-[32px] leading-tight">Meet Maple, the AI Math Coach</h2>
            <p className="text-white/85 leading-relaxed mt-3 text-[16px]">Maple never gives the final answer. It asks one guiding question, offers one hint at a time, and draws the model — a fraction bar or a number line — when that helps.</p>
            <Link href="/ai-tutor" className="inline-block mt-6 bg-white text-mblue font-bold px-6 py-3 rounded-[13px]">Try the AI coach</Link>
          </div>
          <div className="bg-white text-ink rounded-[20px] p-5 space-y-3">
            <div className="bg-cream rounded-[14px] rounded-tl-sm p-3.5 text-[14.5px] max-w-[85%]">What is being shared in your problem — and how many are sharing it? 🍁</div>
            <div className="bg-mblue text-white rounded-[14px] rounded-tr-sm p-3.5 text-[14.5px] max-w-[85%] ml-auto">3 pizzas, 4 friends… so 3 is the numerator?</div>
            <div className="bg-cream rounded-[14px] rounded-tl-sm p-3.5 text-[14.5px] max-w-[85%]">Exactly. Now — where does 3/4 sit on a 0–2 number line?</div>
          </div>
        </div>
      </section>
      {/* LIVE + PARENT */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16 grid md:grid-cols-2 gap-4">
        <div className="bg-white border border-line rounded-[22px] p-7">
          <h3 className="font-display font-bold text-[24px]">Weekly live classes</h3>
          <p className="text-ink2 mt-2 leading-relaxed text-[15px]">Small-group sessions with Canadian teachers, plus a replay library and optional 1-on-1 tutoring. <span className="font-semibold text-ink">Arriving in a later phase.</span></p>
        </div>
        <div className="bg-white border border-line rounded-[22px] p-7">
          <h3 className="font-display font-bold text-[24px]">Parent dashboard</h3>
          <p className="text-ink2 mt-2 leading-relaxed text-[15px]">Plain-language summaries of what your child mastered, where they're stuck, and what Maple helped with — no math degree required.</p>
          <Link href="/parent" className="inline-block mt-4 font-bold text-maple">See a sample dashboard →</Link>
        </div>
      </section>
      {/* PRICING TEASER */}
      <section id="pricing" className="max-w-[1240px] mx-auto px-5 pb-16">
        <h2 className="font-display font-extrabold text-[36px] tracking-tight">Simple Canadian pricing</h2>
        <p className="text-ink2 mt-2">Every plan starts with a 30-day free trial — no card needed. Prices in CAD, per month.</p>
        <div className="grid md:grid-cols-2 gap-4 mt-7 items-stretch max-w-[860px]">
          {plans.map((p) => (
            <div key={p.name} className={p.popular ? "bg-gradient-to-b from-maple to-maple-deep text-white rounded-[22px] p-7 shadow-[0_22px_50px_rgba(200,57,43,0.32)] relative" : "bg-white border border-line rounded-[22px] p-7"}>
              <div className="font-display font-bold text-[20px]">{p.name}</div>
              <div className="font-display font-extrabold text-[42px] mt-2">${p.price}<span className={`text-[15px] font-sans font-semibold ${p.popular ? "text-white/75" : "text-ink2"}`}>/mo CAD</span></div>
              <ul className={`mt-4 space-y-2 text-[14.5px] font-medium ${p.popular ? "text-white/90" : "text-ink2"}`}>
                {p.features.map((f) => <li key={f}>✓ {f}</li>)}
              </ul>
              <SubscribeButton plan={p.key} className={`inline-block mt-6 font-bold px-5 py-2.5 rounded-[12px] text-[14.5px] ${p.popular ? "bg-white text-maple" : "bg-cream border border-line3 text-ink"}`} />
            </div>
          ))}
        </div>
        <p className="mt-5 font-semibold text-mblue">Live classes are planned for a later phase — they are not on sale.</p>
      </section>
      {/* BUILT ON THE ALBERTA CURRICULUM */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16">
        <h2 className="font-display font-extrabold text-[36px] tracking-tight">Built on the Alberta curriculum</h2>
        <p className="text-ink2 mt-2 max-w-[720px] leading-relaxed">No borrowed scope-and-sequence: every lesson was written against Alberta's official programs of study and checked, item by item, before it went live.</p>
        <div className="grid md:grid-cols-3 gap-4 mt-7">
          {[
            ["Grades 1–10, complete", "The whole Alberta path is built — from Grade 1 number sense through Grade 10, in both Mathematics 10C and Mathematics 10-3."],
            ["602 lessons, 246 quizzes", "Every unit ends with a quiz in two parallel forms, A and B — so a retake is always a fresh set of questions, never the same test twice."],
            ["Mastery means mastered", "A lesson counts as mastered at 80% plus both gate questions. Miss, and you get a corrective in a different representation, then a parallel-form retake."],
            ["Worked examples & hint ladders", "Each lesson opens with a worked example, then fades the support away. Stuck mid-question? A three-rung hint ladder helps one step at a time."],
            ["XP, streaks & badges", "Progress is saved as you go: XP for correct answers, daily streaks, and a badge for every unit — and your best score never drops."],
            ["Which curriculum, exactly", "Grades 1–6 follow Alberta's renewed K–6 curriculum; Grade 7 the in-force Program of Studies; Grades 8–9 Alberta's June 2026 draft; Grade 10 the 2008 Program of Studies."],
          ].map(([title, text]) => (
            <div key={title} className="bg-white border border-line rounded-[20px] p-6">
              <h3 className="font-display font-bold text-[19px]">{title}</h3>
              <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 bg-gold-soft border border-gold/40 rounded-[20px] p-6">
          <h3 className="font-display font-bold text-[19px]">Your first month is free</h3>
          <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">Create a free account and all 602 lessons are unlocked for 30 days — no card needed. If you subscribe, learning continues seamlessly; if not, everything your child earned stays saved. And honestly: we don't have testimonials or ratings to show you yet — when real families have learned with it, their words will appear here, with their permission.</p>
        </div>
      </section>
      {/* FAQ */}
      <section className="max-w-[860px] mx-auto px-5 pb-16">
        <h2 className="font-display font-extrabold text-[32px] tracking-tight">Questions</h2>
        <div className="mt-6 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="bg-white border border-line rounded-[16px] px-6 py-4 group">
              <summary className="font-bold text-[16px] cursor-pointer list-none flex justify-between">{f.q}<span className="text-maple font-extrabold">+</span></summary>
              <p className="text-ink2 leading-relaxed mt-2.5 text-[15px]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      {/* CTA */}
      <section className="max-w-[1240px] mx-auto px-5 pb-16">
        <div className="bg-gradient-to-br from-maple to-maple-deep text-white rounded-[28px] p-10 text-center relative overflow-hidden">
          <div className="absolute opacity-[0.08] -right-6 -top-8"><MapleLeafMark size={220} color="#ffffff" /></div>
          <h2 className="font-display font-extrabold text-[34px]">The full Alberta path is ready — Grades 1 to 10</h2>
          <p className="text-white/85 mt-2">602 lessons, each checked against the official curriculum. Start free for a month — no card needed — and put it to the test with your family.</p>
          <Link href="/learn/u04/f1" className="inline-block mt-6 bg-white text-maple font-bold px-8 py-3.5 rounded-[14px]">Try a sample lesson</Link>
        </div>
      </section>
      <footer className="border-t border-line">
        <div className="max-w-[1240px] mx-auto px-5 py-7 flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-2 font-display font-bold"><MapleLeafMark size={22} /> Nexvar Math Academy</span>
          <span className="ml-auto text-ink3 text-[13.5px] font-medium">© 2026 Nexvar Math Academy · Privacy · Terms · Built for Canadian families 🍁</span>
        </div>
      </footer>
    </div>
  );
}

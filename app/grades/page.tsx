"use client";
import { useState } from "react";
import Link from "next/link";
import MarketingNav from "@/components/MarketingNav";

const GRADES = [
  { g: 1, topics: "Numbers to 100 · Shapes", soon: false },
  { g: 2, topics: "Addition · Measurement", soon: false },
  { g: 3, topics: "Multiplication · Fractions intro", soon: false },
  { g: 4, topics: "Decimals · Geometry", soon: false },
  { g: 5, topics: "Fractions · Area", soon: false },
  { g: 6, topics: "Fractions · Ratios · Algebra", soon: false },
  { g: 7, topics: "Integers · Equations", soon: false },
  { g: 8, topics: "Rational numbers · Linear functions", soon: false },
  { g: 9, topics: "Polynomials · Quadratics · Linear functions", soon: false },
  { g: 10, topics: "Mathematics 10C · Mathematics 10-3", soon: false },
];

export default function GradesPage() {
  const [province, setProvince] = useState("Alberta");
  const [view, setView] = useState<"recommended" | "all">("recommended");
  const [selected, setSelected] = useState(6);
  const shown = GRADES.filter((x) => view === "all" || (x.g >= 4 && x.g <= 8));
  const sel = GRADES.find((x) => x.g === selected)!;

  return (
    <div>
      <MarketingNav active="/grades" />
      <main className="max-w-[1240px] mx-auto px-5 py-12">
        <h1 className="font-display font-extrabold text-[42px] tracking-tight">Choose a grade</h1>
        <p className="text-ink2 mt-2 text-[16.5px]">Math is provincial in Canada — start with your province, then your grade.</p>
        <div className="flex flex-wrap items-center gap-4 mt-7">
          <label className="font-bold text-[14px]">
            Province{" "}
            <select value={province} onChange={(e) => setProvince(e.target.value)} className="ml-2 bg-white border border-line3 rounded-[11px] px-3.5 py-2.5 font-semibold">
              <option>Alberta</option><option>British Columbia</option><option>Ontario</option><option>Saskatchewan</option><option>Manitoba</option>
            </select>
          </label>
          <div className="bg-white border border-line rounded-full p-1 flex">
            {(["recommended", "all"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} className={`px-4 py-1.5 rounded-full text-[13.5px] font-bold ${view === v ? "bg-maple text-white" : "text-ink2"}`}>
                {v === "recommended" ? "Recommended 4–8" : "All grades 1–10"}
              </button>
            ))}
          </div>
          {province !== "Alberta" && <span className="text-[13.5px] font-semibold text-ink2 bg-gold-soft border border-gold/40 px-3 py-1.5 rounded-full">Alberta is our first complete path — {province} is on the roadmap.</span>}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 mt-8">
          {shown.map((x) => (
            <button
              key={x.g}
              onClick={() => setSelected(x.g)}
              className={`text-left rounded-[20px] p-5 border transition-all ${
                x.g === 6
                  ? "bg-gradient-to-b from-maple to-maple-deep text-white border-maple shadow-[0_14px_34px_rgba(200,57,43,0.25)]"
                  : "bg-white border-line hover:border-line3"
              } ${x.soon ? "opacity-60" : ""} ${selected === x.g && x.g !== 6 ? "ring-2 ring-maple" : ""}`}
            >
              {x.g === 1 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 2 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 3 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 4 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 5 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 6 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 7 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 8 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 9 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              {x.g === 10 && <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>}
              <div className="font-display font-extrabold text-[34px] mt-1">Grade {x.g}</div>
              <div className={`text-[13px] font-semibold ${x.g === 6 ? "text-white/85" : "text-ink2"}`}>{x.soon ? "Coming soon" : x.topics}</div>
            </button>
          ))}
        </div>

        <div className="bg-white border border-line rounded-[22px] p-7 mt-8 shadow-[0_6px_18px_rgba(42,37,32,0.05)]">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-mblue">{province} · Selected preview</div>
          <h2 className="font-display font-bold text-[26px] mt-1.5">Grade {sel.g} Mathematics</h2>
          <div className="grid md:grid-cols-4 gap-3 mt-4">
            {(sel.g === 1
              ? ["Number — counting to 100, adding & subtracting within 20, one-half", "Geometry — 2-D shapes, 3-D objects & symmetry", "Measurement & Patterns — comparing length & size, pattern cores, time cycles", "Statistics — ask, gather and show data"]
              : sel.g === 2
              ? ["Number — place value to 1000, adding & subtracting within 100, unit fractions", "Geometry — shapes & attributes", "Measurement, Patterns & Time — length in centimetres, pattern cores, durations & calendar", "Statistics — pictographs, bar graphs & dot plots"]
              : sel.g === 3
              ? ["Number — place value to 100 000, adding & subtracting within 1000, multiplying & dividing within 100, fractions of one whole", "Algebra & Geometry — equality & equations, properties of polygons", "Measurement, Patterns & Time — length & perimeter, angles by comparison, sequences, telling time", "Statistics — one-to-one pictographs, bar graphs & dot plots"]
              : sel.g === 4
              ? ["Number — place value, factors, fractions, percents", "Algebra — equality & equations, sequences", "Geometry & Measurement — shapes, area, angles, time", "Statistics — graphs with scale"]
              : sel.g === 5
              ? ["Number — place value, divisibility, fractions", "Algebra — expressions, equations, patterns", "Geometry & Coordinates — symmetry, first-quadrant grids", "Measurement & Statistics — area, perimeter, frequency & mode"]
              : sel.g === 6
              ? ["Number — fractions, ratios, integers", "Algebra — expressions & equations", "Geometry & Coordinates", "Measurement, Patterns & Data"]
              : sel.g === 7
                ? ["Number — divisibility, fractions, integers", "Patterns & Relations — linear relations & equations", "Shape & Space — circles, constructions, transformations", "Statistics & Probability — data & chance"]
                : sel.g === 8
                  ? ["Number — rational operations, roots, proportionality", "Algebra — monomials, equations, inequalities", "Geometry & Measurement — similarity, Pythagoras, surface area", "Functions, Data & Probability"]
                  : sel.g === 9
                    ? ["Number — real numbers, exponents, polynomials", "Algebra — quadratics (x² = a) & inequalities, linear functions", "Geometry & Measurement — triangles, composite solids", "Statistics & Probability — spread, box plots, event probability"]
                  : sel.g === 10
                    ? ["Mathematics 10C — measurement, trigonometry, polynomials, linear functions & systems", "Mathematics 10-3 — SI & imperial measurement, area, Pythagoras, pricing & income", "Both courses: Alberta Programs of Study (2008)"]
                  : ["Number", "Patterns & Algebra", "Geometry & Measurement", "Data & Probability"]
            ).map((t) => (
              <div key={t} className="bg-cream border border-line rounded-[14px] p-4 font-semibold text-[14px]">{t}</div>
            ))}
          </div>
          {sel.g === 1 ? (
            <Link href="/grades/1" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 2 ? (
            <Link href="/grades/2" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 3 ? (
            <Link href="/grades/3" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 4 ? (
            <Link href="/grades/4" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 5 ? (
            <Link href="/grades/5" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 6 ? (
            <Link href="/grades/6" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 7 ? (
            <Link href="/grades/7" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 8 ? (
            <Link href="/grades/8" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 9 ? (
            <Link href="/grades/9" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : sel.g === 10 ? (
            <Link href="/grades/10" className="inline-block mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">View curriculum path →</Link>
          ) : (
            <span className="inline-block mt-6 bg-cream border border-line3 font-bold px-6 py-3 rounded-[13px] text-ink2">{sel.soon ? "Coming soon — Grade 6 is live first" : "Preview — full path follows Grade 6"}</span>
          )}
        </div>
      </main>
    </div>
  );
}

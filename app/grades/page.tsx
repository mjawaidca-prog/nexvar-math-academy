"use client";
import { useState } from "react";
import Link from "next/link";
import MarketingNav from "@/components/MarketingNav";

const GRADES = [
  { g: 1, topics: "Numbers to 100 · Shapes" },
  { g: 2, topics: "Addition · Measurement" },
  { g: 3, topics: "Multiplication · Fractions intro" },
  { g: 4, topics: "Decimals · Geometry" },
  { g: 5, topics: "Fractions · Area" },
  { g: 6, topics: "Fractions · Ratios · Algebra" },
  { g: 7, topics: "Integers · Equations" },
  { g: 8, topics: "Rational numbers · Linear functions" },
  { g: 9, topics: "Polynomials · Quadratics · Linear functions" },
  { g: 10, topics: "Mathematics 10C · Mathematics 10-3" },
];

export default function GradesPage() {
  const [province, setProvince] = useState("Alberta");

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
          {province !== "Alberta" && <span className="text-[13.5px] font-semibold text-ink2 bg-gold-soft border border-gold/40 px-3 py-1.5 rounded-full">Alberta is our first complete path — {province} is on the roadmap.</span>}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 mt-8">
          {GRADES.map((x) => (
            <Link
              key={x.g}
              href={`/grades/${x.g}`}
              className="text-left rounded-[20px] p-5 border bg-white border-line hover:border-line3 transition-all block"
            >
              <span className="bg-maple-soft text-maple text-[10px] font-extrabold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">Live</span>
              <div className="font-display font-extrabold text-[34px] mt-1">Grade {x.g}</div>
              <div className="text-[13px] font-semibold text-ink2">{x.topics}</div>
            </Link>
          ))}
        </div>

        <p className="text-ink2 mt-8 text-[15px] leading-relaxed max-w-[760px]">
          Every grade is the complete Alberta path — guided lessons, practice with hint ladders,
          and a Quiz A and Quiz B for every unit, with Maple there to help when a student gets stuck.
        </p>
      </main>
    </div>
  );
}

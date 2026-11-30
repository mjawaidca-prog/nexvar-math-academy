import { describe, expect, it } from "vitest";
import type { UnitCatalog } from "@/data/catalog";
import { ALL_UNITS } from "@/data/catalog";
import { G1_ALL_UNITS } from "@/data/g1catalog";
import { G2_ALL_UNITS } from "@/data/g2catalog";
import { G3_ALL_UNITS } from "@/data/g3catalog";
import { G4_ALL_UNITS } from "@/data/g4catalog";
import { G5_ALL_UNITS } from "@/data/g5catalog";
import { G7_ALL_UNITS } from "@/data/g7catalog";
import { G8_ALL_UNITS } from "@/data/g8catalog";
import { G9_ALL_UNITS } from "@/data/g9catalog";
import { C10_ALL_UNITS } from "@/data/c10catalog";
import { T3_ALL_UNITS } from "@/data/t3catalog";
import { BC_ONLY_UNITS } from "@/data/bccatalog";
import { SK_ONLY_UNITS } from "@/data/skcatalog";
import { ON_ONLY_UNITS } from "@/data/oncatalog";
import { MB_ONLY_UNITS } from "@/data/mbcatalog";
import { US_ONLY_UNITS } from "@/data/uscatalog";
import { US_ALL_UNITS } from "@/data/usregistry";
import { SK_ALL_UNITS } from "@/data/skregistry";
import { ON_ALL_UNITS } from "@/data/onregistry";
import { MB_ALL_UNITS } from "@/data/mbregistry";

/**
 * Catalog walk: every unit the app registers — the Alberta lines, the
 * region-only units, and the merged per-region registries the routes
 * actually resolve from — must be complete: at least one lesson, both
 * quiz forms present and non-empty, and every lesson it lists must
 * have its content entry in the unit's data. A gap here is a page
 * that advertises content which 404s or renders empty.
 */
const SOURCES: [string, UnitCatalog[]][] = [
  ["Alberta Grade 6 (legacy catalog)", ALL_UNITS],
  ["Alberta Grade 1", G1_ALL_UNITS],
  ["Alberta Grade 2", G2_ALL_UNITS],
  ["Alberta Grade 3", G3_ALL_UNITS],
  ["Alberta Grade 4", G4_ALL_UNITS],
  ["Alberta Grade 5", G5_ALL_UNITS],
  ["Alberta Grade 7", G7_ALL_UNITS],
  ["Alberta Grade 8", G8_ALL_UNITS],
  ["Alberta Grade 9", G9_ALL_UNITS],
  ["Alberta Mathematics 10C", C10_ALL_UNITS],
  ["Alberta Mathematics 10-3", T3_ALL_UNITS],
  ["BC-only units", BC_ONLY_UNITS],
  ["SK-only units", SK_ONLY_UNITS],
  ["ON-only units", ON_ONLY_UNITS],
  ["MB-only units", MB_ONLY_UNITS],
  ["US-only units", US_ONLY_UNITS],
  ["US registry (merged)", US_ALL_UNITS],
  ["SK registry (merged)", SK_ALL_UNITS],
  ["ON registry (merged)", ON_ALL_UNITS],
  ["MB registry (merged)", MB_ALL_UNITS],
];

function problemsIn(source: string, units: UnitCatalog[]): string[] {
  const problems: string[] = [];
  for (const unit of units) {
    const id = unit.meta?.unitId ?? "(missing unitId)";
    if (!unit.meta?.unitId) problems.push(`${source}: a unit has no meta.unitId`);
    if (!Array.isArray(unit.lessons) || unit.lessons.length === 0) {
      problems.push(`${source}/${id}: no lessons`);
      continue;
    }
    if (!unit.quiz || !Array.isArray(unit.quiz.A) || unit.quiz.A.length === 0) {
      problems.push(`${source}/${id}: Quiz A missing or empty`);
    }
    if (!unit.quiz || !Array.isArray(unit.quiz.B) || unit.quiz.B.length === 0) {
      problems.push(`${source}/${id}: Quiz B missing or empty`);
    }
    for (const lesson of unit.lessons) {
      if (!unit.data || !unit.data[lesson.id]) {
        problems.push(`${source}/${id}: lesson ${lesson.id} has no data entry`);
      }
    }
  }
  return problems;
}

describe("catalog walk", () => {
  it("every registered unit is complete in every source", () => {
    const problems = SOURCES.flatMap(([name, units]) => problemsIn(name, units));
    expect(problems).toEqual([]);
  });

  it("covers the expected catalogue size (sanity floor)", () => {
    const distinct = new Set<UnitCatalog>();
    for (const [, units] of SOURCES) for (const u of units) distinct.add(u);
    // 746 Canadian lessons + 89 US-only lessons live in these units;
    // the floor guards against a source silently importing empty.
    expect(distinct.size).toBeGreaterThan(200);
    const lessons = new Set<string>();
    for (const u of distinct) for (const l of u.lessons) lessons.add(l.id);
    expect(lessons.size).toBeGreaterThan(800);
  });
});

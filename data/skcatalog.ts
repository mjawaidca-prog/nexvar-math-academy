// SK-only unit registry (SK-0, 2026-11-15; gap units integrated
// 2026-11-15).
//
// Saskatchewan-only lessons (the mapping audit's gap lessons for the
// five teachable outcomes — N1.6, SS2.2, SP5.2, SS9.1, SP9.3) are
// authored in the same per-unit folder shape as data/g3u01/ and
// registered here, mirroring data/bccatalog.ts. The generic
// /sk/[grade] routes, the /sk catalogue (lib/sk.ts) and the public
// /curriculum/sk map all read from here. The remaining two hard
// gaps, N6.9 and SP9.4 (First Nations & Métis research-and-present
// outcomes), are deliberately NOT authored — excluded by decision;
// the public map lists them as In development.
import { buildUnit, type UnitCatalog } from "./catalog";
import { SKG1U01_META, SKG1U01_LESSONS, SKG1U01_DATA, SKG1U01_QUIZ } from "./skg1u01/index";
import { SKG2U01_META, SKG2U01_LESSONS, SKG2U01_DATA, SKG2U01_QUIZ } from "./skg2u01/index";
import { SKG5U01_META, SKG5U01_LESSONS, SKG5U01_DATA, SKG5U01_QUIZ } from "./skg5u01/index";
import { SKG9U01_META, SKG9U01_LESSONS, SKG9U01_DATA, SKG9U01_QUIZ } from "./skg9u01/index";
import { SKG9U02_META, SKG9U02_LESSONS, SKG9U02_DATA, SKG9U02_QUIZ } from "./skg9u02/index";

export type { UnitCatalog };
export type SKUnitCatalog = UnitCatalog;

const SK_UNIT_CATALOG: Record<string, UnitCatalog> = {
  skg1u01: buildUnit(SKG1U01_META, SKG1U01_LESSONS, SKG1U01_DATA, SKG1U01_QUIZ),
  skg2u01: buildUnit(SKG2U01_META, SKG2U01_LESSONS, SKG2U01_DATA, SKG2U01_QUIZ),
  skg5u01: buildUnit(SKG5U01_META, SKG5U01_LESSONS, SKG5U01_DATA, SKG5U01_QUIZ),
  skg9u01: buildUnit(SKG9U01_META, SKG9U01_LESSONS, SKG9U01_DATA, SKG9U01_QUIZ),
  skg9u02: buildUnit(SKG9U02_META, SKG9U02_LESSONS, SKG9U02_DATA, SKG9U02_QUIZ),
};

/** The Saskatchewan outcome (code) each SK-only lesson primarily
 *  serves, with its SK grade key — used by lib/sk.ts to synthesize
 *  the lesson's placement and by the public SK curriculum map to
 *  count the lesson under its outcome. Mirrors
 *  BC_ONLY_LESSON_STATEMENT in data/bccatalog.ts. (The staging
 *  registry in sk-expansion/new-lessons/skcatalog.ts carries each
 *  outcome's verbatim text alongside the code; the text itself
 *  lives in lib/sk-placements.ts SK_OUTCOMES, keyed by this code,
 *  which is what the public map renders.) */
export const SK_ONLY_LESSON_OUTCOME: Record<string, { grade: string; outcome: string }> = {
  "skg1u01-1": { grade: "1", outcome: "N1.6" },
  "skg1u01-2": { grade: "1", outcome: "N1.6" },
  "skg2u01-1": { grade: "2", outcome: "SS2.2" },
  "skg2u01-2": { grade: "2", outcome: "SS2.2" },
  "skg5u01-1": { grade: "5", outcome: "SP5.2" },
  "skg5u01-2": { grade: "5", outcome: "SP5.2" },
  "skg9u01-1": { grade: "9", outcome: "SS9.1" },
  "skg9u01-2": { grade: "9", outcome: "SS9.1" },
  "skg9u01-3": { grade: "9", outcome: "SS9.1" },
  "skg9u02-1": { grade: "9", outcome: "SP9.3" },
  "skg9u02-2": { grade: "9", outcome: "SP9.3" },
};

export const SK_ONLY_UNITS: UnitCatalog[] = Object.values(SK_UNIT_CATALOG);

export const SK_ONLY_UNIT_IDS: string[] = SK_ONLY_UNITS.map((u) => u.meta.unitId);

export function getSKUnit(unitId: string): UnitCatalog | undefined {
  return SK_UNIT_CATALOG[unitId];
}

export function getSKUnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: UnitCatalog["lessons"][number]; content: UnitCatalog["data"][string] } | undefined {
  const unit = getSKUnit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

/** The /sk route grade param for an SK-only unit id:
 *  skg3u02 → "g3" · skfp10u01 → "fp10" · skwa10u01 → "wa10". */
export function skGradeParamOfUnit(unitId: string): string {
  if (unitId.startsWith("skfp")) return "fp10";
  if (unitId.startsWith("skwa")) return "wa10";
  const m = unitId.match(/^skg(\d{1,2})u/);
  return m ? `g${m[1]}` : "";
}

/** Reverse: the SK grade key ("1".."9" | "10-FP" | "10-WA") for a
 *  /sk route grade param ("g1".."g9" | "fp10" | "wa10"). */
export function skGradeKeyOfParam(param: string): string | null {
  if (param === "fp10") return "10-FP";
  if (param === "wa10") return "10-WA";
  const m = param.match(/^g(\d{1,2})$/);
  return m ? m[1] : null;
}

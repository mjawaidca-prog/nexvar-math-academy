// BC-only unit registry (BC-0, 2026-11-14; units integrated same night).
//
// BC-only lessons (the audit's gap lessons) are authored in the same
// per-unit folder shape as data/g3u01/ and registered here, mirroring
// data/g3catalog.ts. The generic /bc/[grade] routes, the /bc catalogue
// (lib/bc.ts) and the public /curriculum/bc map all read from here.
import { buildUnit, type UnitCatalog } from "./catalog";
import { BCG1U01_META, BCG1U01_LESSONS, BCG1U01_DATA, BCG1U01_QUIZ } from "./bcg1u01/index";
import { BCG2U01_META, BCG2U01_LESSONS, BCG2U01_DATA, BCG2U01_QUIZ } from "./bcg2u01/index";
import { BCG3U01_META, BCG3U01_LESSONS, BCG3U01_DATA, BCG3U01_QUIZ } from "./bcg3u01/index";
import { BCG3U02_META, BCG3U02_LESSONS, BCG3U02_DATA, BCG3U02_QUIZ } from "./bcg3u02/index";
import { BCG3U03_META, BCG3U03_LESSONS, BCG3U03_DATA, BCG3U03_QUIZ } from "./bcg3u03/index";
import { BCG5U01_META, BCG5U01_LESSONS, BCG5U01_DATA, BCG5U01_QUIZ } from "./bcg5u01/index";
import { BCG6U01_META, BCG6U01_LESSONS, BCG6U01_DATA, BCG6U01_QUIZ } from "./bcg6u01/index";
import { BCG6U02_META, BCG6U02_LESSONS, BCG6U02_DATA, BCG6U02_QUIZ } from "./bcg6u02/index";
import { BCG7U01_META, BCG7U01_LESSONS, BCG7U01_DATA, BCG7U01_QUIZ } from "./bcg7u01/index";
import { BCG8U01_META, BCG8U01_LESSONS, BCG8U01_DATA, BCG8U01_QUIZ } from "./bcg8u01/index";
import { BCG9U01_META, BCG9U01_LESSONS, BCG9U01_DATA, BCG9U01_QUIZ } from "./bcg9u01/index";
import { BCG9U02_META, BCG9U02_LESSONS, BCG9U02_DATA, BCG9U02_QUIZ } from "./bcg9u02/index";
import { BFPCU01_META, BFPCU01_LESSONS, BFPCU01_DATA, BFPCU01_QUIZ } from "./bcfpcu01/index";
import { BCWPMU01_META, BCWPMU01_LESSONS, BCWPMU01_DATA, BCWPMU01_QUIZ } from "./bcwpmu01/index";
import { BCWPMU02_META, BCWPMU02_LESSONS, BCWPMU02_DATA, BCWPMU02_QUIZ } from "./bcwpmu02/index";

export type { UnitCatalog };
export type BCUnitCatalog = UnitCatalog;

const BC_UNIT_CATALOG: Record<string, UnitCatalog> = {
  bcg1u01: buildUnit(BCG1U01_META, BCG1U01_LESSONS, BCG1U01_DATA, BCG1U01_QUIZ),
  bcg2u01: buildUnit(BCG2U01_META, BCG2U01_LESSONS, BCG2U01_DATA, BCG2U01_QUIZ),
  bcg3u01: buildUnit(BCG3U01_META, BCG3U01_LESSONS, BCG3U01_DATA, BCG3U01_QUIZ),
  bcg3u02: buildUnit(BCG3U02_META, BCG3U02_LESSONS, BCG3U02_DATA, BCG3U02_QUIZ),
  bcg3u03: buildUnit(BCG3U03_META, BCG3U03_LESSONS, BCG3U03_DATA, BCG3U03_QUIZ),
  bcg5u01: buildUnit(BCG5U01_META, BCG5U01_LESSONS, BCG5U01_DATA, BCG5U01_QUIZ),
  bcg6u01: buildUnit(BCG6U01_META, BCG6U01_LESSONS, BCG6U01_DATA, BCG6U01_QUIZ),
  bcg6u02: buildUnit(BCG6U02_META, BCG6U02_LESSONS, BCG6U02_DATA, BCG6U02_QUIZ),
  bcg7u01: buildUnit(BCG7U01_META, BCG7U01_LESSONS, BCG7U01_DATA, BCG7U01_QUIZ),
  bcg8u01: buildUnit(BCG8U01_META, BCG8U01_LESSONS, BCG8U01_DATA, BCG8U01_QUIZ),
  bcg9u01: buildUnit(BCG9U01_META, BCG9U01_LESSONS, BCG9U01_DATA, BCG9U01_QUIZ),
  bcg9u02: buildUnit(BCG9U02_META, BCG9U02_LESSONS, BCG9U02_DATA, BCG9U02_QUIZ),
  bcfpcu01: buildUnit(BFPCU01_META, BFPCU01_LESSONS, BFPCU01_DATA, BFPCU01_QUIZ),
  bcwpmu01: buildUnit(BCWPMU01_META, BCWPMU01_LESSONS, BCWPMU01_DATA, BCWPMU01_QUIZ),
  bcwpmu02: buildUnit(BCWPMU02_META, BCWPMU02_LESSONS, BCWPMU02_DATA, BCWPMU02_QUIZ),
};

/** The BC Content statement (verbatim) each BC-only lesson primarily
 *  serves, with its BC grade key — used by lib/bc.ts so the public BC
 *  curriculum map counts these lessons under their statements. */
export const BC_ONLY_LESSON_STATEMENT: Record<string, { grade: string; statement: string }> = {
  "bcg1u01-1": { grade: "1", statement: "likelihood of familiar life events" },
  "bcg2u01-1": { grade: "2", statement: "likelihood of familiar life events" },
  "bcg3u01-1": { grade: "3", statement: "likelihood of simulated events" },
  "bcg3u02-1": { grade: "3", statement: "measurement, using standard units" },
  "bcg3u02-2": { grade: "3", statement: "measurement, using standard units" },
  "bcg3u02-3": { grade: "3", statement: "measurement, using standard units" },
  "bcg3u03-1": { grade: "3", statement: "construction of 3D objects" },
  "bcg5u01-1": { grade: "5", statement: "financial literacy" },
  "bcg6u01-1": { grade: "6", statement: "financial literacy" },
  "bcg6u02-1": { grade: "6", statement: "line graphs" },
  "bcg6u02-2": { grade: "6", statement: "line graphs" },
  "bcg7u01-1": { grade: "7", statement: "financial literacy" },
  "bcg8u01-1": { grade: "8", statement: "square and cube roots" },
  "bcg9u01-1": { grade: "9", statement: "financial literacy" },
  "bcg9u01-2": { grade: "9", statement: "financial literacy" },
  "bcg9u02-1": { grade: "9", statement: "statistics" },
  "bcfpcu01-1": { grade: "10-FPC", statement: "arithmetic sequences" },
  "bcwpmu01-1": { grade: "10-WPM", statement: "experimental probability" },
  "bcwpmu02-1": { grade: "10-WPM", statement: "central tendency" },
  "bcwpmu02-2": { grade: "10-WPM", statement: "create, interpret, and critique graphs" },
};

export const BC_ONLY_UNITS: UnitCatalog[] = Object.values(BC_UNIT_CATALOG);

export const BC_ONLY_UNIT_IDS: string[] = BC_ONLY_UNITS.map((u) => u.meta.unitId);

export function getBCUnit(unitId: string): UnitCatalog | undefined {
  return BC_UNIT_CATALOG[unitId];
}

export function getBCUnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: UnitCatalog["lessons"][number]; content: UnitCatalog["data"][string] } | undefined {
  const unit = getBCUnit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

/** The /bc route grade param for a BC-only unit id:
 *  bcg3u02 → "g3" · bcfpcu01 → "fpc" · bcwpmu01 → "wpm". */
export function bcGradeParamOfUnit(unitId: string): string {
  if (unitId.startsWith("bcfpc")) return "fpc";
  if (unitId.startsWith("bcwpm")) return "wpm";
  const m = unitId.match(/^bcg(\d{1,2})u/);
  return m ? `g${m[1]}` : "";
}

/** Reverse: the BC grade key ("1".."9" | "10-FPC" | "10-WPM") for a
 *  /bc route grade param ("g1".."g9" | "fpc" | "wpm"). */
export function bcGradeKeyOfParam(param: string): string | null {
  if (param === "fpc") return "10-FPC";
  if (param === "wpm") return "10-WPM";
  const m = param.match(/^g(\d{1,2})$/);
  return m ? m[1] : null;
}

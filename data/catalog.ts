// Catalog registry for units U01–U03 and U05–U10 (U04 keeps its own
// registry in data/lessons/index.ts — its routes predate the generic
// [unitId] routes).
// Each unit module under data/<unit>/ exports META / LESSONS / DATA / QUIZ;
// this file normalises them into one shape for the generic routes.
import type { Lesson, PracticeItem } from "./u04";
import type { Teaching, VocabTerm } from "./lessons/index";
import { U01_META, U01_LESSONS, U01_DATA, U01_QUIZ } from "./u01/index";
import { U02_META, U02_LESSONS, U02_DATA, U02_QUIZ } from "./u02/index";
import { U03_META, U03_LESSONS, U03_DATA, U03_QUIZ } from "./u03/index";
import { U05_META, U05_LESSONS, U05_DATA, U05_QUIZ } from "./u05/index";
import { U06_META, U06_LESSONS, U06_DATA, U06_QUIZ } from "./u06/index";
import { U07_META, U07_LESSONS, U07_DATA, U07_QUIZ } from "./u07/index";
import { U08_META, U08_LESSONS, U08_DATA, U08_QUIZ } from "./u08/index";
import { U09_META, U09_LESSONS, U09_DATA, U09_QUIZ } from "./u09/index";
import { U10_META, U10_LESSONS, U10_DATA, U10_QUIZ } from "./u10/index";

export interface UnitMeta {
  unitId: string;
  unitSlug: string;
  title: string;
  outcome: string;
  badge: string;
}

export interface CatalogLessonData {
  goal: string;
  vocab: VocabTerm[];
  teaching: Teaching;
  items: PracticeItem[];
}

export interface UnitCatalog {
  meta: UnitMeta;
  lessons: Lesson[];
  data: Record<string, CatalogLessonData>;
  quiz: { A: PracticeItem[]; B: PracticeItem[] };
}

export function buildUnit(
  meta: UnitMeta,
  lessons: { id: string; code: string; title: string; outcome?: string }[],
  data: Record<string, CatalogLessonData>,
  quiz: { A: PracticeItem[]; B: PracticeItem[] },
): UnitCatalog {
  return {
    meta,
    // U01's lesson list carries no per-lesson outcome; fall back to the unit's.
    lessons: lessons.map((l) => ({ ...l, outcome: l.outcome ?? meta.outcome })),
    data,
    quiz,
  };
}

export const UNIT_CATALOG: Record<string, UnitCatalog> = {
  u01: buildUnit(U01_META, U01_LESSONS, U01_DATA, U01_QUIZ),
  u02: buildUnit(U02_META, U02_LESSONS, U02_DATA, U02_QUIZ),
  u03: buildUnit(U03_META, U03_LESSONS, U03_DATA, U03_QUIZ),
  u05: buildUnit(U05_META, U05_LESSONS, U05_DATA, U05_QUIZ),
  u06: buildUnit(U06_META, U06_LESSONS, U06_DATA, U06_QUIZ),
  u07: buildUnit(U07_META, U07_LESSONS, U07_DATA, U07_QUIZ),
  u08: buildUnit(U08_META, U08_LESSONS, U08_DATA, U08_QUIZ),
  u09: buildUnit(U09_META, U09_LESSONS, U09_DATA, U09_QUIZ),
  u10: buildUnit(U10_META, U10_LESSONS, U10_DATA, U10_QUIZ),
};

export const ALL_UNITS: UnitCatalog[] = [
  UNIT_CATALOG.u01,
  UNIT_CATALOG.u02,
  UNIT_CATALOG.u03,
  UNIT_CATALOG.u05,
  UNIT_CATALOG.u06,
  UNIT_CATALOG.u07,
  UNIT_CATALOG.u08,
  UNIT_CATALOG.u09,
  UNIT_CATALOG.u10,
];

export const ALL_UNIT_IDS: string[] = ALL_UNITS.map((u) => u.meta.unitId);

export function getUnit(unitId: string): UnitCatalog | undefined {
  return UNIT_CATALOG[unitId];
}

export function getUnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: CatalogLessonData } | undefined {
  const unit = getUnit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

/** Item numbers flagged as mastery gates in an item set. */
export function gateItemsOfItems(items: PracticeItem[]): number[] {
  return items.filter((i) => i.gate).map((i) => i.n);
}

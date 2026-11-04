// Catalog registry for Grade 4 units G4U01–G4U12 — the Grade 4 mirror of
// data/catalog.ts. Each unit module under data/g4u<NN>/ exports
// META / LESSONS / DATA / QUIZ in the same shape as the Grade 6 units;
// this file normalises them with the same buildUnit() used for Grade 6
// and serves the /g4/* routes and the /grades/4 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { G4U01_META, G4U01_LESSONS, G4U01_DATA, G4U01_QUIZ } from "./g4u01/index";
import { G4U02_META, G4U02_LESSONS, G4U02_DATA, G4U02_QUIZ } from "./g4u02/index";
import { G4U03_META, G4U03_LESSONS, G4U03_DATA, G4U03_QUIZ } from "./g4u03/index";
import { G4U04_META, G4U04_LESSONS, G4U04_DATA, G4U04_QUIZ } from "./g4u04/index";
import { G4U05_META, G4U05_LESSONS, G4U05_DATA, G4U05_QUIZ } from "./g4u05/index";
import { G4U06_META, G4U06_LESSONS, G4U06_DATA, G4U06_QUIZ } from "./g4u06/index";
import { G4U07_META, G4U07_LESSONS, G4U07_DATA, G4U07_QUIZ } from "./g4u07/index";
import { G4U08_META, G4U08_LESSONS, G4U08_DATA, G4U08_QUIZ } from "./g4u08/index";
import { G4U09_META, G4U09_LESSONS, G4U09_DATA, G4U09_QUIZ } from "./g4u09/index";
import { G4U10_META, G4U10_LESSONS, G4U10_DATA, G4U10_QUIZ } from "./g4u10/index";
import { G4U11_META, G4U11_LESSONS, G4U11_DATA, G4U11_QUIZ } from "./g4u11/index";
import { G4U12_META, G4U12_LESSONS, G4U12_DATA, G4U12_QUIZ } from "./g4u12/index";

export type { UnitCatalog };
export type G4UnitCatalog = UnitCatalog;

export const G4_UNIT_CATALOG: Record<string, UnitCatalog> = {
  g4u01: buildUnit(G4U01_META, G4U01_LESSONS, G4U01_DATA, G4U01_QUIZ),
  g4u02: buildUnit(G4U02_META, G4U02_LESSONS, G4U02_DATA, G4U02_QUIZ),
  g4u03: buildUnit(G4U03_META, G4U03_LESSONS, G4U03_DATA, G4U03_QUIZ),
  g4u04: buildUnit(G4U04_META, G4U04_LESSONS, G4U04_DATA, G4U04_QUIZ),
  g4u05: buildUnit(G4U05_META, G4U05_LESSONS, G4U05_DATA, G4U05_QUIZ),
  g4u06: buildUnit(G4U06_META, G4U06_LESSONS, G4U06_DATA, G4U06_QUIZ),
  g4u07: buildUnit(G4U07_META, G4U07_LESSONS, G4U07_DATA, G4U07_QUIZ),
  g4u08: buildUnit(G4U08_META, G4U08_LESSONS, G4U08_DATA, G4U08_QUIZ),
  g4u09: buildUnit(G4U09_META, G4U09_LESSONS, G4U09_DATA, G4U09_QUIZ),
  g4u10: buildUnit(G4U10_META, G4U10_LESSONS, G4U10_DATA, G4U10_QUIZ),
  g4u11: buildUnit(G4U11_META, G4U11_LESSONS, G4U11_DATA, G4U11_QUIZ),
  g4u12: buildUnit(G4U12_META, G4U12_LESSONS, G4U12_DATA, G4U12_QUIZ),
};

export const G4_ALL_UNITS: UnitCatalog[] = [
  G4_UNIT_CATALOG.g4u01,
  G4_UNIT_CATALOG.g4u02,
  G4_UNIT_CATALOG.g4u03,
  G4_UNIT_CATALOG.g4u04,
  G4_UNIT_CATALOG.g4u05,
  G4_UNIT_CATALOG.g4u06,
  G4_UNIT_CATALOG.g4u07,
  G4_UNIT_CATALOG.g4u08,
  G4_UNIT_CATALOG.g4u09,
  G4_UNIT_CATALOG.g4u10,
  G4_UNIT_CATALOG.g4u11,
  G4_UNIT_CATALOG.g4u12,
];

export const G4_ALL_UNIT_IDS: string[] = G4_ALL_UNITS.map((u) => u.meta.unitId);

export function getG4Unit(unitId: string): UnitCatalog | undefined {
  return G4_UNIT_CATALOG[unitId];
}

export function getG4UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getG4Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/4 course page — the Grade 4 counterpart of
// GRADE6_UNITS in data/u04.ts, derived from the G4 units' META data above
// (short outcome codes and one-line notes per unit).
export const GRADE4_UNITS: UnitInfo[] = [
  { id: "g4u01", title: G4U01_META.title, outcomes: "4N1", lessons: G4U01_LESSONS.length, notes: "Place value to 1 000 000 with tenths and hundredths; the value of each digit and composing numbers many ways; comparing, ordering and rounding; money — cents as dollars in decimal notation" },
  { id: "g4u02", title: G4U02_META.title, outcomes: "4N2", lessons: G4U02_LESSONS.length, notes: "Adding and subtracting with the standard algorithm within 10 000, including decimals to hundredths; estimation — is the answer reasonable?; money problems clinic" },
  { id: "g4u03", title: G4U03_META.title, outcomes: "4N3", lessons: G4U03_LESSONS.length, notes: "Factors of a number within 100; the first five multiples; prime or composite — 0 and 1 are neither; greatest common factor within 100" },
  { id: "g4u04", title: G4U04_META.title, outcomes: "4N4", lessons: G4U04_LESSONS.length, notes: "Number facts to 12 and patterns in multiplying/dividing by 10, 100, 1000; multiplying and dividing 3-digit by 1-digit numbers; estimating products and quotients; problem-solving clinic" },
  { id: "g4u05", title: G4U05_META.title, outcomes: "4N5", lessons: G4U05_LESSONS.length, notes: "Equivalent fractions — partitioning the whole; simplest form; comparing and ordering fractions; fractions and decimals with denominators of 10 and 100 only; equivalence on the number line" },
  { id: "g4u06", title: G4U06_META.title, outcomes: "4N6", lessons: G4U06_LESSONS.length, notes: "What a percent means — one percent is one hundredth; fraction, decimal and percent as the same relationship three ways; comparing percentages within 100% (interpretation and conversion only)" },
  { id: "g4u07", title: G4U07_META.title, outcomes: "4A1", lessons: G4U07_LESSONS.length, notes: "Order of operations — multiply and divide before add and subtract; writing equations with one operation; preservation of equality — the balance model; solving one-operation equations" },
  { id: "g4u08", title: G4U08_META.title, outcomes: "4G1", lessons: G4U08_LESSONS.length, notes: "Sides of polygons — parallel, equal, perpendicular; triangles by side and by angle; the quadrilateral hierarchy; complementary and supplementary angles; faces of prisms" },
  { id: "g4u09", title: G4U09_META.title, outcomes: "4M1, 4M2", lessons: G4U09_LESSONS.length, notes: "Area by tiling and the rectangle formula (cm²); estimating area with a square-centimetre referent; angles — degrees and the four classes; measuring with a protractor; angle benchmarks as fractions of a circle" },
  { id: "g4u10", title: G4U10_META.title, outcomes: "4P1", lessons: G4U10_LESSONS.length, notes: "Arithmetic sequences — initial term and constant change; geometric sequences; Fibonacci, triangular numbers and square numbers; creating and explaining sequences" },
  { id: "g4u11", title: G4U11_META.title, outcomes: "4T1", lessons: G4U11_LESSONS.length, notes: "Time of day in fractions — quarter past, half past, quarter to; determining duration from start time to end time; converting hours, minutes and seconds; duration problem solving" },
  { id: "g4u12", title: G4U12_META.title, outcomes: "4ST1", lessons: G4U12_LESSONS.length, notes: "The statistical process — question, collect, represent, interpret; many-to-one correspondence and choosing a scale; pictographs, bar graphs and dot plots; what scale does to the story" },
];

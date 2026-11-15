// US-only unit registry (US-2a elementary + US-2b middle school +
// US-3 high school gap units; integrated 2026-11-15).
//
// US-only lessons (the US audit's zero-coverage gap lessons) are
// authored in the same per-unit folder shape as data/g3u01/ and
// registered here, mirroring data/bccatalog.ts. The generic /us
// routes resolve their content through data/usregistry.ts (which
// merges this catalogue), the US catalogue views in lib/us.ts group
// them at their US placements, and the public /curriculum/us map
// counts them under their CCSS standards via US_ONLY_LESSON_CC.
import { buildUnit, type UnitCatalog } from "./catalog";
import { USG1U01_META, USG1U01_LESSONS, USG1U01_DATA, USG1U01_QUIZ } from "./usg1u01/index";
import { USG1U02_META, USG1U02_LESSONS, USG1U02_DATA, USG1U02_QUIZ } from "./usg1u02/index";
import { USG2U01_META, USG2U01_LESSONS, USG2U01_DATA, USG2U01_QUIZ } from "./usg2u01/index";
import { USG2U02_META, USG2U02_LESSONS, USG2U02_DATA, USG2U02_QUIZ } from "./usg2u02/index";
import { USG2U03_META, USG2U03_LESSONS, USG2U03_DATA, USG2U03_QUIZ } from "./usg2u03/index";
import { USG2U04_META, USG2U04_LESSONS, USG2U04_DATA, USG2U04_QUIZ } from "./usg2u04/index";
import { USG3U01_META, USG3U01_LESSONS, USG3U01_DATA, USG3U01_QUIZ } from "./usg3u01/index";
import { USG3U02_META, USG3U02_LESSONS, USG3U02_DATA, USG3U02_QUIZ } from "./usg3u02/index";
import { USG3U03_META, USG3U03_LESSONS, USG3U03_DATA, USG3U03_QUIZ } from "./usg3u03/index";
import { USG4U01_META, USG4U01_LESSONS, USG4U01_DATA, USG4U01_QUIZ } from "./usg4u01/index";
import { USG4U02_META, USG4U02_LESSONS, USG4U02_DATA, USG4U02_QUIZ } from "./usg4u02/index";
import { USG4U03_META, USG4U03_LESSONS, USG4U03_DATA, USG4U03_QUIZ } from "./usg4u03/index";
import { USG5U01_META, USG5U01_LESSONS, USG5U01_DATA, USG5U01_QUIZ } from "./usg5u01/index";
import { USG5U02_META, USG5U02_LESSONS, USG5U02_DATA, USG5U02_QUIZ } from "./usg5u02/index";
import { USG5U03_META, USG5U03_LESSONS, USG5U03_DATA, USG5U03_QUIZ } from "./usg5u03/index";
import { USG6U01_META, USG6U01_LESSONS, USG6U01_DATA, USG6U01_QUIZ } from "./usg6u01/index";
import { USG6U02_META, USG6U02_LESSONS, USG6U02_DATA, USG6U02_QUIZ } from "./usg6u02/index";
import { USG6U03_META, USG6U03_LESSONS, USG6U03_DATA, USG6U03_QUIZ } from "./usg6u03/index";
import { USG6U04_META, USG6U04_LESSONS, USG6U04_DATA, USG6U04_QUIZ } from "./usg6u04/index";
import { USG7U01_META, USG7U01_LESSONS, USG7U01_DATA, USG7U01_QUIZ } from "./usg7u01/index";
import { USG7U02_META, USG7U02_LESSONS, USG7U02_DATA, USG7U02_QUIZ } from "./usg7u02/index";
import { USG7U03_META, USG7U03_LESSONS, USG7U03_DATA, USG7U03_QUIZ } from "./usg7u03/index";
import { USG7U04_META, USG7U04_LESSONS, USG7U04_DATA, USG7U04_QUIZ } from "./usg7u04/index";
import { USG8U01_META, USG8U01_LESSONS, USG8U01_DATA, USG8U01_QUIZ } from "./usg8u01/index";
import { USG8U02_META, USG8U02_LESSONS, USG8U02_DATA, USG8U02_QUIZ } from "./usg8u02/index";
import { USG8U03_META, USG8U03_LESSONS, USG8U03_DATA, USG8U03_QUIZ } from "./usg8u03/index";
import { USG8U04_META, USG8U04_LESSONS, USG8U04_DATA, USG8U04_QUIZ } from "./usg8u04/index";
import { USALG1U01_META, USALG1U01_LESSONS, USALG1U01_DATA, USALG1U01_QUIZ } from "./usalg1u01/index";
import { USALG1U02_META, USALG1U02_LESSONS, USALG1U02_DATA, USALG1U02_QUIZ } from "./usalg1u02/index";
import { USALG1U03_META, USALG1U03_LESSONS, USALG1U03_DATA, USALG1U03_QUIZ } from "./usalg1u03/index";
import { USGEOU01_META, USGEOU01_LESSONS, USGEOU01_DATA, USGEOU01_QUIZ } from "./usgeou01/index";
import { USGEOU02_META, USGEOU02_LESSONS, USGEOU02_DATA, USGEOU02_QUIZ } from "./usgeou02/index";
import { USGEOU03_META, USGEOU03_LESSONS, USGEOU03_DATA, USGEOU03_QUIZ } from "./usgeou03/index";
import { USGEOU04_META, USGEOU04_LESSONS, USGEOU04_DATA, USGEOU04_QUIZ } from "./usgeou04/index";

export type { UnitCatalog };
export type USUnitCatalog = UnitCatalog;

const US_ONLY_UNIT_CATALOG: Record<string, UnitCatalog> = {
  usg1u01: buildUnit(USG1U01_META, USG1U01_LESSONS, USG1U01_DATA, USG1U01_QUIZ),
  usg1u02: buildUnit(USG1U02_META, USG1U02_LESSONS, USG1U02_DATA, USG1U02_QUIZ),
  usg2u01: buildUnit(USG2U01_META, USG2U01_LESSONS, USG2U01_DATA, USG2U01_QUIZ),
  usg2u02: buildUnit(USG2U02_META, USG2U02_LESSONS, USG2U02_DATA, USG2U02_QUIZ),
  usg2u03: buildUnit(USG2U03_META, USG2U03_LESSONS, USG2U03_DATA, USG2U03_QUIZ),
  usg2u04: buildUnit(USG2U04_META, USG2U04_LESSONS, USG2U04_DATA, USG2U04_QUIZ),
  usg3u01: buildUnit(USG3U01_META, USG3U01_LESSONS, USG3U01_DATA, USG3U01_QUIZ),
  usg3u02: buildUnit(USG3U02_META, USG3U02_LESSONS, USG3U02_DATA, USG3U02_QUIZ),
  usg3u03: buildUnit(USG3U03_META, USG3U03_LESSONS, USG3U03_DATA, USG3U03_QUIZ),
  usg4u01: buildUnit(USG4U01_META, USG4U01_LESSONS, USG4U01_DATA, USG4U01_QUIZ),
  usg4u02: buildUnit(USG4U02_META, USG4U02_LESSONS, USG4U02_DATA, USG4U02_QUIZ),
  usg4u03: buildUnit(USG4U03_META, USG4U03_LESSONS, USG4U03_DATA, USG4U03_QUIZ),
  usg5u01: buildUnit(USG5U01_META, USG5U01_LESSONS, USG5U01_DATA, USG5U01_QUIZ),
  usg5u02: buildUnit(USG5U02_META, USG5U02_LESSONS, USG5U02_DATA, USG5U02_QUIZ),
  usg5u03: buildUnit(USG5U03_META, USG5U03_LESSONS, USG5U03_DATA, USG5U03_QUIZ),
  usg6u01: buildUnit(USG6U01_META, USG6U01_LESSONS, USG6U01_DATA, USG6U01_QUIZ),
  usg6u02: buildUnit(USG6U02_META, USG6U02_LESSONS, USG6U02_DATA, USG6U02_QUIZ),
  usg6u03: buildUnit(USG6U03_META, USG6U03_LESSONS, USG6U03_DATA, USG6U03_QUIZ),
  usg6u04: buildUnit(USG6U04_META, USG6U04_LESSONS, USG6U04_DATA, USG6U04_QUIZ),
  usg7u01: buildUnit(USG7U01_META, USG7U01_LESSONS, USG7U01_DATA, USG7U01_QUIZ),
  usg7u02: buildUnit(USG7U02_META, USG7U02_LESSONS, USG7U02_DATA, USG7U02_QUIZ),
  usg7u03: buildUnit(USG7U03_META, USG7U03_LESSONS, USG7U03_DATA, USG7U03_QUIZ),
  usg7u04: buildUnit(USG7U04_META, USG7U04_LESSONS, USG7U04_DATA, USG7U04_QUIZ),
  usg8u01: buildUnit(USG8U01_META, USG8U01_LESSONS, USG8U01_DATA, USG8U01_QUIZ),
  usg8u02: buildUnit(USG8U02_META, USG8U02_LESSONS, USG8U02_DATA, USG8U02_QUIZ),
  usg8u03: buildUnit(USG8U03_META, USG8U03_LESSONS, USG8U03_DATA, USG8U03_QUIZ),
  usg8u04: buildUnit(USG8U04_META, USG8U04_LESSONS, USG8U04_DATA, USG8U04_QUIZ),
  usalg1u01: buildUnit(USALG1U01_META, USALG1U01_LESSONS, USALG1U01_DATA, USALG1U01_QUIZ),
  usalg1u02: buildUnit(USALG1U02_META, USALG1U02_LESSONS, USALG1U02_DATA, USALG1U02_QUIZ),
  usalg1u03: buildUnit(USALG1U03_META, USALG1U03_LESSONS, USALG1U03_DATA, USALG1U03_QUIZ),
  usgeou01: buildUnit(USGEOU01_META, USGEOU01_LESSONS, USGEOU01_DATA, USGEOU01_QUIZ),
  usgeou02: buildUnit(USGEOU02_META, USGEOU02_LESSONS, USGEOU02_DATA, USGEOU02_QUIZ),
  usgeou03: buildUnit(USGEOU03_META, USGEOU03_LESSONS, USGEOU03_DATA, USGEOU03_QUIZ),
  usgeou04: buildUnit(USGEOU04_META, USGEOU04_LESSONS, USGEOU04_DATA, USGEOU04_QUIZ),
};

/** The CCSS standard code(s) each US-only lesson primarily serves,
 *  with its US catalogue key ("1".."8" | "algebra1" | "geometry") —
 *  used by lib/us.ts to synthesize the lesson's US placement so the
 *  catalogue views and the public /curriculum/us map count these
 *  lessons under their standards. Elementary codes are exactly the
 *  verified set from us-expansion/US-EXPANSION-PLAN.md and
 *  us-mapping-draft.csv (staged in new-lessons/uscatalog.ts);
 *  middle/high-school codes come from each lesson's outcome field,
 *  cross-checked against us-expansion/HS-ASSEMBLY.md. Folded
 *  standards (a gap standard carried inside a neighbouring unit's
 *  lesson) are marked in the lesson's unit VERIFIED.md: 3.MD.B.4's
 *  measurement-data expectation is delivered by usg4u02; 6.RP.A.3d
 *  by usg6u01-4; 6.NS.C.7d by usg6u03-3. One unit-level closure is
 *  recorded at unit scope rather than in a lesson outcome field:
 *  usgeou01 closes HSG-CO.A.1-A.5 + B.6 (HS-ASSEMBLY (b) G2), cited
 *  here under usgeou01-1 (A.1-A.5) and usgeou01-2 (B.6). */
export const US_ONLY_LESSON_CC: Record<string, { grade: string; codes: string[] }> = {
  "usg1u01-1": { grade: "1", codes: ["1.MD.B.3"] },
  "usg1u01-2": { grade: "1", codes: ["1.MD.B.3"] },
  "usg1u02-1": { grade: "1", codes: ["1.NBT.C.5"] },
  "usg1u02-2": { grade: "1", codes: ["1.NBT.C.6"] },
  "usg1u02-3": { grade: "1", codes: ["1.OA.A.2"] },
  "usg2u01-1": { grade: "2", codes: ["2.MD.C.7"] },
  "usg2u01-2": { grade: "2", codes: ["2.MD.C.7"] },
  "usg2u02-1": { grade: "2", codes: ["2.OA.C.4"] },
  "usg2u02-2": { grade: "2", codes: ["2.G.A.2"] },
  "usg2u03-1": { grade: "2", codes: ["2.NBT.B.8"] },
  "usg2u03-2": { grade: "2", codes: ["2.NBT.B.9"] },
  "usg2u04-1": { grade: "2", codes: ["2.MD.A.4"] },
  "usg2u04-2": { grade: "2", codes: ["2.MD.A.4"] },
  "usg3u01-1": { grade: "3", codes: ["3.NF.A.3a"] },
  "usg3u01-2": { grade: "3", codes: ["3.NF.A.3b"] },
  "usg3u02-1": { grade: "3", codes: ["3.NBT.A.3"] },
  "usg3u02-2": { grade: "3", codes: ["3.NBT.A.3"] },
  "usg3u03-1": { grade: "3", codes: ["3.MD.C.7d"] },
  "usg3u03-2": { grade: "3", codes: ["3.MD.D.8"] },
  "usg4u01-1": { grade: "4", codes: ["4.OA.A.1"] },
  "usg4u01-2": { grade: "4", codes: ["4.OA.A.1"] },
  "usg4u02-1": { grade: "4", codes: ["4.MD.B.4", "3.MD.B.4"] },
  "usg4u02-2": { grade: "4", codes: ["4.MD.B.4"] },
  "usg4u03-1": { grade: "4", codes: ["4.MD.C.7"] },
  "usg4u03-2": { grade: "4", codes: ["4.MD.C.7"] },
  "usg5u01-1": { grade: "5", codes: ["5.NF.B.7"] },
  "usg5u01-2": { grade: "5", codes: ["5.NF.B.7"] },
  "usg5u01-3": { grade: "5", codes: ["5.NF.B.7"] },
  "usg5u02-1": { grade: "5", codes: ["5.OA.A.2"] },
  "usg5u02-2": { grade: "5", codes: ["5.OA.A.2"] },
  "usg5u02-3": { grade: "5", codes: ["5.NBT.A.2"] },
  "usg5u03-1": { grade: "5", codes: ["5.MD.B.2"] },
  "usg5u03-2": { grade: "5", codes: ["5.MD.B.2"] },
  "usg6u01-1": { grade: "6", codes: ["6.NS.A.1"] },
  "usg6u01-2": { grade: "6", codes: ["6.NS.A.1"] },
  "usg6u01-3": { grade: "6", codes: ["6.NS.A.1"] },
  "usg6u01-4": { grade: "6", codes: ["6.RP.A.3d"] },
  "usg6u02-1": { grade: "6", codes: ["6.SP.A.2"] },
  "usg6u02-2": { grade: "6", codes: ["6.SP.A.3", "6.SP.B.5"] },
  "usg6u02-3": { grade: "6", codes: ["6.SP.A.3", "6.SP.B.5"] },
  "usg6u02-4": { grade: "6", codes: ["6.SP.B.4"] },
  "usg6u02-5": { grade: "6", codes: ["6.SP.B.4", "6.SP.B.5"] },
  "usg6u03-1": { grade: "6", codes: ["6.EE.B.8"] },
  "usg6u03-2": { grade: "6", codes: ["6.EE.B.8"] },
  "usg6u03-3": { grade: "6", codes: ["6.NS.C.7d"] },
  "usg6u04-1": { grade: "6", codes: ["6.G.A.4"] },
  "usg6u04-2": { grade: "6", codes: ["6.G.A.4"] },
  "usg7u01-1": { grade: "7", codes: ["7.SP.A.1"] },
  "usg7u01-2": { grade: "7", codes: ["7.SP.A.2"] },
  "usg7u01-3": { grade: "7", codes: ["7.SP.B.3"] },
  "usg7u01-4": { grade: "7", codes: ["7.SP.B.4"] },
  "usg7u02-1": { grade: "7", codes: ["7.RP.A.1"] },
  "usg7u02-2": { grade: "7", codes: ["7.RP.A.1"] },
  "usg7u03-1": { grade: "7", codes: ["7.EE.A.2"] },
  "usg7u03-2": { grade: "7", codes: ["7.EE.B.4b"] },
  "usg7u04-1": { grade: "7", codes: ["7.G.B.5"] },
  "usg7u04-2": { grade: "7", codes: ["7.G.A.2"] },
  "usg7u04-3": { grade: "7", codes: ["7.G.A.3"] },
  "usg8u01-1": { grade: "8", codes: ["8.EE.C.8"] },
  "usg8u01-2": { grade: "8", codes: ["8.EE.C.8"] },
  "usg8u01-3": { grade: "8", codes: ["8.EE.C.8"] },
  "usg8u01-4": { grade: "8", codes: ["8.EE.C.8"] },
  "usg8u02-1": { grade: "8", codes: ["8.SP.A.1"] },
  "usg8u02-2": { grade: "8", codes: ["8.SP.A.2"] },
  "usg8u02-3": { grade: "8", codes: ["8.SP.A.3"] },
  "usg8u02-4": { grade: "8", codes: ["8.SP.A.4"] },
  "usg8u03-1": { grade: "8", codes: ["8.EE.A.4"] },
  "usg8u03-2": { grade: "8", codes: ["8.EE.A.4"] },
  "usg8u04-1": { grade: "8", codes: ["8.G.B.8"] },
  "usg8u04-2": { grade: "8", codes: ["8.F.B.5"] },
  "usalg1u01-1": { grade: "algebra1", codes: ["HSF-LE.A.1"] },
  "usalg1u01-2": { grade: "algebra1", codes: ["HSA-SSE.B.3c", "HSF-LE.A.2"] },
  "usalg1u01-3": { grade: "algebra1", codes: ["HSF-IF.C.7e", "HSF-LE.A.3"] },
  "usalg1u02-1": { grade: "algebra1", codes: ["HSF-IF.C.7a"] },
  "usalg1u02-2": { grade: "algebra1", codes: ["HSA-SSE.B.3b", "HSF-IF.C.8a"] },
  "usalg1u02-3": { grade: "algebra1", codes: ["HSA-REI.B.4a", "HSA-REI.B.4b"] },
  "usalg1u03-1": { grade: "algebra1", codes: ["HSS-ID.B.5"] },
  "usalg1u03-2": { grade: "algebra1", codes: ["HSS-ID.B.6", "HSS-ID.C.7"] },
  "usalg1u03-3": { grade: "algebra1", codes: ["HSS-ID.C.8", "HSS-ID.C.9", "HSS-ID.A.4"] },
  "usgeou01-1": { grade: "geometry", codes: ["HSG-CO.A.1", "HSG-CO.A.2", "HSG-CO.A.3", "HSG-CO.A.4", "HSG-CO.A.5"] },
  "usgeou01-2": { grade: "geometry", codes: ["HSG-CO.B.6"] },
  "usgeou02-1": { grade: "geometry", codes: ["HSG-CO.C.9"] },
  "usgeou02-2": { grade: "geometry", codes: ["HSG-CO.C.10"] },
  "usgeou02-3": { grade: "geometry", codes: ["HSG-CO.C.11"] },
  "usgeou03-1": { grade: "geometry", codes: ["HSG-C.A.1", "HSG-C.A.2"] },
  "usgeou03-2": { grade: "geometry", codes: ["HSG-C.A.3"] },
  "usgeou03-3": { grade: "geometry", codes: ["HSG-C.B.5", "HSG-GPE.A.1"] },
  "usgeou04-1": { grade: "geometry", codes: ["HSG-SRT.A.1"] },
  "usgeou04-2": { grade: "geometry", codes: ["HSG-SRT.A.2"] },
};

export const US_ONLY_UNITS: UnitCatalog[] = Object.values(US_ONLY_UNIT_CATALOG);

export const US_ONLY_UNIT_IDS: string[] = US_ONLY_UNITS.map((u) => u.meta.unitId);

export function getUSOnlyUnit(unitId: string): UnitCatalog | undefined {
  return US_ONLY_UNIT_CATALOG[unitId];
}

export function getUSOnlyUnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: UnitCatalog["lessons"][number]; content: UnitCatalog["data"][string] } | undefined {
  const unit = getUSOnlyUnit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

/**
 * The Guided Classes (house classes, Nov 2026): one class per grade,
 * taught under the academy's own teacher account ("Nexvar Learning
 * Team", hello@nexvarlab.com). The class names carry the guide
 * persona — Maple, the coach students already meet in lessons. Codes
 * are the live class codes from the production classes table
 * (created 2026-11-08); the /guided page and the dashboard choice
 * card join through these.
 *
 * Two ways to learn, one subscription: self-paced is the base;
 * joining a Guided Class adds a weekly plan set and monitored by the
 * Nexvar learning team — included free with any account.
 */
export interface GuidedClass {
  grade: number;
  name: string;
  code: string;
}

export const GUIDED_CLASSES: GuidedClass[] = [
  { grade: 1, name: "Maple's Grade 1 Class", code: "S6D5EE" },
  { grade: 2, name: "Maple's Grade 2 Class", code: "B7FRV2" },
  { grade: 3, name: "Maple's Grade 3 Class", code: "US3WDT" },
  { grade: 4, name: "Maple's Grade 4 Class", code: "5D9MZP" },
  { grade: 5, name: "Maple's Grade 5 Class", code: "B8G7HH" },
  { grade: 6, name: "Maple's Grade 6 Class", code: "P9YAMH" },
  { grade: 7, name: "Maple's Grade 7 Class", code: "JTDC35" },
  { grade: 8, name: "Maple's Grade 8 Class", code: "HYQFBQ" },
  { grade: 9, name: "Maple's Grade 9 Class", code: "2UKEKM" },
  { grade: 10, name: "Maple's Grade 10 Class", code: "XNWPH9" },
];

export function guidedClassForGrade(grade: number): GuidedClass | null {
  return GUIDED_CLASSES.find((g) => g.grade === grade) ?? null;
}

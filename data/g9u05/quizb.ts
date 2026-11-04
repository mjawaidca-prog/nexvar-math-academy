// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G9U05-triangles.md (outcome AB-G9-9G1.1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle ABC has sides 5, 12, 13. Triangle DEF has sides 12, 13, 5. Are the triangles congruent? Name the criterion.",
    answer: "Yes - SSS", accept: ["Yes - SSS: the side sets {5, 12, 13} and {12, 13, 5} are identical", "Yes, by SSS"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Triangle MNO has angle M = 70 degrees, MN = 14, angle N = 60 degrees. Triangle PQR has angle P = 70 degrees, PQ = 14, angle Q = 60 degrees. Name the criterion and write the congruence statement.",
    answer: "ASA; triangle MNO is congruent to triangle PQR", accept: ["ASA (MN and PQ are the included sides of the two equal angle pairs); triangle MNO is congruent to triangle PQR", "MNO ≅ PQR"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these can NOT prove that two triangles are similar?",
    choices: ["AA", "SSS with all side ratios equal", "SSA", "SAS with proportional sides around the included angle"], answer: "SSA",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Triangle STU is congruent to triangle VWX (statement order). TU = 19 and angle S = 27 degrees. Find WX and angle V.",
    answer: "WX = 19 and angle V = 27 degrees", accept: ["WX = 19 (positions 2-3 match 2-3) and angle V = 27 degrees (1st vertex matches 1st vertex)", "19; 27 degrees"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Triangle GHI has angle G = 40 degrees, angle I = 75 degrees. Triangle JKL has angle J = 40 degrees, angle K = 65 degrees. Are the triangles similar? Justify.",
    answer: "Yes - AA", accept: ["Yes - AA: angle H = 180 - 40 - 75 = 65 degrees = angle K, and angle G = angle J = 40 degrees: two pairs of equal angles", "Yes, by AA"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Triangle ABC has sides 8, 12, 16. Triangle DEF has sides 6, 9, 12. Are the triangles similar? If so, state the criterion and the scale factor from ABC to DEF.",
    answer: "Yes - SSS similarity; scale factor 3/4", accept: ["Yes - SSS similarity: 8/6 = 12/9 = 16/12 = 4/3. Scale factor from ABC to DEF is 3/4 (each DEF side is 3/4 of the corresponding ABC side)", "Yes, SSS, scale factor 0.75"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "In triangle ABC, D is on AB, E is on AC, and DE is parallel to BC. AD = 4, AB = 10, AE = 6. Find AC.",
    answer: "AC = 15", accept: ["15", "AC = 15 (part-to-whole: AD/AB = AE/AC: 4/10 = 6/AC, so AC = 15)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia claims triangle XYZ is similar to triangle ABC by \"SAS similarity,\" using: XY/AB = 2, YZ/BC = 2, and angle X = angle A. Explain why her claim fails.",
    answer: "The claim fails - the equal angle is not the included angle", accept: ["SAS similarity requires the equal angle to be the INCLUDED angle of the two proportional sides. Sofia's proportional sides XY and YZ meet at Y, but her equal angle is at X - not included. (Likewise AB and BC meet at B, while her angle is at A.) The data is SSA-type and fixes neither shape nor size: the claim is unjustified"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A right triangle is right-angled at P, with hypotenuse QR = 25 and PQ = 15. The altitude from P meets QR at S. Find QS.",
    answer: "QS = 9", accept: ["9", "QS = 9 (PQ/QR = QS/PQ: 15/25 = QS/15, so QS = 225/25 = 9)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Triangle XYZ has XY = 10, YZ = 14, ZX = 8, and angle Y = 63 degrees. Triangle ABC has AB = 14, BC = 8, CA = 10, and angle A = 63 degrees. Determine the correspondence, write the congruence statement, verify all three pairs of corresponding sides, and state which angle of triangle ABC equals angle Y.",
    answer: "Triangle XYZ is congruent to triangle CAB; angle A equals angle Y", accept: ["Correspondence: X touches XY = 10 and ZX = 8, so X matches C (C touches CA = 10 and BC = 8). Y touches XY = 10 and YZ = 14, so Y matches A (CA = 10 and AB = 14). Z matches B. Statement: triangle XYZ is congruent to triangle CAB. Verification: XY = CA = 10; YZ = AB = 14; ZX = BC = 8. The angle equal to angle Y (63 degrees) is angle A", "XYZ ≅ CAB"],
    hints: ["", "", ""],
  },
];

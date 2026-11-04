// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U05-triangles.md (outcome AB-G9-9G1.1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle ABC has sides 9, 12, 15. Triangle DEF has sides 15, 9, 12. Are the triangles congruent? Name the criterion.",
    answer: "Yes - SSS", accept: ["Yes - SSS: the side sets {9, 12, 15} and {15, 9, 12} are identical", "Yes, by SSS"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Triangle GHI has GH = 10, angle H = 45 degrees, HI = 16. Triangle JKL has JK = 10, angle K = 45 degrees, KL = 16. Name the criterion and write the congruence statement.",
    answer: "SAS; triangle GHI is congruent to triangle JKL", accept: ["SAS (angle H and angle K are the included angles of the equal side pairs); triangle GHI is congruent to triangle JKL", "GHI ≅ JKL"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these can NOT prove that two triangles are congruent?",
    choices: ["SSS", "ASA", "AAA", "SAS"], answer: "AAA",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Triangle MNO is congruent to triangle PQR (statement order). MN = 11 and angle O = 38 degrees. Find PQ and angle R.",
    answer: "PQ = 11 and angle R = 38 degrees", accept: ["PQ = 11 (positions 1-2 match 1-2) and angle R = 38 degrees (3rd vertex matches 3rd vertex)", "11; 38 degrees"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Triangle ABC has angle A = 55 degrees, angle B = 65 degrees. Triangle DEF has angle E = 65 degrees, angle F = 60 degrees. Are the triangles similar? Justify.",
    answer: "Yes - AA", accept: ["Yes - AA: angle C = 180 - 55 - 65 = 60 degrees = angle F, and angle B = angle E = 65 degrees: two pairs of equal angles", "Yes, by AA"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Triangle ABC has sides 6, 10, 14. Triangle DEF has sides 9, 15, 21. Are the triangles similar? If so, state the criterion and the scale factor from ABC to DEF.",
    answer: "Yes - SSS similarity; scale factor 3/2", accept: ["Yes - SSS similarity: 6/9 = 10/15 = 14/21 = 2/3. Scale factor from ABC to DEF is 3/2 (each DEF side is 1.5x the corresponding ABC side)", "Yes, SSS, scale factor 1.5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "In triangle ABC, D is on AB, E is on AC, and DE is parallel to BC. AD = 9, DB = 6, AE = 12. Find EC.",
    answer: "EC = 8", accept: ["8", "EC = 8 (AD/DB = AE/EC: 9/6 = 12/EC, so EC = 8)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi claims triangle ABC is congruent to triangle DEF by SAS, using: AB = DE = 8, BC = EF = 12, and angle A = angle D = 50 degrees. Explain why his SAS claim fails.",
    answer: "The claim fails - the equal angle is not the included angle", accept: ["SAS requires the equal angle to be the INCLUDED angle of the two equal sides. Ravi's sides AB and BC meet at B, but his equal angle is at A - not included. (Likewise DE and EF meet at E, while his angle is at D.) The data is SSA-type, which can build two different triangles, so no criterion applies and the claim fails"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A right triangle is right-angled at A, with hypotenuse BC = 20 and AB = 12. The altitude from A meets BC at D. Find BD.",
    answer: "BD = 7.2", accept: ["7.2", "BD = 7.2 (AB/BC = BD/AB: 12/20 = BD/12, so BD = 144/20 = 7.2)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Triangle ABC has AB = 7, BC = 9, CA = 11, and angle A = 40 degrees. Triangle DEF has DE = 9, EF = 11, FD = 7, and angle F = 40 degrees. Determine the correspondence, write the congruence statement, and verify all three pairs of corresponding sides plus the given angle pair.",
    answer: "Triangle ABC is congruent to triangle FDE", accept: ["Correspondence: A touches sides AB = 7 and CA = 11, so A matches F (F touches FD = 7 and EF = 11). B touches AB = 7 and BC = 9, so B matches D (FD = 7 and DE = 9). C matches E. Statement: triangle ABC is congruent to triangle FDE. Verification: AB = FD = 7; BC = DE = 9; CA = EF = 11; angle A = angle F = 40 degrees", "ABC ≅ FDE"],
    hints: ["", "", ""],
  },
];

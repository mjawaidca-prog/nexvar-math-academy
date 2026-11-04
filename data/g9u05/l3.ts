// Lesson G9U05 L3 - transcribed from curriculum/content/G9U05-triangles.md
import type { PracticeItem } from "../u04";

export const G9U05L3_GOAL =
  "I can decide whether two fully described triangles are similar by checking AA, SSS (all three side ratios equal), or SAS (two side ratios equal around the included angle), state the scale factor, write the similarity statement in correct correspondence, and use the correspondence to find an unknown side.";

export const G9U05L3_VOCAB = [
  { term: "Similar", def: "the same shape, possibly a different size: all angles equal in pairs, all sides in the same ratio (congruent is the special case where the ratio is 1)." },
  { term: "Scale factor", def: "the single number every side of one triangle is multiplied by to get the corresponding side of the other: from triangle ABC to triangle DEF, scale factor = (a side of DEF) / (the corresponding side of ABC)." },
  { term: "Proportional sides", def: "sides whose ratios all agree: AB/DE = BC/EF = CA/FD. One disagreement kills proportionality." },
  { term: "AA criterion", def: "two pairs of equal angles prove similarity, because the angle sum forces the third pair to be equal too." },
];

export const G9U05L3_TEACHING = {
  workedExample:
    "Triangle ABC has angle A = 45 degrees, angle B = 70 degrees (so angle C = 180 - 45 - 70 = 65 degrees). Triangle DEF has angle D = 45 degrees, angle E = 70 degrees (so angle F = 65 degrees). Step 1: Two pairs of equal angles: angle A = angle D, angle B = angle E. Step 2: The third pair needs no measuring: both third angles are 180 degrees minus the same two numbers, so angle C = angle F automatically. Step 3: Same shape guaranteed: triangle ABC is similar to triangle DEF, by AA. Say it plainly: angles are the shape of a triangle. Two matching angle pairs - with the third forced by the 180-degree sum - mean the shapes are identical, whatever the sizes. That is all AA claims, and it is enough.",
  selfExplanation: {
    prompt: "AA needs only TWO angle pairs because...",
    choices: [
      "The third pair is forced equal by the angle sum: both are 180 degrees minus the same two angles",
      "The third angles are usually small",
    ],
    answer: "The third pair is forced equal by the angle sum: both are 180 degrees minus the same two angles",
  },
  paired: "Triangle GHI has angle G = 30 degrees, angle H = 90 degrees. Triangle JKL has angle J = 90 degrees, angle L = 60 degrees. Are they similar? Write the statement. -> Angle I = 180 - 30 - 90 = 60 degrees = angle L, and angle H = angle J = 90 degrees, so AA applies. Correspondence: G (30 degrees) matches K (30 degrees), H matches J, I matches L: triangle GHI is similar to triangle KJL",
  faded:
    "\"Two pairs of equal angles prove similarity by the ___ criterion\" -> AA",
};

export const G9U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle ABC has angle A = 35 degrees, angle B = 95 degrees. Triangle DEF has angle D = 35 degrees, angle F = 50 degrees. Are the triangles similar? Justify.",
    answer: "Yes - AA", accept: ["Yes - AA: angle C = 180 - 35 - 95 = 50 degrees = angle F, and angle A = angle D = 35 degrees: two pairs of equal angles", "Yes, by AA"],
    hints: [
      "AA needs two angle pairs. You have one pair outright (35 degrees). Where is the second pair hiding?",
      "Compute triangle ABC's third angle from the sum - then compare it with triangle DEF's given angles.",
      "Evaluate 180 - 35 - 95, match it against angle F, and name the criterion the two pairs trigger.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Triangle ABC has sides 5, 7, 9. Triangle DEF has sides 10, 14, 18. Are the triangles similar? State the criterion and the scale factor from ABC to DEF.",
    answer: "Yes - SSS similarity; scale factor 2", accept: ["Yes - SSS similarity: ratios 5/10, 7/14, 9/18 all equal 1/2; scale factor from ABC to DEF is 2 (each DEF side is double the corresponding ABC side)", "Yes, SSS, scale factor 2"],
    hints: [
      "Side data only - which criterion audits sides, and what must the audit find?",
      "Form the three ratios in corresponding order and simplify each.",
      "If all three simplify to the same value, name the criterion and report the multiplier from the first triangle to the second.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which of these does NOT prove that two triangles are similar?",
    choices: ["AA", "SSS with all side ratios equal", "SAS with proportional sides around the included angle", "SSA"], answer: "SSA",
    hints: [
      "Three options are the similarity criteria from this lesson; one is the famous non-criterion from L1 wearing a new hat.",
      "The non-criterion pairs two sides with an angle that is not between them - the swing problem applies to similarity exactly as to congruence.",
      "Choose the option built on a non-included angle.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Triangle GHI is similar to triangle JKL (statement order). GH = 12, JK = 6, HI = 18. Find KL.",
    answer: "KL = 9", accept: ["9", "KL = 9 (scale factor from GHI to JKL is 6/12 = 1/2; KL corresponds to HI: 18 x 1/2 = 9)"],
    hints: [
      "The statement's order is the matching: which side of triangle JKL corresponds to HI?",
      "HI joins positions 2-3, so its partner joins positions 2-3: KL. The known pair GH/JK sets the scale factor.",
      "Divide HI by the scale factor you computed from GH and JK.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Triangle MNO has MN = 9, angle N = 60 degrees, NO = 15. Triangle PQR has PQ = 6, angle Q = 60 degrees, QR = 10. Are the triangles similar? Justify.",
    answer: "Yes - SAS similarity", accept: ["Yes - SAS similarity: 9/6 = 1.5 and 15/10 = 1.5 (equal ratios), and the equal angle is the included angle in both triangles (angle N between MN and NO; angle Q between PQ and QR)", "Yes, by SAS similarity"],
    hints: [
      "Two side pairs and an angle pair - this is a candidate for one criterion only. Check the ratios first.",
      "9/6 and 15/10 both simplify to 3/2. Now the decisive question from L1: is the angle between the sides in each triangle?",
      "Confirm the included-ness, then name the criterion with the ratio and the position of the angle as your evidence.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Triangle ABC has sides 8, 12, 20. Triangle DEF has sides 6, 9, 14. Are the triangles similar? Justify with the ratios.",
    answer: "No", accept: ["No: 8/6 = 4/3 and 12/9 = 4/3, but 20/14 = 10/7, which is not 4/3. One ratio disagrees, so the sides are not proportional and SSS similarity fails (no other criterion has data here)", "No - the third ratio disagrees"],
    hints: [
      "Compute all three ratios before concluding - two agreements are not an audit.",
      "The first two simplify identically. Compare the third honestly.",
      "Simplify 20/14 and set it beside 4/3; state the verdict the disagreement forces.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Two triangular sails are cut from the same design. The small sail has sides 2 m, 3 m, 4 m. The large sail has sides 3 m, 4.5 m, 6 m. Are the sails similar in shape? Justify.",
    answer: "Yes - SSS similarity", accept: ["Yes - SSS similarity: ratios 2/3, 3/4.5, 4/6 all equal 2/3 (the large sail is the small one scaled by 1.5)", "Yes, by SSS similarity"],
    hints: [
      "\"Same design, different size\" is a similarity claim - audit it with ratios, in corresponding (sorted) order.",
      "Pair smallest with smallest, middle with middle, largest with largest, and simplify each ratio.",
      "If all three agree, name the criterion and the scale factor.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ava claims triangle ABC is similar to triangle DEF by \"SAS similarity,\" using: AB/DE = 2, AC/DF = 2, and angle B = angle E. Explain why her claim fails.",
    answer: "The claim fails - the equal angle is not the included angle", accept: ["SAS similarity requires the equal angle to be the INCLUDED angle of the two proportional sides. Ava's proportional sides AB and AC meet at A, but her equal angle is at B - not included. (On the other side, DE and DF meet at D, while her angle is at E.) The data is SSA-type, which fixes neither congruence nor similarity: the claim is unjustified", "The angle is not included, so it is SSA-type, not SAS"],
    hints: [
      "The ratios are fine - attack the angle's POSITION. Between which two sides would the angle have to sit for SAS?",
      "AB and AC share vertex A. Her angle is at B. Compare those two vertices.",
      "State the included-angle requirement, show it failing on both triangles, and give the corrected verdict.",
    ],
    wrongFeedback:
      "Same trap as L1, new costume: the equal angle must sit BETWEEN the proportional sides. Trace the sides to their shared vertex - the angle there, or no criterion.",
  },
  {
    n: 9, type: "short",
    question: "Triangle XYZ has angle X = 25 degrees, angle Y = 110 degrees. Triangle ABC has angle A = 25 degrees, angle C = 45 degrees. Are the triangles similar? If so, write the similarity statement.",
    answer: "Yes - AA; triangle XYZ is similar to triangle ABC", accept: ["Yes - AA: angle Z = 180 - 25 - 110 = 45 degrees = angle C, and angle X = angle A = 25 degrees. Correspondence X matches A, Y matches B, Z matches C: triangle XYZ is similar to triangle ABC", "XYZ ~ ABC", "△XYZ ~ △ABC"],
    hints: [
      "Each triangle shows two angles - compute both third angles before matching anything.",
      "Triangle XYZ's third angle is 45 degrees; triangle ABC's third (at B) is 110 degrees. Now match equal angles vertex to vertex.",
      "Pair the equal measures (25, 110, 45), write the statement in that matched order, and name the criterion.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Triangle ABC has AB = 9, BC = 12, CA = 15. Triangle DEF has DE = 6, EF = 8, FD = 10. Prove the triangles are similar: verify all three ratios, write the similarity statement, and state the scale factor from ABC to DEF.",
    answer: "Triangle ABC is similar to triangle DEF; scale factor 2/3", accept: ["Ratios (ABC divided by DEF, matched by correspondence): 9/6 = 1.5, 12/8 = 1.5, 15/10 = 1.5 - all equal, so SSS similarity holds. Correspondence: AB (9) pairs with DE (6), BC (12) with EF (8), CA (15) with FD (10): triangle ABC is similar to triangle DEF. Scale factor from ABC to DEF is 2/3 (each DEF side is 2/3 the corresponding ABC side)", "ABC ~ DEF, scale factor 2/3"],
    hints: [
      "Sort each triangle's sides and pair them smallest-to-smallest, middle-to-middle, largest-to-largest before dividing.",
      "Compute the three ratios; similarity lives or dies on all three agreeing.",
      "Verify each ratio equals the same value, build the vertex correspondence from side endpoints, and report the scale factor in the direction asked.",
    ],
  },
];

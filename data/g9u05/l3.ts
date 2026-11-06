// Lesson G9U05 L3 - transcribed from curriculum/content/G9U05-triangles.md
import type { PracticeItem } from "../u04";
import type { G9U05LessonData } from "./index";

export const G9U05L3_GOAL =
  "I can decide whether two fully described triangles are similar by checking AA, SSS (all three side ratios equal), or SAS (two side ratios equal around the included angle), state the scale factor, write the similarity statement in correct correspondence, and use the correspondence to find an unknown side.";

export const G9U05L3_VOCAB = [
  { term: "Similar", def: "the same shape, possibly a different size: all angles equal in pairs, all sides in the same ratio (congruent is the special case where the ratio is 1)." },
  { term: "Scale factor", def: "the single number every side of one triangle is multiplied by to get the corresponding side of the other: from triangle ABC to triangle DEF, scale factor = (a side of DEF) / (the corresponding side of ABC)." },
  { term: "Proportional sides", def: "sides whose ratios all agree: AB/DE = BC/EF = CA/FD. One disagreement kills proportionality." },
  { term: "AA criterion", def: "two pairs of equal angles prove similarity, because the angle sum forces the third pair to be equal too." },
];

export const G9U05L3_TEACHING: G9U05LessonData["teaching"] = {
  workedExample:
    "Triangle ABC has angle A = 45 degrees, angle B = 70 degrees (so angle C = 180 - 45 - 70 = 65 degrees). Triangle DEF has angle D = 45 degrees, angle E = 70 degrees (so angle F = 65 degrees). Step 1: Two pairs of equal angles: angle A = angle D, angle B = angle E. Step 2: The third pair needs no measuring: both third angles are 180 degrees minus the same two numbers, so angle C = angle F automatically. Step 3: Same shape guaranteed: triangle ABC is similar to triangle DEF, by AA. Say it plainly: angles are the shape of a triangle. Two matching angle pairs - with the third forced by the 180-degree sum - mean the shapes are identical, whatever the sizes. That is all AA claims, and it is enough.",
  selfExplanation: {
    prompt: "AA needs only TWO angle pairs because...",
    choices: [
      "The third pair is forced equal by the angle sum: both are 180 degrees minus the same two angles",
      "The third angles are usually small",
      "Because the angle sum is 360 degrees, so two pairs leave the third free",
    ],
    answer: "The third pair is forced equal by the angle sum: both are 180 degrees minus the same two angles",
  },
  paired: "Triangle GHI has angle G = 30 degrees, angle H = 90 degrees. Triangle JKL has angle J = 90 degrees, angle L = 60 degrees. Are they similar? Write the statement. -> Angle I = 180 - 30 - 90 = 60 degrees = angle L, and angle H = angle J = 90 degrees, so AA applies. Correspondence: G (30 degrees) matches K (30 degrees), H matches J, I matches L: triangle GHI is similar to triangle KJL",
  faded:
    "\"Two pairs of equal angles prove similarity by the ___ criterion\" -> AA",
  visuals: {
      workedExample: {"kind": "triangle", "angles": [45, 70, 65], "sideLabels": [null, null, null], "angleLabels": ["45°", "70°", "65°"], "vertexLabels": ["A", "B", "C"], "label": "Triangle ABC", "second": {"angles": [45, 70, 65], "sideLabels": [null, null, null], "angleLabels": ["45°", "70°", "65°"], "label": "Triangle DEF"}, "caption": "The AA pair by angles alone: 45° and 70° given in each triangle, and the third angle — 65° in both — forced by the 180° sum, so it is labelled here as a deduction, not a measurement. Two matching angle pairs already guarantee the same shape, whatever the sizes: that is all AA claims, and it is enough."},
      paired: {"kind": "triangle", "angles": [30, 90, 60], "sideLabels": [null, null, null], "angleLabels": ["30°", "90°", null], "vertexLabels": ["G", "H", "I"], "label": "Triangle GHI", "second": {"angles": [90, 30, 60], "sideLabels": [null, null, null], "angleLabels": ["90°", null, "60°"], "label": "Triangle JKL (vertices J, K, L)"}, "caption": "Triangle GHI (30° at G, 90° at H given) and triangle JKL (90° at J, 60° at L given), drawn by their angles. The unlabelled angles are yours to compute from the 180° sum — then match equal angles vertex to vertex and write the similarity statement in that matched order, not in alphabetical order."},
  },
};

export const G9U05L3_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "triangle", "angles": [35, 95, 50], "sideLabels": [null, null, null], "angleLabels": ["35°", "95°", null], "vertexLabels": ["A", "B", "C"], "label": "Triangle ABC", "second": {"angles": [35, 95, 50], "sideLabels": [null, null, null], "angleLabels": ["35°", null, "50°"], "label": "Triangle DEF"}, "caption": "The two triangles by their given angles: ABC shows 35° and 95°; DEF shows 35° and 50°. The unlabelled angles are hidden in the 180° sum — compute ABC's third angle and look for its twin in DEF before you claim a second pair."},
    n: 1, type: "short",
    question: "Triangle ABC has angle A = 35 degrees, angle B = 95 degrees. Triangle DEF has angle D = 35 degrees, angle F = 50 degrees. Are the triangles similar? Justify.",
    answer: "Yes - AA", accept: ["Yes - AA: angle C = 180 - 35 - 95 = 50 degrees = angle F, and angle A = angle D = 35 degrees: two pairs of equal angles", "Yes, by AA"],
    hints: [
      "AA needs two angle pairs. You have one pair outright (35 degrees). Where is the second pair hiding?",
      "Compute triangle ABC's third angle from the sum - then compare it with triangle DEF's given angles.",
      "Evaluate 180 - 35 - 95, match it against angle F, and name the criterion the two pairs trigger.",
    ],
    wrongFeedback:
      "Two angle pairs are given equal, and AA needs only two - the third is forced by the 180 degrees angle sum. Yes - AA.",
  },
  {
    visual: {"kind": "triangle", "sides": [5, 7, 9], "sideLabels": ["5", "7", "9"], "label": "Triangle ABC", "second": {"sides": [10, 14, 18], "sideLabels": ["10", "14", "18"], "label": "Triangle DEF"}, "caption": "The two triangles at true relative scale — the second is visibly the larger. Side data only: form the three ratios in corresponding order and simplify each. Similarity lives or dies on all three agreeing; the scale factor is the multiplier from the first triangle to the second."},
    n: 2, type: "short",
    question: "Triangle ABC has sides 5, 7, 9. Triangle DEF has sides 10, 14, 18. Are the triangles similar? State the criterion and the scale factor from ABC to DEF.",
    answer: "Yes - SSS similarity; scale factor 2", accept: ["Yes - SSS similarity: ratios 5/10, 7/14, 9/18 all equal 1/2; scale factor from ABC to DEF is 2 (each DEF side is double the corresponding ABC side)", "Yes, SSS, scale factor 2"],
    hints: [
      "Side data only - which criterion audits sides, and what must the audit find?",
      "Form the three ratios in corresponding order and simplify each.",
      "If all three simplify to the same value, name the criterion and report the multiplier from the first triangle to the second.",
    ],
    wrongFeedback:
      "Check all three ratios: 10/5 = 14/7 = 18/9 = 2. Similar by SSS similarity, scale factor 2 from ABC to DEF.",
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
    wrongFeedback:
      "SSA proves nothing - for similarity just as for congruence. AA, SSS similarity and SAS similarity are the valid routes.",
  },
  {
    n: 4, type: "short",
    question: "Triangle GHI is similar to triangle JKL (statement order). GH = 12, JK = 6, HI = 18. Find KL.",
    answer: "KL = 9", accept: ["9", "KL = 9 (scale factor from GHI to JKL is 6/12 = 1/2; KL corresponds to HI: 18 x 1/2 = 9)"],
    hints: [
      "The statement's order is the matching: which side of triangle JKL corresponds to HI?",
      "HI joins positions 2-3, so its partner joins positions 2-3: KL. The known pair GH/JK sets the scale factor.",
      "Multiply HI by the scale factor from GHI to JKL (1/2) - equivalently, divide by 2: 18 x 1/2 = 9.",
    ],
    wrongFeedback:
      "The scale factor from GHI to JKL is 6/12 = 1/2. Multiply: KL = 18 x 1/2 = 9. (Dividing by 1/2 would double instead of halving.)",
  },
  {
    visual: {"kind": "triangle", "sides": [9, 15, 13.08], "sideLabels": ["MN = 9", "NO = 15", null], "angleLabels": [null, "60°", null], "vertexLabels": ["M", "N", "O"], "label": "Triangle MNO", "second": {"sides": [6, 10, 8.72], "sideLabels": ["PQ = 6", "QR = 10", null], "angleLabels": [null, "60°", null], "label": "Triangle PQR"}, "caption": "Each triangle is locked by its two given sides (9 and 15; 6 and 10) and the 60° angle between them — the third side is drawn from those givens and left unlabelled. Check the two ratios first; then ask the deciding question from L1: is the equal angle BETWEEN the proportional sides in each triangle?"},
    n: 5, type: "short",
    question: "Triangle MNO has MN = 9, angle N = 60 degrees, NO = 15. Triangle PQR has PQ = 6, angle Q = 60 degrees, QR = 10. Are the triangles similar? Justify.",
    answer: "Yes - SAS similarity", accept: ["Yes - SAS similarity: 9/6 = 1.5 and 15/10 = 1.5 (equal ratios), and the equal angle is the included angle in both triangles (angle N between MN and NO; angle Q between PQ and QR)", "Yes, by SAS similarity"],
    hints: [
      "Two side pairs and an angle pair - this is a candidate for one criterion only. Check the ratios first.",
      "9/6 and 15/10 both simplify to 3/2. Now the decisive question from L1: is the angle between the sides in each triangle?",
      "Confirm the included-ness, then name the criterion with the ratio and the position of the angle as your evidence.",
    ],
    wrongFeedback:
      "Ratios around the included 60 degrees angle: 9/6 = 15/10 = 1.5, and the angle is between the proportional sides in both: SAS similarity - yes.",
  },
  {
    n: 6, type: "short",
    question: "Triangle ABC has sides 8, 12, 19. Triangle DEF has sides 6, 9, 14. Are the triangles similar? Justify with the ratios.",
    answer: "No", accept: ["No: 8/6 = 4/3 and 12/9 = 4/3, but 19/14 is not 4/3. One ratio disagrees, so the sides are not proportional and SSS similarity fails (no other criterion has data here)", "No - the third ratio disagrees"],
    hints: [
      "Compute all three ratios before concluding - two agreements are not an audit.",
      "The first two simplify identically. Compare the third honestly.",
      "Simplify 19/14 and set it beside 4/3; state the verdict the disagreement forces.",
    ],
    wrongFeedback:
      "Sort and compare ratios: 8/6 = 4/3 and 12/9 = 4/3, but 19/14 is not 4/3. One mismatched ratio breaks SSS similarity: No.",
  },
  {
    visual: {"kind": "triangle", "sides": [2, 3, 4], "sideLabels": ["2 m", "3 m", "4 m"], "label": "Small sail", "second": {"sides": [3, 4.5, 6], "sideLabels": ["3 m", "4.5 m", "6 m"], "label": "Large sail"}, "caption": "The two sails at true relative scale: 2 m, 3 m, 4 m against 3 m, 4.5 m, 6 m. 'Same design, different size' is a similarity claim — audit it with ratios, pairing smallest with smallest, middle with middle, largest with largest."},
    n: 7, type: "short",
    question: "Two triangular sails are cut from the same design. The small sail has sides 2 m, 3 m, 4 m. The large sail has sides 3 m, 4.5 m, 6 m. Are the sails similar in shape? Justify.",
    answer: "Yes - SSS similarity", accept: ["Yes - SSS similarity: ratios 2/3, 3/4.5, 4/6 all equal 2/3 (the large sail is the small one scaled by 1.5)", "Yes, by SSS similarity"],
    hints: [
      "\"Same design, different size\" is a similarity claim - audit it with ratios, in corresponding (sorted) order.",
      "Pair smallest with smallest, middle with middle, largest with largest, and simplify each ratio.",
      "If all three agree, name the criterion and the scale factor.",
    ],
    wrongFeedback:
      "The large sail's sides are the small sail's sides (2, 3, 4) scaled by one common factor: SSS similarity - yes. All three ratios must agree.",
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
    visual: {"kind": "triangle", "angles": [25, 110, 45], "sideLabels": [null, null, null], "angleLabels": ["25°", "110°", null], "vertexLabels": ["X", "Y", "Z"], "label": "Triangle XYZ", "second": {"angles": [25, 110, 45], "sideLabels": [null, null, null], "angleLabels": ["25°", null, "45°"], "label": "Triangle ABC"}, "caption": "XYZ shows 25° and 110°; ABC shows 25° and 45°. Compute BOTH third angles from the 180° sum before matching anything — then pair the equal measures (25, 110, 45) vertex to vertex, write the statement in that matched order, and name the criterion."},
    n: 9, type: "short",
    question: "Triangle XYZ has angle X = 25 degrees, angle Y = 110 degrees. Triangle ABC has angle A = 25 degrees, angle C = 45 degrees. Are the triangles similar? If so, write the similarity statement.",
    answer: "Yes - AA; triangle XYZ is similar to triangle ABC", accept: ["Yes - AA: angle Z = 180 - 25 - 110 = 45 degrees = angle C, and angle X = angle A = 25 degrees. Correspondence X matches A, Y matches B, Z matches C: triangle XYZ is similar to triangle ABC", "XYZ ~ ABC", "△XYZ ~ △ABC"],
    hints: [
      "Each triangle shows two angles - compute both third angles before matching anything.",
      "Triangle XYZ's third angle is 45 degrees; triangle ABC's third (at B) is 110 degrees. Now match equal angles vertex to vertex.",
      "Pair the equal measures (25, 110, 45), write the statement in that matched order, and name the criterion.",
    ],
    wrongFeedback:
      "Two angle pairs match (the 25 degrees pair, with the third angles forced equal by the angle sum), so AA applies: XYZ ~ ABC - yes.",
  },
  {
    visual: {"kind": "triangle", "sides": [9, 12, 15], "sideLabels": ["AB = 9", "BC = 12", "CA = 15"], "vertexLabels": ["A", "B", "C"], "label": "Triangle ABC", "second": {"sides": [6, 8, 10], "sideLabels": ["DE = 6", "EF = 8", "FD = 10"], "label": "Triangle DEF"}, "caption": "The gate pair at true relative scale, every side labelled. Prove it end to end: sort and pair the sides, verify all three ratios agree, build the vertex correspondence from the side endpoints, write the statement, and state the scale factor FROM ABC TO DEF — direction matters."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Triangle ABC has AB = 9, BC = 12, CA = 15. Triangle DEF has DE = 6, EF = 8, FD = 10. Write the similarity statement and state the scale factor from ABC to DEF.",
    answer: "ABC ~ DEF; scale factor 2/3", accept: ["ABC ~ DEF, scale factor 2/3"],
    hints: [
      "Sort each triangle's sides and pair them smallest-to-smallest, middle-to-middle, largest-to-largest before dividing.",
      "Compute the three ratios; similarity lives or dies on all three agreeing.",
      "Verify each ratio equals the same value, build the vertex correspondence from side endpoints, and report the scale factor in the direction asked.",
    ],
    wrongFeedback:
      "Pair smallest with smallest: 9/6 = 12/8 = 15/10 = 1.5 - all three ratios agree, so SSS similarity holds with correspondence ABC ~ DEF. The scale factor FROM ABC TO DEF is the multiplier that shrinks 9 to 6: 2/3.",
  },
];

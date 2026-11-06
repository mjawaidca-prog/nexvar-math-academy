// Lesson G9U05 L1 - transcribed from curriculum/content/G9U05-triangles.md
import type { PracticeItem } from "../u04";
import type { G9U05LessonData } from "./index";

export const G9U05L1_GOAL =
  "I can decide whether two fully described triangles must be congruent by checking SSS, SAS, or ASA against their measures, name the criterion I used, and explain why SSA data can never settle the question.";

export const G9U05L1_VOCAB = [
  { term: "Congruent", def: "exactly the same size and shape: every side and every angle of one triangle matches a partner in the other (like two copies from the same stencil)." },
  { term: "Corresponding parts", def: "the sides and angles that match up between two triangles; in triangle ABC congruent to triangle DEF, side AB corresponds to side DE." },
  { term: "Included angle", def: "the angle BETWEEN two named sides: in triangle ABC, the angle at B is the included angle of sides AB and BC, because they meet at B." },
  { term: "Included side", def: "the side BETWEEN two named angles: in triangle ABC, side AB is the included side of the angles at A and B, because it joins them." },
];

export const G9U05L1_TEACHING: G9U05LessonData["teaching"] = {
  workedExample:
    "SSS first. Triangle ABC has AB = 5, BC = 7, CA = 6. Triangle DEF has DE = 5, EF = 7, FD = 6. Step 1: Match the sides in order: AB = DE = 5; BC = EF = 7; CA = FD = 6. Three pairs of equal sides. Step 2: Three fixed side lengths can be assembled in only one shape (the third vertex is pinned by the two lengths that must reach it), so the triangles are congruent: triangle ABC is congruent to triangle DEF, by SSS. SAS next. Triangle GHI has GH = 8, angle H = 40 degrees, HI = 11. Triangle JKL has JK = 8, angle K = 40 degrees, KL = 11. Step 1: Two pairs of equal sides: GH = JK = 8 and HI = KL = 11. Step 2: The equal angles sit BETWEEN those sides: angle H is between GH and HI; angle K is between JK and KL. The angles are included angles. Step 3: Two sides and the included angle lock a triangle completely: triangle GHI is congruent to triangle JKL, by SAS. Say it plainly: a criterion is a lock. SSS locks all three sides; SAS locks two sides and the angle wedged between them. If the data locks the triangle into exactly one possible shape, congruence is proven - not suspected.",
  selfExplanation: {
    prompt: "For SAS, the equal angle must be the INCLUDED angle because...",
    choices: [
      "A non-included angle leaves the far side free to swing, so the same data can build two different triangles",
      "Included angles are always the largest angle",
      "Because any two sides and any angle with equal measures prove congruence",
    ],
    answer: "A non-included angle leaves the far side free to swing, so the same data can build two different triangles",
  },
  paired: "Triangle MNO has MN = 4, NO = 9, OM = 6. Triangle PQR has PQ = 9, QR = 6, RP = 4. Are the triangles congruent, and by which criterion? -> Yes, by SSS: the side lengths match as 4 = RP, 9 = PQ, 6 = QR (M pairs with R, N with P, O with Q)",
  faded:
    "\"Two triangles whose three pairs of corresponding sides are equal are congruent by the ___ criterion\" -> SSS",
  visuals: {
      workedExample: {"kind": "triangle", "sides": [5, 7, 6], "sideLabels": ["AB = 5", "BC = 7", "CA = 6"], "vertexLabels": ["A", "B", "C"], "label": "Triangle ABC", "second": {"sides": [5, 7, 6], "sideLabels": ["DE = 5", "EF = 7", "FD = 6"], "label": "Triangle DEF"}, "caption": "The SSS pair, drawn at true scale: triangle ABC with sides 5, 7, 6 and triangle DEF with sides 5, 7, 6. Three pairs of equal sides — AB = DE, BC = EF, CA = FD — and three fixed lengths assemble in only one shape, so the triangles are congruent by SSS. The lesson's second pair (the SAS pair, sides 8 and 11 around a 40° included angle) is carried in the text; one pair fills this figure."},
      paired: {"kind": "triangle", "sides": [4, 9, 6], "sideLabels": ["MN = 4", "NO = 9", "OM = 6"], "vertexLabels": ["M", "N", "O"], "label": "Triangle MNO", "second": {"sides": [9, 6, 4], "sideLabels": ["PQ = 9", "QR = 6", "RP = 4"], "label": "Triangle PQR"}, "caption": "Triangle MNO (sides 4, 9, 6) and triangle PQR (sides 9, 6, 4), drawn at true relative scale. The same three lengths appear in both — but NOT in the same positions: match each length to its twin before you name the criterion or the correspondence."},
  },
};

export const G9U05L1_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "triangle", "sides": [6, 8, 10], "sideLabels": ["6", "8", "10"], "label": "First triangle", "second": {"sides": [8, 10, 6], "sideLabels": ["8", "10", "6"], "label": "Second triangle"}, "caption": "The two triangles at true scale. Each side length of the first — 6, 8, 10 — must find its twin in the second before any criterion can be named. Listing order is not matching order."},
    n: 1, type: "short",
    question: "Triangle ABC has sides 6, 8, 10. Triangle DEF has sides 8, 10, 6. Are the triangles congruent? Name the criterion.",
    answer: "Yes - SSS", accept: ["Yes - SSS (the three side lengths match: 6, 8, 10 in both)", "Yes, by SSS"],
    hints: [
      "Which criterion uses ONLY side lengths, and are all three lengths present in both triangles?",
      "List each triangle's lengths in increasing order and compare the lists.",
      "If the two lists agree element for element, name the all-sides criterion.",
    ],
    wrongFeedback:
      "Compare the side SETS, not the order: both are {6, 8, 10}. Three pairs of equal sides is SSS - yes, congruent by SSS.",
  },
  {
    visual: {"kind": "triangle", "sides": [9, 13, 10.76], "sideLabels": ["GH = 9", "HI = 13", null], "angleLabels": [null, "55°", null], "vertexLabels": ["G", "H", "I"], "label": "Triangle GHI", "second": {"sides": [9, 13, 10.76], "sideLabels": ["JK = 9", "KL = 13", null], "angleLabels": [null, "55°", null], "label": "Triangle JKL"}, "caption": "The two triangles, each fixed by the two given sides (9 and 13) and the 55° angle between them — the third side is drawn by the component from those givens and is deliberately unlabelled. Decide where the equal angle sits relative to the equal sides, then name the criterion and write the statement."},
    n: 2, type: "short",
    question: "Triangle GHI has GH = 9, angle H = 55 degrees, HI = 13. Triangle JKL has JK = 9, angle K = 55 degrees, KL = 13. Are the triangles congruent? Name the criterion and write the congruence statement.",
    answer: "Yes - SAS; triangle GHI is congruent to triangle JKL", accept: ["Yes, by SAS - the equal angle is the included angle between the two equal sides in each triangle", "△GHI ≅ △JKL"],
    hints: [
      "Mark what is equal: two side pairs and one angle pair. Where does the angle sit relative to the sides?",
      "Angle H is between GH and HI; angle K is between JK and KL - \"between\" is the deciding word.",
      "With two sides and the included angle equal, name the criterion and write the statement in matching vertex order.",
    ],
    wrongFeedback:
      "The 55 degrees angle sits BETWEEN the sides 9 and 13 in both triangles, so it is included: SAS. Both parts are required - the criterion and the statement GHI ≅ JKL.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is NOT a valid congruence criterion?",
    choices: ["SSS", "SAS", "ASA", "SSA"], answer: "SSA",
    hints: [
      "Three of these lock a triangle into one possible shape; one lets a side swing into two positions.",
      "The failing pattern gives two sides and an angle that is NOT wedged between them.",
      "Choose the option built from two sides and a non-included angle.",
    ],
    wrongFeedback:
      "SSA is the impostor: two sides and a NON-included angle can build two different triangles. The valid criteria are SSS, SAS and ASA.",
  },
  {
    visual: {"kind": "triangle", "angles": [70, 45, 65], "sideLabels": ["MN = 15", null, null], "angleLabels": ["70°", "45°", null], "vertexLabels": ["M", "N", "O"], "label": "Triangle MNO", "second": {"angles": [70, 45, 65], "sideLabels": ["PQ = 15", null, null], "angleLabels": ["70°", "45°", null], "label": "Triangle PQR"}, "caption": "The two triangles by their angles: 70° and 45° given in each (the third angle, 65°, is forced by the 180° sum and is drawn but not labelled as a given), with the side of length 15 joining the two given angles in each. Where that side sits is the deciding fact — name the criterion it completes."},
    n: 4, type: "short",
    question: "Triangle MNO has angle M = 70 degrees, MN = 15, angle N = 45 degrees. Triangle PQR has angle P = 70 degrees, PQ = 15, angle Q = 45 degrees. Are the triangles congruent? Name the criterion.",
    answer: "Yes - ASA", accept: ["Yes - ASA (MN and PQ are the included sides of the two equal angle pairs)", "Yes, by ASA"],
    hints: [
      "Two angle pairs are equal. What about the side - where does it sit?",
      "MN joins angle M and angle N; PQ joins angle P and angle Q. The side is included between the equal angles in both.",
      "Name the two-angles-and-included-side criterion.",
    ],
    wrongFeedback:
      "The side MN = PQ = 15 lies between the two equal angle pairs (70 degrees and 45 degrees), so it is the included side: ASA - yes.",
  },
  {
    visual: {"kind": "triangle", "sides": [7, 7, 7], "sideLabels": ["7", "7", "7"], "label": "Triangle ABC", "second": {"sides": [7, 7, 7], "sideLabels": ["DE = 7", "EF = 7", "FD = 7"], "label": "Triangle DEF"}, "caption": "Two equilateral triangles, every side 7, drawn at true scale — the same size. Count the pairs of equal sides ACROSS the two triangles, then name the criterion three pairs trigger."},
    n: 5, type: "short",
    question: "Triangle ABC is equilateral with all sides 7. Triangle DEF has DE = 7, EF = 7, FD = 7. Are the triangles congruent? Name the criterion.",
    answer: "Yes - SSS", accept: ["Yes - SSS (three pairs of equal sides, all 7)", "Yes, by SSS"],
    hints: [
      "Equilateral means every side equal WITHIN the triangle - but the criterion asks about pairs ACROSS the two triangles. Count them.",
      "AB = DE, BC = EF, CA = FD: three pairs.",
      "Name the criterion that three equal side pairs trigger.",
    ],
    wrongFeedback:
      "All three side pairs are equal (7, 7, 7): SSS. An equilateral triangle still proves congruence by sides, not by its angles.",
  },
  {
    n: 6, type: "short",
    question: "Triangle ABC has AB = 5, AC = 9, angle B = 30 degrees. Triangle DEF has DE = 5, DF = 9, angle E = 30 degrees. Can congruence be concluded? Explain.",
    answer: "No", accept: ["No - the equal sides AB/AC (and DE/DF) meet at A (and D), but the equal angle is at B (and E), not the included angle. This is SSA data: the long side can swing to two positions, so two different triangles fit the same data", "No - SSA is not a criterion", "Cannot be concluded"],
    hints: [
      "Try to file the data under a criterion: the angle - is it between the two equal sides?",
      "The equal sides share vertex A; the given angle lives at B. A side hinged at A can land in two places.",
      "State the pattern's name and the conclusion it forces: no criterion applies, so congruence cannot be concluded.",
    ],
    wrongFeedback:
      "The equal sides meet at A, but the equal angle is at B - not included. That is SSA data, and SSA is not a criterion: congruence cannot be concluded.",
  },
  {
    visual: {"kind": "triangle", "sides": [11, 14, 20], "sideLabels": ["ST = 11", "TU = 14", "US = 20"], "vertexLabels": ["S", "T", "U"], "label": "Triangle STU", "second": {"sides": [14, 20, 11], "sideLabels": ["VW = 14", "WX = 20", "XV = 11"], "label": "Triangle VWX"}, "caption": "The two congruent triangles at true scale, vertices labelled. The statement's order IS the correspondence — and it is not the order the lengths are listed in. Match each vertex by the two side lengths that meet there, then write the statement."},
    n: 7, type: "short",
    question: "Triangle STU has ST = 11, TU = 14, US = 20. Triangle VWX has VW = 14, WX = 20, XV = 11. The triangles are congruent (SSS). Write the congruence statement.",
    answer: "Triangle STU is congruent to triangle XVW", accept: ["STU ≅ XVW", "△STU ≅ △XVW", "Triangle STU ≅ triangle XVW"],
    hints: [
      "A statement's order IS the correspondence - find it vertex by vertex, not by the letters' positions in the lists.",
      "Vertex S is where sides of length 11 and 20 meet. In triangle VWX, which vertex is where 11 and 20 meet?",
      "Match all three vertices by the two side lengths meeting at each, then write the statement in that order.",
    ],
    wrongFeedback:
      "Match vertices by the two lengths meeting there: S touches 11 and 20, like X; T touches 11 and 14, like V; U is left for W. Statement: STU ≅ XVW.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim claims triangle ABC is congruent to triangle DEF by SAS, using this data: AB = DE = 6, AC = DF = 9, and angle B = angle E = 40 degrees. Explain why Kim's SAS claim fails.",
    answer: "The claim fails - the equal angle is not the included angle", accept: ["SAS requires the equal angle to be the INCLUDED angle of the two equal sides. Kim's equal sides AB and AC meet at A, but the equal angle is at B - not between them. The data is SSA-type (two sides and a non-included angle), which can build two different triangles, so no congruence criterion applies and the claim is unjustified", "The angle is not included, so it is SSA, not SAS"],
    hints: [
      "Check the claim's centre: in SAS, where must the angle sit relative to the two sides?",
      "Trace Kim's sides: AB and AC share vertex A. Her angle is at B. Draw the conclusion about \"included.\"",
      "Name what the data pattern actually is, state why that pattern cannot prove congruence, and give the corrected verdict.",
    ],
    wrongFeedback:
      "\"Included\" means BETWEEN: the angle at the vertex where the two named sides meet. Trace the sides to their shared vertex - the angle there is the only one SAS will accept.",
  },
  {
    visual: {"kind": "triangle", "sides": [12, 16, 20], "sideLabels": ["12 cm", "16 cm", "20 cm"], "label": "First brace", "second": {"sides": [16, 20, 12], "sideLabels": ["16 cm", "20 cm", "12 cm"], "label": "Second brace"}, "caption": "The two braces at true scale: side lengths 12 cm, 16 cm, 20 cm on the first; 16 cm, 20 cm, 12 cm on the second. The listing order differs — compare the SETS of three lengths, then justify interchangeability with a criterion."},
    n: 9, type: "short",
    question: "A carpenter builds two triangular braces. The first has side lengths 12 cm, 16 cm, 20 cm. The second is cut to 16 cm, 20 cm, 12 cm. Will the two braces be exactly the same shape and size (so either fits the same slot)? Justify with a criterion.",
    answer: "Yes - SSS", accept: ["Yes - the same three side lengths (12, 16, 20) in both, so the braces are congruent by SSS; either fits the slot", "Yes, by SSS"],
    hints: [
      "The order the lengths are listed in doesn't matter - what matters is the SET of three lengths. Compare the two sets.",
      "Identical sets of side lengths lock identical triangles.",
      "Name the all-sides criterion and connect it to the slot: congruent means interchangeable.",
    ],
    wrongFeedback:
      "Same three lengths in both braces (12, 16, 20) - order does not matter for SSS. Yes: congruent by SSS, so either brace fits the slot.",
  },
  {
    visual: {"kind": "triangle", "angles": [65, 50, 65], "sideLabels": ["AB = 8", null, null], "angleLabels": ["65°", "50°", null], "vertexLabels": ["A", "B", "C"], "label": "Triangle ABC", "second": {"angles": [65, 50, 65], "sideLabels": ["DE = 8", null, null], "angleLabels": ["65°", "50°", null], "label": "Triangle DEF"}, "caption": "The gate pair by their angles: 65° and 50° given in each, the third angle (65°) forced by the sum, and the side of length 8 joining the two given angles in each triangle. Prove it properly: name the criterion, verify each of its three required pairs — angle, the side between them, angle — then write the statement in corresponding order."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Triangle ABC has angle A = 65 degrees, AB = 8, angle B = 50 degrees. Triangle DEF has angle D = 65 degrees, DE = 8, angle E = 50 degrees. Name the criterion and write the congruence statement.",
    answer: "ASA; ABC ≅ DEF", accept: ["ASA; ABC ≅ DEF", "ASA. Required pairs: angle A = angle D = 65 degrees; AB = DE = 8, and AB is the included side of angle A and angle B while DE is the included side of angle D and angle E; angle B = angle E = 50 degrees. All three ASA requirements hold, so triangle ABC is congruent to triangle DEF"],
    hints: [
      "Inventory the data: two angle pairs and one side pair. Which criterion consumes exactly that inventory?",
      "That criterion needs the side to be INCLUDED - check which two angles each given side joins.",
      "Verify the three requirements one at a time (angle, included side, angle), then write the statement in corresponding order.",
    ],
    wrongFeedback:
      "Inventory first: two angle pairs (65°, 50°) and the side between them (8). AB joins angles A and B and DE joins D and E, so the side is included in both: ASA, and the statement runs ABC ≅ DEF in corresponding order.",
  },
];

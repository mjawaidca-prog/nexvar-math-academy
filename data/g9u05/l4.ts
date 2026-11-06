// Lesson G9U05 L4 - transcribed from curriculum/content/G9U05-triangles.md
import type { PracticeItem } from "../u04";
import type { G9U05LessonData } from "./index";

export const G9U05L4_GOAL =
  "I can use the triangle proportionality theorem (a line parallel to one side divides the other two sides proportionally, creating a smaller similar triangle) and the altitude theorem (the altitude to the hypotenuse of a right triangle creates two smaller triangles similar to the original and to each other) to set up and solve proportions for unknown lengths.";

export const G9U05L4_VOCAB = [
  { term: "Parallel cut", def: "a line segment drawn inside a triangle, parallel to one side and joining the other two sides (the setup of the proportionality theorem)." },
  { term: "Proportion", def: "an equality of two ratios, like 4/6 = 6/9 - the working tool of this lesson; solved by cross-multiplication." },
  { term: "Altitude", def: "a segment from a vertex perpendicular to the opposite side; in this lesson, from the right angle of a right triangle to its hypotenuse." },
  { term: "Hypotenuse", def: "the side opposite the right angle, the longest side of a right triangle (review term, load-bearing today)." },
];

export const G9U05L4_TEACHING: G9U05LessonData["teaching"] = {
  workedExample:
    "In triangle ABC, point D lies on AB and point E lies on AC, with DE parallel to BC. Given AD = 4, DB = 6, AE = 6, find EC. Step 1: Why similarity holds: angle A is common to triangle ADE and triangle ABC, and DE parallel to BC makes the corresponding angles at D and E equal to those at B and C. So triangle ADE is similar to triangle ABC by AA - the cut creates a smaller copy of the whole. Step 2: Because the smaller triangle is a scaled copy, the sides are divided proportionally: AD/DB = AE/EC. Step 3: Substitute: 4/6 = 6/EC, so 4 x EC = 36 and EC = 9. (Also note AD/AB = 4/10: the scale factor of the small triangle is 2/5.) Say it plainly: parallel lines preserve angles; preserved angles give AA; AA gives proportions. The theorem is the shortcut name for that whole chain. Altitude example. Triangle ABC is right-angled at A, with AB = 6, AC = 8, BC = 10. The altitude from A meets BC at D. Find BD. Step 1: The altitude creates a smaller triangle ABD that shares angle B with the whole triangle ABC and has a right angle at D matching the right angle at A - so triangle ABD is similar to triangle CBA by AA. Step 2: Match leg to hypotenuse on both triangles: AB/BC = BD/AB. Step 3: Substitute: 6/10 = BD/6, so BD = 36/10 = 3.6. (The other segment follows the other leg: CD = 8^2/10 = 6.4, and the check is 3.6 + 6.4 = 10 = BC.) Say it plainly: each hypotenuse segment is governed by the leg that touches it - leg squared, divided by the hypotenuse.",
  selfExplanation: {
    prompt: "The proportionality theorem works because the cut-off triangle is similar to the whole triangle. That similarity comes from...",
    choices: [
      "AA: the shared angle at A plus corresponding angles from the parallel lines",
      "The cut being parallel makes all four segments equal",
      "Because the small triangle shares the side BC with the whole triangle",
    ],
    answer: "AA: the shared angle at A plus corresponding angles from the parallel lines",
  },
  paired: "In triangle ABC, DE is parallel to BC with D on AB and E on AC. AD = 3, DB = 9, AE = 2. Find EC -> 3/9 = 2/EC, so EC = 6",
  faded:
    "\"AD/DB = 5/10 and AE = 4: AE/EC = 5/10 gives EC = ___\" -> 8",
  visuals: {
      workedExample: {"kind": "ratioTable", "rowLabels": ["Side AB segments", "Side AC segments"], "columns": [{"top": "AD = 4", "bottom": "AE = 6"}, {"top": "DB = 6", "bottom": "EC = 9"}], "highlightCol": 1, "caption": "The proportion the parallel cut creates, as a table: AD over AE is 4 over 6, and DB over EC is 6 over 9 — the same ratio, because the cut-off triangle ADE is a scaled copy of the whole (AA: the shared angle at A plus corresponding angles from the parallels). The geometric picture — triangle ABC with segment DE drawn inside it, parallel to BC — cannot be drawn by any current component (gap B-G3); this table is its honest substitute, and EC = 9 is the worked example's own result."},
      paired: {"kind": "ratioTable", "rowLabels": ["Side AB segments", "Side AC segments"], "columns": [{"top": "AD = 3", "bottom": "AE = 2"}, {"top": "DB = 9", "bottom": "EC = 6"}], "highlightCol": 1, "caption": "The paired proportion: 3 over 2 on side AB's segments, 9 over EC on side AC's — cross-multiplying 3/9 = 2/EC gives EC = 6, the paired example's result. The cut segment DE itself is gap B-G3 (no component draws an interior segment); the table carries the proportion it creates."},
  },
};

export const G9U05L4_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "ratioTable", "rowLabels": ["Side AB segments", "Side AC segments"], "columns": [{"top": "AD = 5", "bottom": "AE = 7"}, {"top": "DB = 5", "bottom": "EC = ?"}], "caption": "The givens as a proportion table: AD and DB on the first side, AE and the unknown EC on the second. The parallel cut guarantees the two columns share one ratio — set AD/DB equal to AE/EC and cross-multiply for the ?. (The cut itself is not drawn — gap B-G3.)"},
    n: 1, type: "short",
    question: "In triangle ABC, D is on AB, E is on AC, and DE is parallel to BC. AD = 5, DB = 5, AE = 7. Find EC.",
    answer: "EC = 7", accept: ["7", "EC = 7 (AD/DB = AE/EC: 5/5 = 7/EC, so EC = 7)"],
    hints: [
      "Parallel cut - which theorem governs, and which four segments does it relate?",
      "The proportion pairs part with part: AD with DB on one side, AE with EC on the other.",
      "Substitute the three known segments into AD/DB = AE/EC and cross-multiply for the unknown.",
    ],
    wrongFeedback:
      "Parallel cut, part-to-part: AD/DB = AE/EC gives 5/5 = 7/EC, so EC = 7. Equal parts on one side mean equal parts on the other.",
  },
  {
    visual: {"kind": "ratioTable", "rowLabels": ["Side AB (part / whole)", "Side AC (part / whole)"], "columns": [{"top": "AD = 2", "bottom": "AE = 3"}, {"top": "AB = 8", "bottom": "AC = ?"}], "caption": "This time the unknown is a WHOLE side, so the table uses the part-to-whole form: AD over AE in the first column, AB over AC in the second. Keep the two columns built the same way — part over part, whole over whole — and cross-multiply for AC."},
    n: 2, type: "short",
    question: "In triangle ABC, DE is parallel to BC (D on AB, E on AC). AD = 2, AB = 8, AE = 3. Find AC.",
    answer: "AC = 12", accept: ["12", "AC = 12 (part-to-whole form: AD/AB = AE/AC: 2/8 = 3/AC, so AC = 12)"],
    hints: [
      "This time a WHOLE side is unknown - use the part-to-whole version of the proportion.",
      "AD/AB pairs the small triangle's side with the whole side; AE/AC must match that same pairing.",
      "Substitute into AD/AB = AE/AC and cross-multiply.",
    ],
    wrongFeedback:
      "Part-to-whole form: AD/AB = AE/AC gives 2/8 = 3/AC, so AC = 12. Keep the same form on both sides of the proportion.",
  },
  {
    n: 3, type: "mc",
    question: "In the altitude theorem setup - right triangle, altitude drawn from the right angle to the hypotenuse - how many triangles are there in total, all mutually similar?",
    choices: ["1", "2", "3", "4"], answer: "3",
    hints: [
      "Count the pieces: the original, plus what the altitude creates.",
      "The altitude splits the original into two smaller triangles; the theorem says each is similar to the original - and therefore to each other.",
      "Add the original to the two pieces.",
    ],
    wrongFeedback:
      "Count the similar triangles the altitude creates: the two small ones plus the whole triangle - 3, all similar by AA.",
  },
  {
    visual: {"kind": "ratioTable", "rowLabels": ["Along AB", "Along the parallel sides"], "columns": [{"top": "AD = 6", "bottom": "DE = 8"}, {"top": "AB = 9", "bottom": "BC = ?"}], "caption": "DE and BC are corresponding sides of the small and whole triangles, so their ratio is the scale factor — and AD over AB is that same factor: 6 over 9 (AB is AD + DB = 6 + 3). Set DE/BC equal to it and cross-multiply for the ?. The parallel cut that creates the two triangles is gap B-G3; the table carries its proportion."},
    n: 4, type: "short",
    question: "In triangle ABC, DE is parallel to BC (D on AB, E on AC). AD = 6, DB = 3, DE = 8. Find BC.",
    answer: "BC = 12", accept: ["12", "BC = 12 (scale factor of triangle ADE to triangle ABC is AD/AB = 6/9 = 2/3; BC = 8 / (2/3) = 12)"],
    hints: [
      "DE and BC are corresponding sides of the small and whole triangles - their ratio is the scale factor. Where else does that factor appear?",
      "AD/AB gives the same factor: 6/(6 + 3).",
      "Set DE/BC equal to AD/AB and cross-multiply for BC.",
    ],
    wrongFeedback:
      "The small triangle is similar to the whole: AD/AB = DE/BC gives 6/9 = 8/BC, so BC = 12.",
  },
  {
    visual: {"kind": "triangle", "legs": [6, 8], "sideLabels": ["PQ = 6", "QR = 10", "RP = 8"], "vertexLabels": ["P", "Q", "R"], "rightAngleAt": 0, "label": "Triangle PQR, right-angled at P", "caption": "The outer right triangle: legs PQ = 6 and PR = 8, hypotenuse QR = 10, right angle at P. The altitude from P down to QR — the segment whose foot S splits the hypotenuse, with QS the piece beside PQ — is NOT drawn: no component draws an interior segment (gap B-G3). Work from the similarity the altitude creates: the small triangle at Q is similar to the whole, so PQ/QR = QS/PQ."},
    n: 5, type: "short",
    question: "Triangle PQR is right-angled at P. The altitude from P meets QR at S. PQ = 6, PR = 8, QR = 10. Find QS (the hypotenuse segment adjacent to PQ).",
    answer: "QS = 3.6", accept: ["3.6", "QS = 3.6 (from triangle QSP similar to triangle QPR by AA: PQ/QR = QS/PQ: 6/10 = QS/6, so QS = 36/10 = 3.6)"],
    hints: [
      "QS lives in the small triangle that shares angle Q with the whole. Write that similarity first.",
      "In triangle QSP similar to triangle QPR, the proportion pairs leg-to-hypotenuse on both sides: PQ/QR = QS/PQ.",
      "Substitute PQ = 6 and QR = 10, then cross-multiply: QS = 6^2/10.",
    ],
    wrongFeedback:
      "Each segment is governed by the leg touching it: QS = PQ^2/QR = 36/10 = 3.6. (The other segment is 8^2/10 = 6.4, and 3.6 + 6.4 = 10, the hypotenuse.)",
  },
  {
    visual: {"kind": "ratioTable", "rowLabels": ["Numerator", "Denominator"], "columns": [{"top": "h", "bottom": "9"}, {"top": "4", "bottom": "h"}], "caption": "The given proportion itself, as a table: h over 9 equals 4 over h. The altitude h appears on both sides — cross-multiply and the two h's combine into a single squared term. (The right triangle and its altitude are gap B-G3; the proportion is the item's actual given, and h's value is nowhere in this table.)"},
    n: 6, type: "short",
    question: "In a right triangle, the altitude to the hypotenuse divides the hypotenuse into segments of 4 and 9. The altitude h satisfies h/9 = 4/h (from the similarity of the two smaller triangles). Find h.",
    answer: "h = 6", accept: ["6", "h = 6 (h^2 = 4 x 9 = 36, and h > 0, so h = 6)"],
    hints: [
      "The given proportion has h on both sides - what single equation does cross-multiplying produce?",
      "h^2 equals the product of the two segments.",
      "Multiply 4 by 9 and take the (positive) square root.",
    ],
    wrongFeedback:
      "The altitude is the geometric mean of the two segments: h^2 = 4 x 9 = 36, so h = 6.",
  },
  {
    visual: {"kind": "ratioTable", "rowLabels": ["Side AB segments", "Side AC segments"], "columns": [{"top": "AD = 8 m", "bottom": "AE = 10 m"}, {"top": "DB = 4 m", "bottom": "EC = ?"}], "caption": "The garden plot's proportion: the path DE, parallel to the back edge BC, splits the two sides in one ratio — 8 over 10 in the first column, 4 over the unknown EC in the second. Cross-multiply for the remaining stretch from the path to corner C. (The path segment itself is gap B-G3.)"},
    n: 7, type: "short",
    question: "A triangular garden plot ABC has a path DE built parallel to the back edge BC, with D on AB and E on AC. AD = 8 m, DB = 4 m, AE = 10 m. How long is EC - the remaining stretch of side AC from the path to corner C?",
    answer: "EC = 5 m", accept: ["5 m", "5", "EC = 5 m (AD/DB = AE/EC: 8/4 = 10/EC, so EC = 5)"],
    hints: [
      "A path parallel to one side inside a triangle - name the theorem and its proportion.",
      "Pair the segments along each cut side: AD with DB, AE with EC.",
      "Substitute the three known lengths and cross-multiply for EC.",
    ],
    wrongFeedback:
      "Keep one proportion form on both sides - part-to-part (AD/DB = AE/EC) or part-to-whole. Mixing the two forms is the classic error here. Solving gives EC = 5 m.",
  },
  {
    visual: {"kind": "ratioTable", "rowLabels": ["Josh's left side: AB", "Josh's right side: AC"], "columns": [{"top": "AD = 4", "bottom": "AE = 6"}, {"top": "AB = 12", "bottom": "EC = ?"}], "caption": "Josh's setup, laid out so its structure is visible: his left column pairs a part (AD) with a part (AE), but his equation then divides by AB — a WHOLE — on one side and by EC — a PART — on the other. A proportion's two sides must be built the same way. Rebuild it part-to-part (or whole-to-whole), cross-multiply, and give the correct EC. AB = 12 here is AD + DB = 4 + 8, a given-side sum, not Josh's answer."},
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "In triangle ABC with DE parallel to BC (D on AB, E on AC), AD = 4, DB = 8, AE = 6. Josh sets up AD/AB = AE/EC and computes EC = 18. Find his error and the correct value of EC.",
    answer: "EC = 12 - Josh mixed part-to-whole with part-to-part", accept: ["Josh mixed the two legitimate forms: he paired a part-to-WHOLE ratio on the left (AD/AB) with a part-to-PART ratio on the right (AE/EC). The forms must match: AD/DB = AE/EC (part-to-part) gives 4/8 = 6/EC, so EC = 12; or AD/AB = AE/AC (part-to-whole) gives AC = 18, and then EC = AC - AE = 12", "EC = 12"],
    hints: [
      "Both of Josh's fractions look plausible - compare their STRUCTURE: what is each denominator measuring, a part or a whole?",
      "Left: AB is the whole side. Right: EC is a part. A proportion's two sides must be built the same way. Rebuild it part-to-part.",
      "Set AD/DB equal to AE/EC with the given numbers and cross-multiply - then sanity-check by computing AC the other way and subtracting AE.",
    ],
    wrongFeedback:
      "A proportion's two sides must be built the same way: part/part with part/part, or part/whole with part/whole. Josh's setup mixed them - and produced AC while calling it EC. Rebuild one consistent form and check against the other.",
  },
  {
    visual: {"kind": "triangle", "legs": [15, 20], "sideLabels": ["AB = 15", "BC = 25", "CA = 20"], "vertexLabels": ["A", "B", "C"], "rightAngleAt": 0, "label": "Triangle ABC, right-angled at A", "caption": "The outer right triangle: legs AB = 15 and AC = 20, hypotenuse BC = 25, right angle at A. The altitude from A to BC is NOT drawn (gap B-G3) — BD is the hypotenuse piece beside AB, inside the small triangle that shares angle B with the whole. The proportion pairs leg over hypotenuse (whole) with segment over leg (small): AB/BC = BD/AB."},
    n: 9, type: "short",
    question: "Triangle ABC is right-angled at A, with AB = 15, AC = 20, BC = 25. The altitude from A meets BC at D. Find BD.",
    answer: "BD = 9", accept: ["9", "BD = 9 (AB/BC = BD/AB: 15/25 = BD/15, so BD = 225/25 = 9)"],
    hints: [
      "BD is the segment adjacent to AB, inside the small triangle sharing angle B. Which proportion pairs them?",
      "Leg over hypotenuse (whole) equals segment over leg (small): AB/BC = BD/AB.",
      "Substitute AB = 15 and BC = 25 and cross-multiply: BD = 15^2/25.",
    ],
    wrongFeedback:
      "Segment by the touching leg: BD = AB^2/BC = 225/25 = 9. The other segment is 400/25 = 16, and 9 + 16 = 25, the hypotenuse.",
  },
  {
    visual: {"kind": "triangle", "legs": [12, 16], "sideLabels": ["leg = 12", "hypotenuse = 20", "leg = 16"], "rightAngleAt": 0, "label": "The right triangle, right angle at A", "caption": "The gate triangle: legs 12 and 16, hypotenuse 20, right angle at A. The altitude from A — not drawn, gap B-G3 — splits the hypotenuse into the two segments you must find, one beside each leg. Run the leg proportion twice (segment = leg² / hypotenuse), once per leg, then verify with the segment-sum check: your two answers must rebuild 20 exactly."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right triangle has legs 12 and 16 and hypotenuse 20, with the right angle at A and altitude from A meeting the hypotenuse at D. Find both hypotenuse segments.",
    answer: "7.2 and 12.8", accept: ["7.2; 12.8", "The segment adjacent to the leg 12 is 7.2; the segment adjacent to the leg 16 is 12.8; check: 7.2 + 12.8 = 20 = the hypotenuse"],
    hints: [
      "Two unknowns, two proportions - each segment is governed by the leg it touches. Set them up separately.",
      "For the segment beside leg L: L/hypotenuse = segment/L. Run it once for L = 12 and once for L = 16.",
      "Compute each segment as L^2/20, then add them: the sum must rebuild the hypotenuse exactly - if it doesn't, a proportion was mismatched.",
    ],
    wrongFeedback:
      "Each segment belongs to the leg it touches: segment = L² / hypotenuse. For leg 12: 144/20 = 7.2. For leg 16: 256/20 = 12.8. Sum check: 7.2 + 12.8 = 20, the hypotenuse - if your two segments do not rebuild 20, a proportion was mismatched.",
  },
];

// Lesson G9U05 L4 - transcribed from curriculum/content/G9U05-triangles.md
import type { PracticeItem } from "../u04";

export const G9U05L4_GOAL =
  "I can use the triangle proportionality theorem (a line parallel to one side divides the other two sides proportionally, creating a smaller similar triangle) and the altitude theorem (the altitude to the hypotenuse of a right triangle creates two smaller triangles similar to the original and to each other) to set up and solve proportions for unknown lengths.";

export const G9U05L4_VOCAB = [
  { term: "Parallel cut", def: "a line segment drawn inside a triangle, parallel to one side and joining the other two sides (the setup of the proportionality theorem)." },
  { term: "Proportion", def: "an equality of two ratios, like 4/6 = 6/9 - the working tool of this lesson; solved by cross-multiplication." },
  { term: "Altitude", def: "a segment from a vertex perpendicular to the opposite side; in this lesson, from the right angle of a right triangle to its hypotenuse." },
  { term: "Hypotenuse", def: "the side opposite the right angle, the longest side of a right triangle (review term, load-bearing today)." },
];

export const G9U05L4_TEACHING = {
  workedExample:
    "In triangle ABC, point D lies on AB and point E lies on AC, with DE parallel to BC. Given AD = 4, DB = 6, AE = 6, find EC. Step 1: Why similarity holds: angle A is common to triangle ADE and triangle ABC, and DE parallel to BC makes the corresponding angles at D and E equal to those at B and C. So triangle ADE is similar to triangle ABC by AA - the cut creates a smaller copy of the whole. Step 2: Because the smaller triangle is a scaled copy, the sides are divided proportionally: AD/DB = AE/EC. Step 3: Substitute: 4/6 = 6/EC, so 4 x EC = 36 and EC = 9. (Also note AD/AB = 4/10: the scale factor of the small triangle is 2/5.) Say it plainly: parallel lines preserve angles; preserved angles give AA; AA gives proportions. The theorem is the shortcut name for that whole chain.",
  selfExplanation: {
    prompt: "The proportionality theorem works because the cut-off triangle is similar to the whole triangle. That similarity comes from...",
    choices: [
      "AA: the shared angle at A plus corresponding angles from the parallel lines",
      "The cut being parallel makes all four segments equal",
    ],
    answer: "AA: the shared angle at A plus corresponding angles from the parallel lines",
  },
  paired: "In triangle ABC, DE is parallel to BC with D on AB and E on AC. AD = 3, DB = 9, AE = 2. Find EC -> 3/9 = 2/EC, so EC = 6",
  faded:
    "\"AD/DB = 5/10 and AE = 4: AE/EC = 5/10 gives EC = ___\" -> 8",
};

export const G9U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In triangle ABC, D is on AB, E is on AC, and DE is parallel to BC. AD = 5, DB = 5, AE = 7. Find EC.",
    answer: "EC = 7", accept: ["7", "EC = 7 (AD/DB = AE/EC: 5/5 = 7/EC, so EC = 7)"],
    hints: [
      "Parallel cut - which theorem governs, and which four segments does it relate?",
      "The proportion pairs part with part: AD with DB on one side, AE with EC on the other.",
      "Substitute the three known segments into AD/DB = AE/EC and cross-multiply for the unknown.",
    ],
  },
  {
    n: 2, type: "short",
    question: "In triangle ABC, DE is parallel to BC (D on AB, E on AC). AD = 2, AB = 8, AE = 3. Find AC.",
    answer: "AC = 12", accept: ["12", "AC = 12 (part-to-whole form: AD/AB = AE/AC: 2/8 = 3/AC, so AC = 12)"],
    hints: [
      "This time a WHOLE side is unknown - use the part-to-whole version of the proportion.",
      "AD/AB pairs the small triangle's side with the whole side; AE/AC must match that same pairing.",
      "Substitute into AD/AB = AE/AC and cross-multiply.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "In triangle ABC, DE is parallel to BC (D on AB, E on AC). AD = 6, DB = 3, DE = 8. Find BC.",
    answer: "BC = 12", accept: ["12", "BC = 12 (scale factor of triangle ADE to triangle ABC is AD/AB = 6/9 = 2/3; BC = 8 / (2/3) = 12)"],
    hints: [
      "DE and BC are corresponding sides of the small and whole triangles - their ratio is the scale factor. Where else does that factor appear?",
      "AD/AB gives the same factor: 6/(6 + 3).",
      "Set DE/BC equal to AD/AB and cross-multiply for BC.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Triangle PQR is right-angled at P. The altitude from P meets QR at S. PQ = 6, PR = 8, QR = 10. Find QS (the hypotenuse segment adjacent to PQ).",
    answer: "QS = 3.6", accept: ["3.6", "QS = 3.6 (from triangle QSP similar to triangle QPR by AA: PQ/QR = QS/PQ: 6/10 = QS/6, so QS = 36/10 = 3.6)"],
    hints: [
      "QS lives in the small triangle that shares angle Q with the whole. Write that similarity first.",
      "In triangle QSP similar to triangle QPR, the proportion pairs leg-to-hypotenuse on both sides: PQ/QR = QS/PQ.",
      "Substitute PQ = 6 and QR = 10, then cross-multiply: QS = 6^2/10.",
    ],
  },
  {
    n: 6, type: "short",
    question: "In a right triangle, the altitude to the hypotenuse divides the hypotenuse into segments of 4 and 9. The altitude h satisfies h/9 = 4/h (from the similarity of the two smaller triangles). Find h.",
    answer: "h = 6", accept: ["6", "h = 6 (h^2 = 4 x 9 = 36, and h > 0, so h = 6)"],
    hints: [
      "The given proportion has h on both sides - what single equation does cross-multiplying produce?",
      "h^2 equals the product of the two segments.",
      "Multiply 4 by 9 and take the (positive) square root.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A triangular garden plot ABC has a path DE built parallel to the back edge BC, with D on AB and E on AC. AD = 8 m, DB = 4 m, AE = 10 m. How long is EC - the remaining stretch of side AC from the path to corner C?",
    answer: "EC = 5 m", accept: ["5 m", "5", "EC = 5 m (AD/DB = AE/EC: 8/4 = 10/EC, so EC = 5)"],
    hints: [
      "A path parallel to one side inside a triangle - name the theorem and its proportion.",
      "Pair the segments along each cut side: AD with DB, AE with EC.",
      "Substitute the three known lengths and cross-multiply for EC.",
    ],
  },
  {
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
    n: 9, type: "short",
    question: "Triangle ABC is right-angled at A, with AB = 15, AC = 20, BC = 25. The altitude from A meets BC at D. Find BD.",
    answer: "BD = 9", accept: ["9", "BD = 9 (AB/BC = BD/AB: 15/25 = BD/15, so BD = 225/25 = 9)"],
    hints: [
      "BD is the segment adjacent to AB, inside the small triangle sharing angle B. Which proportion pairs them?",
      "Leg over hypotenuse (whole) equals segment over leg (small): AB/BC = BD/AB.",
      "Substitute AB = 15 and BC = 25 and cross-multiply: BD = 15^2/25.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right triangle has legs 12 and 16 and hypotenuse 20, with the right angle at A and altitude from A meeting the hypotenuse at D. Find both hypotenuse segments, and verify your answers using the segment-sum check.",
    answer: "7.2 and 12.8", accept: ["The segment adjacent to the leg 12 is 7.2; the segment adjacent to the leg 16 is 12.8; check: 7.2 + 12.8 = 20 = the hypotenuse", "7.2; 12.8"],
    hints: [
      "Two unknowns, two proportions - each segment is governed by the leg it touches. Set them up separately.",
      "For the segment beside leg L: L/hypotenuse = segment/L. Run it once for L = 12 and once for L = 16.",
      "Compute each segment as L^2/20, then add them: the sum must rebuild the hypotenuse exactly - if it doesn't, a proportion was mismatched.",
    ],
  },
];

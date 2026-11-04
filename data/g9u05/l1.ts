// Lesson G9U05 L1 - transcribed from curriculum/content/G9U05-triangles.md
import type { PracticeItem } from "../u04";

export const G9U05L1_GOAL =
  "I can decide whether two fully described triangles must be congruent by checking SSS, SAS, or ASA against their measures, name the criterion I used, and explain why SSA data can never settle the question.";

export const G9U05L1_VOCAB = [
  { term: "Congruent", def: "exactly the same size and shape: every side and every angle of one triangle matches a partner in the other (like two copies from the same stencil)." },
  { term: "Corresponding parts", def: "the sides and angles that match up between two triangles; in triangle ABC congruent to triangle DEF, side AB corresponds to side DE." },
  { term: "Included angle", def: "the angle BETWEEN two named sides: in triangle ABC, the angle at B is the included angle of sides AB and BC, because they meet at B." },
  { term: "Included side", def: "the side BETWEEN two named angles: in triangle ABC, side AB is the included side of the angles at A and B, because it joins them." },
];

export const G9U05L1_TEACHING = {
  workedExample:
    "SSS first. Triangle ABC has AB = 5, BC = 7, CA = 6. Triangle DEF has DE = 5, EF = 7, FD = 6. Step 1: Match the sides in order: AB = DE = 5; BC = EF = 7; CA = FD = 6. Three pairs of equal sides. Step 2: Three fixed side lengths can be assembled in only one shape (the third vertex is pinned by the two lengths that must reach it), so the triangles are congruent: triangle ABC is congruent to triangle DEF, by SSS. SAS next. Triangle GHI has GH = 8, angle H = 40 degrees, HI = 11. Triangle JKL has JK = 8, angle K = 40 degrees, KL = 11. Step 1: Two pairs of equal sides: GH = JK = 8 and HI = KL = 11. Step 2: The equal angles sit BETWEEN those sides: angle H is between GH and HI; angle K is between JK and KL. The angles are included angles. Step 3: Two sides and the included angle lock a triangle completely: triangle GHI is congruent to triangle JKL, by SAS. Say it plainly: a criterion is a lock. SSS locks all three sides; SAS locks two sides and the angle wedged between them. If the data locks the triangle into exactly one possible shape, congruence is proven - not suspected.",
  selfExplanation: {
    prompt: "For SAS, the equal angle must be the INCLUDED angle because...",
    choices: [
      "A non-included angle leaves the far side free to swing, so the same data can build two different triangles",
      "Included angles are always the largest angle",
    ],
    answer: "A non-included angle leaves the far side free to swing, so the same data can build two different triangles",
  },
  paired: "Triangle MNO has MN = 4, NO = 9, OM = 6. Triangle PQR has PQ = 9, QR = 6, RP = 4. Are the triangles congruent, and by which criterion? -> Yes, by SSS: the side lengths match as 4 = RP, 9 = PQ, 6 = QR (M pairs with R, N with P, O with Q)",
  faded:
    "\"Two triangles whose three pairs of corresponding sides are equal are congruent by the ___ criterion\" -> SSS",
};

export const G9U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle ABC has sides 6, 8, 10. Triangle DEF has sides 8, 10, 6. Are the triangles congruent? Name the criterion.",
    answer: "Yes - SSS", accept: ["Yes", "Yes - SSS (the three side lengths match: 6, 8, 10 in both)", "Yes, by SSS"],
    hints: [
      "Which criterion uses ONLY side lengths, and are all three lengths present in both triangles?",
      "List each triangle's lengths in increasing order and compare the lists.",
      "If the two lists agree element for element, name the all-sides criterion.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Triangle GHI has GH = 9, angle H = 55 degrees, HI = 13. Triangle JKL has JK = 9, angle K = 55 degrees, KL = 13. Are the triangles congruent? Name the criterion and write the congruence statement.",
    answer: "Yes - SAS; triangle GHI is congruent to triangle JKL", accept: ["Yes - SAS", "Yes, by SAS - the equal angle is the included angle between the two equal sides in each triangle", "GHI ≅ JKL", "△GHI ≅ △JKL"],
    hints: [
      "Mark what is equal: two side pairs and one angle pair. Where does the angle sit relative to the sides?",
      "Angle H is between GH and HI; angle K is between JK and KL - \"between\" is the deciding word.",
      "With two sides and the included angle equal, name the criterion and write the statement in matching vertex order.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "Triangle MNO has angle M = 70 degrees, MN = 15, angle N = 45 degrees. Triangle PQR has angle P = 70 degrees, PQ = 15, angle Q = 45 degrees. Are the triangles congruent? Name the criterion.",
    answer: "Yes - ASA", accept: ["Yes", "Yes - ASA (MN and PQ are the included sides of the two equal angle pairs)", "Yes, by ASA"],
    hints: [
      "Two angle pairs are equal. What about the side - where does it sit?",
      "MN joins angle M and angle N; PQ joins angle P and angle Q. The side is included between the equal angles in both.",
      "Name the two-angles-and-included-side criterion.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Triangle ABC is equilateral with all sides 7. Triangle DEF has DE = 7, EF = 7, FD = 7. Are the triangles congruent? Name the criterion.",
    answer: "Yes - SSS", accept: ["Yes", "Yes - SSS (three pairs of equal sides, all 7)", "Yes, by SSS"],
    hints: [
      "Equilateral means every side equal WITHIN the triangle - but the criterion asks about pairs ACROSS the two triangles. Count them.",
      "AB = DE, BC = EF, CA = FD: three pairs.",
      "Name the criterion that three equal side pairs trigger.",
    ],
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
  },
  {
    n: 7, type: "short",
    question: "Triangle STU has ST = 11, TU = 14, US = 20. Triangle VWX has VW = 14, WX = 20, XV = 11. The triangles are congruent (SSS). Write the congruence statement.",
    answer: "Triangle STU is congruent to triangle XVW", accept: ["STU ≅ XVW", "△STU ≅ △XVW", "Triangle STU ≅ triangle XVW"],
    hints: [
      "A statement's order IS the correspondence - find it vertex by vertex, not by the letters' positions in the lists.",
      "Vertex S is where sides of length 11 and 20 meet. In triangle VWX, which vertex is where 11 and 20 meet?",
      "Match all three vertices by the two side lengths meeting at each, then write the statement in that order.",
    ],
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
    n: 9, type: "short",
    question: "A carpenter builds two triangular braces. The first has side lengths 12 cm, 16 cm, 20 cm. The second is cut to 16 cm, 20 cm, 12 cm. Will the two braces be exactly the same shape and size (so either fits the same slot)? Justify with a criterion.",
    answer: "Yes - SSS", accept: ["Yes - the same three side lengths (12, 16, 20) in both, so the braces are congruent by SSS; either fits the slot", "Yes, by SSS"],
    hints: [
      "The order the lengths are listed in doesn't matter - what matters is the SET of three lengths. Compare the two sets.",
      "Identical sets of side lengths lock identical triangles.",
      "Name the all-sides criterion and connect it to the slot: congruent means interchangeable.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Triangle ABC has angle A = 65 degrees, AB = 8, angle B = 50 degrees. Triangle DEF has angle D = 65 degrees, DE = 8, angle E = 50 degrees. Prove the triangles are congruent: name the criterion, verify each required pair, and write the congruence statement.",
    answer: "Yes - ASA; triangle ABC is congruent to triangle DEF", accept: ["ASA. Required pairs: angle A = angle D = 65 degrees; AB = DE = 8, and AB is the included side of angle A and angle B while DE is the included side of angle D and angle E; angle B = angle E = 50 degrees. All three ASA requirements hold, so triangle ABC is congruent to triangle DEF", "ASA; ABC ≅ DEF"],
    hints: [
      "Inventory the data: two angle pairs and one side pair. Which criterion consumes exactly that inventory?",
      "That criterion needs the side to be INCLUDED - check which two angles each given side joins.",
      "Verify the three requirements one at a time (angle, included side, angle), then write the statement in corresponding order.",
    ],
  },
];

// Lesson G9U05 L2 - transcribed from curriculum/content/G9U05-triangles.md
import type { PracticeItem } from "../u04";

export const G9U05L2_GOAL =
  "I can read a congruence statement as a vertex-by-vertex matching: extract all three pairs of equal sides and all three pairs of equal angles from it, use it to find unknown measures, and write a correct statement for two triangles whose data is given in scrambled order.";

export const G9U05L2_VOCAB = [
  { term: "Congruence statement", def: "the written claim triangle ABC is congruent to triangle RST; its power is that position encodes matching: 1st matches 1st, 2nd matches 2nd, 3rd matches 3rd." },
  { term: "Corresponding vertices", def: "the matched corners: in triangle ABC congruent to triangle RST, A corresponds to R, B to S, C to T." },
  { term: "Corresponding sides", def: "sides joining corresponding vertices: AB corresponds to RS, BC to ST, CA to TR - equal in length." },
  { term: "Corresponding angles", def: "angles at corresponding vertices: angle A corresponds to angle R, and so on - equal in measure." },
];

export const G9U05L2_TEACHING = {
  workedExample:
    "You are told triangle ABC is congruent to triangle RST, and triangle ABC has AB = 5, BC = 9, CA = 7, angle A = 40 degrees, angle B = 100 degrees, angle C = 40 degrees. Step 1: Read the correspondence off the positions: A matches R, B matches S, C matches T. Step 2: Sides: AB joins the 1st and 2nd vertices, so AB = RS = 5. BC joins 2nd and 3rd: BC = ST = 9. CA joins 3rd and 1st: CA = TR = 7. Step 3: Angles sit AT vertices: angle A = angle R = 40 degrees, angle B = angle S = 100 degrees, angle C = angle T = 40 degrees. (Sanity check: 40 + 100 + 40 = 180 in both triangles.) Say it plainly: a congruence statement is a compressed file. Unzip it by position - vertex to vertex, then sides by their endpoints, then angles by their vertices - and all six equalities fall out without measuring anything.",
  selfExplanation: {
    prompt: "In triangle ABC congruent to triangle RST, side CA equals TR (not RS) because...",
    choices: [
      "C and A are the 3rd and 1st vertices; in the second name, the 3rd and 1st vertices are T and R",
      "The letters C and T are both consonants",
    ],
    answer: "C and A are the 3rd and 1st vertices; in the second name, the 3rd and 1st vertices are T and R",
  },
  paired: "Given triangle MNO is congruent to triangle XYZ and MN = 6, which side of triangle XYZ measures 6? -> XY (M and N are 1st and 2nd; X and Y are 1st and 2nd)",
  faded:
    "\"Triangle PQR is congruent to triangle STU: angle Q corresponds to angle ___\" -> T (2nd vertex to 2nd vertex)",
};

export const G9U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle ABC is congruent to triangle DEF and angle A = 55 degrees. What is angle D?",
    answer: "55 degrees", accept: ["55°", "55", "Angle D = 55 degrees (A is the 1st vertex; D is the 1st vertex - corresponding angles are equal)"],
    hints: [
      "Angles live AT vertices - which position does A hold in the statement, and who holds it in the second name?",
      "Position 1 matches position 1: A matches D.",
      "Read the measure across the correspondence.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Triangle ABC is congruent to triangle DEF and BC = 14. Which side of triangle DEF measures 14?",
    answer: "EF", accept: ["Side EF", "EF (B and C are the 2nd and 3rd vertices; E and F are the 2nd and 3rd)"],
    hints: [
      "A side is named by its two endpoints - what are BC's positions in the statement?",
      "2nd and 3rd. Find the side joining the 2nd and 3rd vertices of the second name.",
      "Name the side with endpoints E and F.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "In triangle PQR congruent to triangle STU, vertex Q corresponds to:",
    choices: ["S", "T", "U", "It cannot be determined"], answer: "T",
    hints: [
      "Correspondence is pure position: count Q's place in its name.",
      "P-Q-R: Q is 2nd. S-T-U: the 2nd letter is...?",
      "Match 2nd position to 2nd position.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Triangle XYZ is congruent to triangle ABC, with XY = 9, YZ = 12, ZX = 15. Find AB, BC, and CA.",
    answer: "AB = 9, BC = 12, CA = 15", accept: ["AB = 9; BC = 12; CA = 15 (X matches A, Y matches B, Z matches C by position)"],
    hints: [
      "Unzip by position first: write out the three vertex pairs before touching any side.",
      "XY joins positions 1-2, so it matches AB. YZ joins 2-3, so BC. ZX joins 3-1, so CA.",
      "Transfer each length across its position pair.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Triangle MNO is congruent to triangle PQR, with angle M = 80 degrees and angle N = 35 degrees. Find angle R.",
    answer: "65 degrees", accept: ["65°", "65", "Angle R = 65 degrees (angle O = 180 - 80 - 35 = 65 degrees, and R corresponds to O - both 3rd vertices)"],
    hints: [
      "Angle R isn't in triangle MNO - whose partner is it? Position 3. So first find the angle at position 3 of triangle MNO.",
      "You know two of triangle MNO's angles; the angle sum gives the third.",
      "Compute 180 - 80 - 35 and transfer it across the 3rd-position correspondence.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Two congruent triangular flags are sewn. The pattern is recorded as triangle GHI congruent to triangle JKL. On the first flag, the seam from G to H measures 30 cm. Which seam on the second flag measures 30 cm, and how do you know without measuring it?",
    answer: "The seam from J to K", accept: ["JK - GH joins the 1st and 2nd vertices, JK joins the 1st and 2nd vertices of the matching name; corresponding sides are equal", "The J-to-K seam"],
    hints: [
      "\"Without measuring\" means the answer must come from the statement - from positions. What positions does the G-H seam connect?",
      "1st to 2nd. Find the seam joining 1st to 2nd in the second flag's name.",
      "Name that seam and cite the rule: corresponding sides of congruent triangles are equal.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Triangle ABC has AB = 5, BC = 8, CA = 6. Triangle DEF has DE = 8, EF = 6, FD = 5. Write the congruence statement.",
    answer: "Triangle ABC is congruent to triangle FDE", accept: ["ABC ≅ FDE", "△ABC ≅ △FDE", "Triangle ABC ≅ triangle FDE"],
    hints: [
      "Ignore listing order. For vertex A, note the two side lengths that meet there: AB and CA.",
      "A touches lengths 5 and 6. In triangle DEF, which vertex touches sides of length 5 and 6? Repeat for B (5 and 8).",
      "Assemble the three matches into positions and write the statement.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Given triangle ABC is congruent to triangle DEF, Sam writes: \"AB = EF, and angle C = angle D.\" Both claims are wrong. Find the correct version of each and explain the rule Sam broke.",
    answer: "AB = DE, and angle C = angle F", accept: ["Sam scrambled the positions. Correct: AB = DE (positions 1-2 match positions 1-2), and angle C = angle F (position 3 matches position 3: C matches F, not D). The rule: in a congruence statement, matching is by POSITION - 1st to 1st, 2nd to 2nd, 3rd to 3rd - for vertices, and sides/angles are read off those positions"],
    hints: [
      "Write the position pairs first: A matches ?, B matches ?, C matches ?. Every other fact must come from those three pairs.",
      "AB joins positions 1 and 2 - so its partner joins positions 1 and 2 of the second name: D and ?. And angle C sits at position 3 - whose name sits at position 3 opposite it?",
      "Rebuild both claims strictly from the position pairs and state the position rule.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Triangle STU is congruent to triangle VWX, with ST = 7, TU = 9, US = 11, angle S = 45 degrees, angle T = 75 degrees, angle U = 60 degrees. List all three pairs of equal sides and all three pairs of equal angles for triangle VWX.",
    answer: "VW = 7, WX = 9, XV = 11; angle V = 45 degrees, angle W = 75 degrees, angle X = 60 degrees", accept: ["Sides: VW = 7, WX = 9, XV = 11. Angles: angle V = 45 degrees, angle W = 75 degrees, angle X = 60 degrees"],
    hints: [
      "Six facts, all from three position pairs. Write the pairs down first.",
      "Sides: ST (1-2) matches VW; TU (2-3) matches WX; US (3-1) matches XV. Angles transfer vertex by vertex.",
      "Transfer each measure across its pair, then run the angle-sum sanity check on the second triangle.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Triangle ABC has AB = 8, BC = 15, CA = 10, angle A = 53 degrees, angle B = 82 degrees, angle C = 45 degrees. Triangle DEF has DE = 15, EF = 10, FD = 8, angle D = 82 degrees, angle E = 45 degrees, angle F = 53 degrees. Determine the correspondence, write the congruence statement, and verify all six pairs of corresponding parts.",
    answer: "Triangle ABC is congruent to triangle FDE", accept: ["ABC ≅ FDE", "△ABC ≅ △FDE", "Correspondence: A matches F (A touches sides 8 and 10; F touches FD = 8 and EF = 10), B matches D (B touches 8 and 15; D touches FD = 8 and DE = 15), C matches E. Verification - sides: AB = FD = 8, BC = DE = 15, CA = EF = 10. Angles: angle A = angle F = 53 degrees, angle B = angle D = 82 degrees, angle C = angle E = 45 degrees"],
    hints: [
      "Build the correspondence from side endpoints, as in the worked example: at each vertex of triangle ABC, record the two lengths meeting there.",
      "A meets 8 and 10 - find the vertex of triangle DEF meeting 8 and 10. B meets 8 and 15; C is what remains.",
      "Write the statement from the three matches, then audit it: three side pairs by position, three angle pairs by position, and both angle sums.",
    ],
  },
];

// Lesson USGEOU01 L2 - CCSS HSG-CO.A.3, HSG-CO.B.6 (congruence through rigid motions)
import type { PracticeItem } from "../u04";
import type { USGEOU01LessonData } from "./index";

export const USGEOU01L2_GOAL =
  "I can find the rotations and reflections that carry a rectangle, parallelogram, rhombus or trapezoid onto itself, decide whether two figures are congruent by finding a rigid-motion sequence or explaining why none exists, and state that two triangles are congruent exactly when one can be carried onto the other by rigid motions.";

export const USGEOU01L2_VOCAB = [
  { term: "Congruent figures", def: "two figures are congruent when one can be carried exactly onto the other by a sequence of rigid motions, so all corresponding sides and angles match." },
  { term: "Corresponding parts", def: "the sides and angles of two figures that match up when one figure is carried onto the other: the image of a vertex corresponds to the vertex it lands on." },
  { term: "Line symmetry", def: "a figure has line symmetry when a reflection over some line carries the figure onto itself; that line is a line of symmetry." },
  { term: "Rotational symmetry", def: "a figure has rotational symmetry when a rotation through an angle less than 360 degrees carries the figure onto itself." },
];

export const USGEOU01L2_TEACHING: USGEOU01LessonData["teaching"] = {
  workedExample:
    "Worked example 1 (a figure carried onto itself): a rectangle that is not a square is carried onto itself by exactly three rigid motions: a rotation of 180 degrees about its center, a reflection over the vertical line through its center, and a reflection over the horizontal line through its center. A rotation of 90 degrees does NOT carry it onto itself, because the long and short sides would swap places and not match. Worked example 2 (two triangles): triangle PQR has P(0, 0), Q(3, 0) and R(0, 2). Triangle STU has S(5, 1), T(5, 4) and U(3, 1). First compare sides: PQ = 3 and ST = 3, PR = 2 and SU = 2, so try the matching P -> S, Q -> T, R -> U. Rotate PQR by 90 degrees counterclockwise about the origin, (x, y) -> (-y, x): P(0, 0), Q(0, 3), R(-2, 0). Then translate by (x, y) -> (x + 5, y + 1): P(5, 1), Q(5, 4), R(3, 1) - which is exactly S, T, U in order. Because a sequence of rigid motions carries PQR onto STU, the triangles are congruent. This is the definition of triangle congruence used in this course: two triangles are congruent exactly when one can be carried onto the other by rigid motions. It agrees with the older criteria: if the motion exists, the three pairs of sides and three pairs of angles match, which is what SSS, SAS and ASA each guarantee from partial information.",
  selfExplanation: {
    prompt: "A 90 degree rotation does not carry a non-square rectangle onto itself because...",
    choices: [
      "Rotations are not rigid motions",
      "The long and short sides would not match up",
      "A rectangle can only be moved by translations that slide it along one of its sides at a time",
    ],
    answer: "The long and short sides would not match up",
  },
  paired:
    "Triangle ABC has A(1, 1), B(4, 1) and C(1, 3). Triangle DEF has D(2, 5), E(5, 5) and F(2, 7). Are the triangles congruent? Give a rigid-motion sequence that proves it, or say why none exists. -> Yes. Translate ABC by (x, y) -> (x + 1, y + 4): A(2, 5), B(5, 5), C(2, 7), which is exactly D, E, F in order. A single translation carries one onto the other, so the triangles are congruent.",
  faded:
    "\"A square is carried onto itself by a rotation of ___ degrees about its center (give the smallest positive angle).\" -> 90",
};

export const USGEOU01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which rotation carries a rectangle that is not a square onto itself?",
    choices: ["90 degrees about its center", "180 degrees about its center", "270 degrees about its center", "45 degrees about its center"], answer: "180 degrees about its center",
    hints: [
      "The image must match the rectangle exactly, with long sides landing on long sides.",
      "A quarter turn swaps the long and short sides, so it cannot match.",
      "Think about a half turn: where does each vertex land?",
    ],
    wrongFeedback:
      "A half turn (180 degrees) about the center sends each vertex to the opposite vertex and long sides land on long sides, so the rectangle maps onto itself. Quarter turns (90 or 270 degrees) swap the side lengths and do not match, and 45 degrees tilts the rectangle off itself.",
  },
  {
    n: 2, type: "short",
    question: "A parallelogram that is neither a rectangle nor a rhombus is rotated about its center. Through how many degrees must it be rotated (the smallest positive angle) to be carried onto itself?",
    answer: "180 degrees", accept: ["180", "180 deg"],
    hints: [
      "A general parallelogram has rotational symmetry but no quarter-turn symmetry.",
      "Opposite vertices swap places when the figure maps onto itself.",
      "The angle that swaps opposite vertices is a half turn.",
    ],
    wrongFeedback:
      "A general parallelogram maps onto itself under a half turn, 180 degrees, about its center. A 90 degree rotation would require all sides and angles to match after a quarter turn, which only special parallelograms such as squares have.",
  },
  {
    n: 3, type: "mc",
    question: "Triangle ABC has A(0, 0), B(2, 0) and C(0, 1). Triangle DEF has D(0, 0), E(-2, 0) and F(0, 1). Which single rigid motion carries ABC onto DEF?",
    choices: ["A translation using (x, y) -> (x - 2, y)", "A reflection over the y-axis", "A rotation of 180 degrees about the origin", "A reflection over the x-axis"], answer: "A reflection over the y-axis",
    hints: [
      "Compare B(2, 0) with E(-2, 0): the y-coordinate stayed 0 and the x-coordinate was negated.",
      "Check C(0, 1) and F(0, 1): points on the y-axis stay fixed under this motion.",
      "Match that pattern to the rule (x, y) -> (-x, y).",
    ],
    wrongFeedback:
      "Negating every x-coordinate while keeping y is the rule (x, y) -> (-x, y), a reflection over the y-axis: A(0, 0) -> D(0, 0), B(2, 0) -> E(-2, 0), C(0, 1) -> F(0, 1). A translation would move A off the origin, and the other two choices change the y-coordinates.",
  },
  {
    n: 4, type: "short",
    question: "Triangle G has side lengths 3, 4 and 5. Triangle H has side lengths 3, 4 and 6. Are the two triangles congruent? Answer Yes or No.",
    answer: "No", accept: ["No - not congruent", "Not congruent"],
    hints: [
      "Rigid motions preserve every distance, so congruent triangles must have identical side lengths.",
      "Compare the three side lengths of each triangle as a set.",
      "One side length appears in H but not in G.",
    ],
    wrongFeedback:
      "The triangles are not congruent: G has a side of length 5 and H has a side of length 6 instead, and no rigid motion can change a length. Matching two of the three sides is not enough - all corresponding parts must match.",
  },
  {
    n: 5, type: "mc",
    question: "Two triangles have three pairs of corresponding sides congruent (SSS). What does the rigid-motion definition of congruence say about them?",
    choices: ["They are congruent only if their areas are also equal", "They are congruent, because a rigid-motion sequence carries one onto the other", "They cannot be congruent unless a translation alone joins them", "They are congruent only when both are right triangles"], answer: "They are congruent, because a rigid-motion sequence carries one onto the other",
    hints: [
      "SSS is one of the criteria that guarantee a rigid motion exists.",
      "Congruence in this course means exactly that one figure can be carried onto the other.",
      "Equal areas alone do not guarantee congruence, so look for the choice about the motion itself.",
    ],
    wrongFeedback:
      "When all three pairs of sides match, a sequence of translations, reflections and rotations carries one triangle onto the other, so by definition the triangles are congruent. SSS, SAS and ASA are shortcuts that guarantee the motion exists - the motion is the meaning of congruence.",
  },
  {
    n: 6, type: "short",
    question: "How many lines of symmetry does a rhombus that is not a square have?",
    answer: "2", accept: ["2 lines", "two"],
    hints: [
      "A line of symmetry must fold the rhombus exactly onto itself.",
      "The two diagonals of a rhombus are its fold lines.",
      "The lines through opposite midpoints of the sides do not work for a non-square rhombus.",
    ],
    wrongFeedback:
      "A non-square rhombus folds onto itself only across its two diagonals, so it has 2 lines of symmetry. A square has 4, but the midlines of a slanted rhombus do not map it onto itself.",
  },
  {
    n: 7, type: "short",
    question: "An isosceles trapezoid has exactly one pair of parallel sides and its non-parallel sides are congruent. How many lines of symmetry does it have?",
    answer: "1", accept: ["1 line", "one"],
    hints: [
      "Picture the trapezoid with the longer base at the bottom, centered.",
      "Only the vertical line through the midpoints of the two bases folds it onto itself.",
      "A horizontal fold would swap a longer base with a shorter base, which cannot match.",
    ],
    wrongFeedback:
      "An isosceles trapezoid has exactly 1 line of symmetry: the perpendicular bisector of its bases. No other fold works, because the two bases have different lengths and the figure has no rotational symmetry either.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"Triangle J has vertices (0, 0), (2, 0) and (0, 1). Triangle K has vertices (0, 0), (4, 0) and (0, 1). I can stretch J sideways to land exactly on K, so the triangles are congruent.\" Find Sam's mistake: are the triangles congruent? Answer Yes or No.",
    answer: "No", accept: ["No - not congruent", "Not congruent", "No. A stretch is not a rigid motion, and the base lengths 2 and 4 differ, so no rigid-motion sequence exists."],
    hints: [
      "Ask whether Sam's transformation is one of the rigid motions from this unit.",
      "A stretch changes distances; rigid motions never do.",
      "Compare the base of J (from (0, 0) to (2, 0)) with the base of K.",
    ],
    wrongFeedback:
      "The triangles are not congruent. A stretch is not a rigid motion because it changes distances - the base grows from length 2 to length 4. Since corresponding side lengths differ, no sequence of translations, reflections and rotations can carry J onto K.",
  },
  {
    n: 9, type: "mc",
    question: "A rigid-motion sequence carries triangle M exactly onto triangle N. Which conclusion must be true?",
    choices: ["Only the areas of M and N are equal", "Every corresponding side and angle of M and N is congruent", "M and N must have the same coordinates", "M and N are congruent only if the sequence used a reflection"], answer: "Every corresponding side and angle of M and N is congruent",
    hints: [
      "Rigid motions preserve distances and angle measures.",
      "If one triangle lands exactly on the other, every part lands on a matching part.",
      "Coordinates can change during a motion - what cannot change is lengths and angle measures.",
    ],
    wrongFeedback:
      "Carrying M exactly onto N means every vertex lands on the corresponding vertex, so every corresponding side and angle is congruent - that is what congruence means. Equal area alone is weaker, and the coordinates usually do change during the motion.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Triangle P has side lengths 5, 5 and 8. Triangle Q has side lengths 5, 8 and 5. Are P and Q congruent? Answer Yes or No. (b) How many lines of symmetry does a rectangle that is not a square have?",
    answer: "(a) Yes (b) 2", accept: ["Yes; 2", "Yes and 2", "(a) Yes. (b) 2 - the vertical and horizontal lines through its center."],
    hints: [
      "For (a): compare the side lengths as a set - order does not matter, because vertices can correspond in a different order. For (b): the fold lines of a non-square rectangle run through its center.",
      "(a) Both triangles have the same three lengths: 5, 5 and 8. (b) A non-square rectangle folds onto itself in exactly two ways.",
      "Write both answers: (a) the Yes or No verdict; (b) the number of lines of symmetry.",
    ],
    wrongFeedback:
      "Part (a): Yes - both triangles have side lengths 5, 5 and 8, so SSS holds and a rigid motion carries one onto the other; the order the lengths are listed in does not matter. Part (b): a non-square rectangle has 2 lines of symmetry, the two lines through its center parallel to its sides. Its diagonals are not fold lines - that is the rhombus, not the rectangle.",
  },
];

// Lesson USGEOU02 L3 - CCSS HSG-CO.C.11 (proving theorems about parallelograms)
import type { PracticeItem } from "../u04";
import type { USGEOU02LessonData } from "./index";

export const USGEOU02L3_GOAL =
  "I can prove that opposite sides and opposite angles of a parallelogram are congruent and that its diagonals bisect each other, and I can recognize the converses, such as: if the diagonals of a quadrilateral bisect each other, then the quadrilateral is a parallelogram.";

export const USGEOU02L3_VOCAB = [
  { term: "Parallelogram", def: "a quadrilateral in which both pairs of opposite sides are parallel." },
  { term: "Diagonal", def: "a segment that joins two non-adjacent vertices of a polygon. A quadrilateral has two diagonals." },
  { term: "Bisect", def: "to divide into two congruent parts. Two segments bisect each other when each is cut into two congruent parts at their intersection point." },
  { term: "Converse", def: "a statement formed by swapping the hypothesis and the conclusion of a theorem. A converse is not automatically true; it must be checked or proved separately." },
];

export const USGEOU02L3_TEACHING: USGEOU02LessonData["teaching"] = {
  workedExample:
    "The reasons allowed in this lesson are: the definition of a parallelogram (both pairs of opposite sides are parallel); the Alternate Interior Angles Theorem; the Reflexive Property; the ASA Congruence Theorem; CPCTC; the definition of bisect and of a midpoint; the Vertical Angles Theorem; and the fact that same-side interior angles formed by parallel lines are supplementary. FULL PROOF - opposite sides of a parallelogram are congruent: given parallelogram ABCD, draw the diagonal AC. Statement 1: angle BAC is congruent to angle DCA, and angle BCA is congruent to angle DAC. Reason: Alternate Interior Angles Theorem, because AB is parallel to CD and AD is parallel to BC by the definition of a parallelogram, with AC as transversal. Statement 2: AC is congruent to AC. Reason: Reflexive Property. Statement 3: triangle ABC is congruent to triangle CDA. Reason: ASA Congruence Theorem. Statement 4: AB is congruent to CD and BC is congruent to DA. Reason: CPCTC - so both pairs of opposite sides are congruent. Opposite angles follow from the same pair of triangles: angle B is congruent to angle D by CPCTC, and a second diagonal gives angle A congruent to angle C the same way. FULL PROOF (outline) - diagonals bisect each other: the diagonals AC and BD meet at point E. Triangles AEB and CED have two pairs of alternate interior angles (from the parallel sides, with each diagonal as transversal) and a pair of congruent opposite sides (just proved), so they are congruent by ASA; then AE is congruent to CE and BE is congruent to DE by CPCTC, which by the definition of bisect means the diagonals bisect each other. CONVERSES (stated): if both pairs of opposite sides of a quadrilateral are congruent, it is a parallelogram; if both pairs of opposite angles are congruent, it is a parallelogram; and if the diagonals of a quadrilateral bisect each other, it is a parallelogram. Worked application: in parallelogram WXYZ, side WX measures 13 units, so the opposite side YZ also measures 13 units, and the diagonals meet so that each diagonal is cut into two equal parts.",
  selfExplanation: {
    prompt: "Drawing the diagonal AC is the key step in the opposite-sides proof because...",
    choices: [
      "Diagonals of a parallelogram are always congruent",
      "It splits the parallelogram into two triangles that ASA can prove congruent",
      "It creates four right angles at the center of the parallelogram, which then lets the proof use the fact that all right angles are congruent",
    ],
    answer: "It splits the parallelogram into two triangles that ASA can prove congruent",
  },
  paired:
    "In parallelogram JKLM, side JK measures 9 cm and angle J measures 108 degrees. What are the measures of side LM and angle L, the sides and angles opposite them? -> Side LM is opposite JK, so LM = 9 cm. Angle L is opposite angle J, so angle L measures 108 degrees. Both follow from the theorems proved in this lesson.",
  faded:
    "\"The diagonals of a parallelogram meet at point E. One diagonal measures 22 units, so each of its two parts measures 22 / 2 = ___ units.\" -> 11",
};

export const USGEOU02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In parallelogram ABCD, side AB measures 9 units. What is the length of the opposite side, CD?",
    answer: "9 units", accept: ["9", "9 units long"],
    hints: [
      "Use the theorem proved in this lesson about opposite sides.",
      "Opposite sides of a parallelogram are congruent.",
      "Congruent sides have equal lengths.",
    ],
    wrongFeedback:
      "Opposite sides of a parallelogram are congruent - proved in this lesson with the diagonal and ASA - so CD also measures 9 units.",
  },
  {
    n: 2, type: "mc",
    question: "In the proof that opposite sides of a parallelogram are congruent, the two triangles formed by a diagonal are proved congruent by which theorem?",
    choices: ["The Midsegment Theorem", "The ASA Congruence Theorem", "The Vertical Angles Theorem", "The Linear Pair Postulate"], answer: "The ASA Congruence Theorem",
    hints: [
      "The proof uses two pairs of alternate interior angles and the shared diagonal between them.",
      "Angles on both sides of a shared side is the ASA pattern.",
      "It is one of the triangle congruence theorems named in this lesson.",
    ],
    wrongFeedback:
      "The diagonal is the included side between two pairs of alternate interior angles, which is exactly the ASA pattern. The Midsegment Theorem is about triangles, not this proof, and the other two choices are angle facts, not triangle congruence theorems.",
  },
  {
    n: 3, type: "short",
    question: "In a parallelogram, one angle measures 110 degrees. What is the measure of the angle opposite it?",
    answer: "110 degrees", accept: ["110", "110 deg"],
    hints: [
      "Use the theorem proved in this lesson about opposite angles.",
      "Opposite angles of a parallelogram are congruent.",
      "Congruent angles have equal measures.",
    ],
    wrongFeedback:
      "Opposite angles of a parallelogram are congruent, so the opposite angle also measures 110 degrees. The answer 70 degrees is the measure of a consecutive angle, which is supplementary - not the opposite angle.",
  },
  {
    n: 4, type: "short",
    question: "The diagonals of a parallelogram intersect. One diagonal measures 16 units in total. How long is each part of that diagonal?",
    answer: "8 units", accept: ["8", "8 units long"],
    hints: [
      "Use the theorem proved in this lesson about the diagonals.",
      "The diagonals bisect each other, so each diagonal is cut into two equal parts.",
      "Compute: 16 / 2.",
    ],
    wrongFeedback:
      "The diagonals of a parallelogram bisect each other, so the 16 unit diagonal is cut into two parts of 16 / 2 = 8 units each. Bisect means cut in half - the parts are not 16 units each.",
  },
  {
    n: 5, type: "mc",
    question: "A quadrilateral's diagonals bisect each other. Which conclusion follows, and by what kind of statement?",
    choices: ["It is a parallelogram, by the converse of the diagonals theorem", "It must be a square, by the definition of a parallelogram", "Nothing can be concluded, because converses are never true", "Its diagonals must be congruent, by CPCTC"], answer: "It is a parallelogram, by the converse of the diagonals theorem",
    hints: [
      "This lesson states three converses for parallelograms.",
      "One of them starts from diagonals that bisect each other.",
      "A converse must be stated or proved - and this one is stated in the lesson.",
    ],
    wrongFeedback:
      "The lesson states the converse explicitly: if the diagonals of a quadrilateral bisect each other, the quadrilateral is a parallelogram. It need not be a square, converses can be true when they are proved or stated, and nothing here forces the diagonals to be congruent.",
  },
  {
    n: 6, type: "short",
    question: "In a parallelogram, angle A measures 70 degrees. Angle B is consecutive to angle A (they share a side). What is the measure of angle B?",
    answer: "110 degrees", accept: ["110", "110 deg"],
    hints: [
      "Consecutive angles in a parallelogram are same-side interior angles for parallel sides.",
      "Same-side interior angles formed by parallel lines are supplementary.",
      "Compute: 180 - 70.",
    ],
    wrongFeedback:
      "Consecutive angles of a parallelogram are supplementary, because they are same-side interior angles between parallel sides, so angle B measures 180 - 70 = 110 degrees. Only opposite angles are congruent - angle B is consecutive, not opposite.",
  },
  {
    n: 7, type: "short",
    question: "The diagonals of a parallelogram meet at point E. The segment from one vertex to E measures 5 cm. How long is the segment from E to the opposite vertex, along the same diagonal?",
    answer: "5 cm", accept: ["5", "5 centimeters"],
    hints: [
      "E is where the diagonals cross, and the diagonals bisect each other.",
      "Bisect means E is the midpoint of each diagonal.",
      "The two parts of one diagonal are equal.",
    ],
    wrongFeedback:
      "Because the diagonals bisect each other, E is the midpoint of the diagonal, so the segment from E to the opposite vertex also measures 5 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya says: \"In a parallelogram, the angle opposite a 95 degree angle measures 85 degrees, because angles in a parallelogram are supplementary.\" Find Maya's mistake: what is the correct measure of the opposite angle?",
    answer: "95 degrees", accept: ["95", "95 deg", "Maya used the rule for consecutive angles. Opposite angles of a parallelogram are congruent, so the opposite angle measures 95 degrees."],
    hints: [
      "Maya has mixed up opposite angles with consecutive angles.",
      "Supplementary describes consecutive angles, which share a side.",
      "Which theorem from this lesson describes opposite angles?",
    ],
    wrongFeedback:
      "Opposite angles of a parallelogram are congruent, so the opposite angle measures 95 degrees. The 85 degree figure is 180 - 95, the measure of a consecutive (supplementary) angle - Maya applied the consecutive-angle rule to an opposite angle.",
  },
  {
    n: 9, type: "mc",
    question: "Which condition is enough to prove that a quadrilateral is a parallelogram?",
    choices: ["It has exactly one pair of parallel sides", "Its diagonals bisect each other", "Its diagonals are congruent", "It has four sides"], answer: "Its diagonals bisect each other",
    hints: [
      "Use the converses stated in this lesson.",
      "One pair of parallel sides can be a trapezoid, and congruent diagonals also occur in other quadrilaterals.",
      "Pick the condition that is one of the stated converses.",
    ],
    wrongFeedback:
      "Diagonals that bisect each other is one of the stated converses, so it proves the quadrilateral is a parallelogram. Exactly one pair of parallel sides describes a trapezoid, congruent diagonals also occur in an isosceles trapezoid, and every quadrilateral has four sides.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) In a parallelogram, one side measures 13 units. What is the length of the side opposite it? (b) One diagonal of the same parallelogram measures 20 units. How long is each part of that diagonal?",
    answer: "(a) 13 units (b) 10 units", accept: ["13; 10", "13 units and 10 units"],
    hints: [
      "For (a): opposite sides are congruent. For (b): the diagonals bisect each other.",
      "(a) The opposite side has the same length. (b) Compute 20 / 2.",
      "Write both answers: (a) the opposite side length; (b) the length of each diagonal part.",
    ],
    wrongFeedback:
      "Part (a): opposite sides of a parallelogram are congruent, so the opposite side measures 13 units. Part (b): the diagonals bisect each other, so the 20 unit diagonal is cut into parts of 20 / 2 = 10 units each.",
  },
];

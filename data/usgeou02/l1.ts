// Lesson USGEOU02 L1 - CCSS HSG-CO.C.9 (proving theorems about lines and angles)
import type { PracticeItem } from "../u04";
import type { USGEOU02LessonData } from "./index";

export const USGEOU02L1_GOAL =
  "I can write short two-column proofs: prove the vertical angles theorem, prove that alternate interior angles formed by parallel lines are congruent, and prove that every point on a perpendicular bisector is equidistant from the segment's endpoints, using only definitions, postulates and theorems named in this lesson.";

export const USGEOU02L1_VOCAB = [
  { term: "Two-column proof", def: "a proof organized in two columns: statements on the left, in logical order, and the reason that justifies each statement on the right." },
  { term: "Vertical angles", def: "the two angles opposite each other when two lines intersect. Vertical angles are congruent (proved in this lesson)." },
  { term: "Alternate interior angles", def: "when two lines are cut by a transversal, the pairs of angles inside the two lines on opposite sides of the transversal." },
  { term: "Perpendicular bisector", def: "a line that passes through the midpoint of a segment and is perpendicular to the segment." },
];

export const USGEOU02L1_TEACHING: USGEOU02LessonData["teaching"] = {
  workedExample:
    "The reasons allowed in this lesson are: the definition of a linear pair (two adjacent angles whose non-shared sides form a straight line); the Linear Pair Postulate (angles that form a linear pair are supplementary); the definition of supplementary angles (two angles whose measures sum to 180 degrees); the Subtraction Property of Equality (equals subtracted from equals are equal); the definition of congruent angles (angles with equal measures); the Corresponding Angles Postulate (when parallel lines are cut by a transversal, corresponding angles are congruent); the Transitive Property of Equality; the definition of a midpoint; the definition of perpendicular lines (lines that meet to form a right angle); the fact that all right angles are congruent; the Reflexive Property (a segment is congruent to itself); the SAS Congruence Theorem; and CPCTC (corresponding parts of congruent triangles are congruent). FULL PROOF - Vertical Angles Theorem: two lines intersect, forming angles 1 and 2 that are opposite each other (vertical angles), with angle 3 adjacent to both. Statement 1: angle 1 and angle 3 form a linear pair, and angle 2 and angle 3 form a linear pair. Reason: definition of a linear pair. Statement 2: angle 1 and angle 3 are supplementary, and angle 2 and angle 3 are supplementary. Reason: Linear Pair Postulate. Statement 3: measure of angle 1 + measure of angle 3 = 180 degrees and measure of angle 2 + measure of angle 3 = 180 degrees. Reason: definition of supplementary angles. Statement 4: measure of angle 1 = measure of angle 2. Reason: Subtraction Property of Equality (subtract the measure of angle 3 from both sums). Statement 5: angle 1 is congruent to angle 2. Reason: definition of congruent angles. OUTLINE - alternate interior angles: when two parallel lines are cut by a transversal, take an alternate interior angle pair; one of them forms a corresponding pair with an angle vertical to the other, so the Corresponding Angles Postulate plus the Vertical Angles Theorem plus the Transitive Property give the result. OUTLINE - perpendicular bisector: let line l be the perpendicular bisector of segment AB, meeting AB at its midpoint M, and let P be any point on l. Triangles PMA and PMB have AM congruent to MB (definition of midpoint), right angles at M (definition of perpendicular lines), all right angles congruent, and PM shared (Reflexive Property), so the triangles are congruent by SAS, and PA is congruent to PB by CPCTC - so P is equidistant from A and B.",
  selfExplanation: {
    prompt: "In the vertical angles proof, Statement 4 follows from Statement 3 because...",
    choices: [
      "Vertical angles are always equal",
      "Subtracting the same measure from both 180 degree sums leaves equal measures",
      "Angle 3 can be removed from the diagram once it has been used in two different statements of the proof",
    ],
    answer: "Subtracting the same measure from both 180 degree sums leaves equal measures",
  },
  paired:
    "Two parallel lines are cut by a transversal. Angle A is an alternate interior angle and measures 64 degrees. Angle B is the alternate interior angle on the other side of the transversal. What is the measure of angle B, and which theorem from this lesson justifies it? -> Angle B measures 64 degrees. Alternate interior angles formed by parallel lines are congruent (proved in this lesson from the Corresponding Angles Postulate and the Vertical Angles Theorem).",
  faded:
    "\"In the perpendicular bisector proof, the statement 'AM is congruent to MB' is justified by the ___ of a midpoint.\" -> definition",
};

export const USGEOU02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two lines intersect. One of the angles formed measures 70 degrees. What is the measure of its vertical angle?",
    answer: "70 degrees", accept: ["70", "70 deg"],
    hints: [
      "Use the Vertical Angles Theorem proved in this lesson.",
      "Vertical angles are congruent, so their measures are equal.",
      "The vertical angle has the same measure as the given angle.",
    ],
    wrongFeedback:
      "Vertical angles are congruent - that is the theorem proved in this lesson - so the vertical angle also measures 70 degrees. The answer 110 degrees would be the supplementary adjacent angle, not the vertical angle.",
  },
  {
    n: 2, type: "mc",
    question: "Angles 1 and 2 form a linear pair. In a proof, the statement 'angle 1 and angle 2 are supplementary' is justified by which reason?",
    choices: ["The Vertical Angles Theorem", "The Linear Pair Postulate", "The Corresponding Angles Postulate", "CPCTC"], answer: "The Linear Pair Postulate",
    hints: [
      "The statement is about a linear pair being supplementary.",
      "Look for the reason whose name mentions a linear pair.",
      "It is a postulate named in this lesson, not a theorem about triangles.",
    ],
    wrongFeedback:
      "The Linear Pair Postulate states exactly that angles forming a linear pair are supplementary. The Vertical Angles Theorem is about opposite angles, the Corresponding Angles Postulate needs parallel lines and a transversal, and CPCTC is used only after two triangles are proved congruent.",
  },
  {
    n: 3, type: "short",
    question: "Two parallel lines are cut by a transversal. One alternate interior angle measures 115 degrees. What is the measure of the other alternate interior angle?",
    answer: "115 degrees", accept: ["115", "115 deg"],
    hints: [
      "Use the theorem proved in this lesson about alternate interior angles.",
      "Alternate interior angles formed by parallel lines are congruent.",
      "Congruent angles have equal measures.",
    ],
    wrongFeedback:
      "Alternate interior angles formed by parallel lines are congruent, so the other angle also measures 115 degrees. The answer 65 degrees would be a supplementary angle on the same side, not the alternate interior angle.",
  },
  {
    n: 4, type: "short",
    question: "Point P lies on the perpendicular bisector of segment AB. The distance from P to A is 7 cm. What is the distance from P to B?",
    answer: "7 cm", accept: ["7", "7 centimeters"],
    hints: [
      "Use the perpendicular bisector theorem proved in this lesson.",
      "Every point on the perpendicular bisector is equidistant from the endpoints.",
      "Equidistant means the two distances are equal.",
    ],
    wrongFeedback:
      "The proof in this lesson shows PA = PB for any point P on the perpendicular bisector, so the distance to B is also 7 cm. The position of P along the bisector does not change this - only being on the bisector matters.",
  },
  {
    n: 5, type: "mc",
    question: "In the perpendicular bisector proof, triangles PMA and PMB share the side PM. The statement 'PM is congruent to PM' is justified by which reason?",
    choices: ["The definition of a midpoint", "The Reflexive Property", "The Subtraction Property of Equality", "The Linear Pair Postulate"], answer: "The Reflexive Property",
    hints: [
      "The statement says a segment is congruent to itself.",
      "One of the named reasons in this lesson is exactly about a quantity equaling itself.",
      "It is not about midpoints, subtraction, or linear pairs.",
    ],
    wrongFeedback:
      "A segment congruent to itself is justified by the Reflexive Property. The definition of a midpoint justifies AM congruent to MB instead, and the other two reasons do not apply to a shared side.",
  },
  {
    n: 6, type: "short",
    question: "Angles X and Y form a linear pair. Angle X measures 38 degrees. What is the measure of angle Y?",
    answer: "142 degrees", accept: ["142", "142 deg"],
    hints: [
      "By the Linear Pair Postulate, the two angles are supplementary.",
      "Supplementary angles have measures summing to 180 degrees.",
      "Compute: 180 - 38.",
    ],
    wrongFeedback:
      "Angles in a linear pair are supplementary, so angle Y measures 180 - 38 = 142 degrees. Answering 38 degrees would be the rule for vertical angles, but X and Y are adjacent, not opposite.",
  },
  {
    n: 7, type: "mc",
    question: "In the perpendicular bisector proof, triangles PMA and PMB are proved congruent by SAS. The final statement 'PA is congruent to PB' is justified by which reason?",
    choices: ["CPCTC", "The Corresponding Angles Postulate", "The definition of supplementary angles", "The Transitive Property of Equality"], answer: "CPCTC",
    hints: [
      "PA and PB are sides of the two triangles that were just proved congruent.",
      "Look for the reason that moves from congruent triangles to their matching parts.",
      "Its full name is: corresponding parts of congruent triangles are congruent.",
    ],
    wrongFeedback:
      "Once the triangles are congruent, their corresponding parts are congruent - that is CPCTC, and PA and PB are corresponding sides. The Corresponding Angles Postulate is about parallel lines and a transversal, which this proof does not use.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"An angle measures 55 degrees, so its vertical angle measures 125 degrees, because vertical angles are supplementary.\" Find Priya's mistake: what is the correct measure of the vertical angle?",
    answer: "55 degrees", accept: ["55", "55 deg", "Priya used the supplementary rule for adjacent angles. Vertical angles are congruent, so the vertical angle measures 55 degrees."],
    hints: [
      "Priya has mixed up two different angle pairs from this lesson.",
      "Supplementary (summing to 180 degrees) describes a linear pair - adjacent angles.",
      "Vertical angles are opposite angles. Which theorem describes them?",
    ],
    wrongFeedback:
      "Vertical angles are congruent, not supplementary, so the vertical angle measures 55 degrees. The 125 degree figure is 180 - 55, the measure of an adjacent angle in a linear pair - Priya applied the Linear Pair Postulate to the wrong pair of angles.",
  },
  {
    n: 9, type: "mc",
    question: "Which description matches vertical angles?",
    choices: ["Two adjacent angles whose measures sum to 180 degrees", "The two angles opposite each other when two lines intersect", "Two angles inside parallel lines on opposite sides of a transversal", "Two angles that share a side and a vertex on a straight line"], answer: "The two angles opposite each other when two lines intersect",
    hints: [
      "Use the definition of vertical angles from this lesson's vocabulary.",
      "Three choices describe other pairs: linear pairs and alternate interior angles.",
      "Pick the choice about opposite angles at an intersection.",
    ],
    wrongFeedback:
      "Vertical angles are the angles opposite each other when two lines intersect. The choices summing to 180 degrees or sharing a side describe linear pairs, and the parallel-lines choice describes alternate interior angles.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two parallel lines are cut by a transversal. Angle 1 measures 82 degrees. (a) What is the measure of the alternate interior angle to angle 1? (b) What is the measure of the angle that forms a linear pair with angle 1?",
    answer: "(a) 82 degrees (b) 98 degrees", accept: ["82; 98", "82 degrees and 98 degrees"],
    hints: [
      "For (a): alternate interior angles formed by parallel lines are congruent. For (b): a linear pair is supplementary.",
      "(a) Congruent means the same measure as angle 1. (b) Compute 180 - 82.",
      "Write both measures: (a) the alternate interior angle; (b) the linear-pair angle.",
    ],
    wrongFeedback:
      "Part (a): alternate interior angles formed by parallel lines are congruent, so the angle measures 82 degrees. Part (b): angles in a linear pair are supplementary, so the angle measures 180 - 82 = 98 degrees. The two parts use the two different theorems of this lesson - congruent for alternate interior, supplementary for a linear pair.",
  },
];

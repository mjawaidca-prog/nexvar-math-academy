// Lesson USGEOU02 L2 - CCSS HSG-CO.C.10 (proving theorems about triangles)
import type { PracticeItem } from "../u04";
import type { USGEOU02LessonData } from "./index";

export const USGEOU02L2_GOAL =
  "I can prove that the measures of the interior angles of a triangle sum to 180 degrees and that the base angles of an isosceles triangle are congruent, and I can state and use the midsegment theorem and the fact that the three medians of a triangle meet at one point.";

export const USGEOU02L2_VOCAB = [
  { term: "Isosceles triangle", def: "a triangle with at least two congruent sides. The angles opposite the congruent sides are called base angles, and the angle between the congruent sides is the vertex angle." },
  { term: "Midsegment", def: "a segment that joins the midpoints of two sides of a triangle." },
  { term: "Median", def: "a segment from a vertex of a triangle to the midpoint of the opposite side." },
  { term: "Centroid", def: "the point where the three medians of a triangle meet. The medians of every triangle are concurrent at this one point." },
];

export const USGEOU02L2_TEACHING: USGEOU02LessonData["teaching"] = {
  workedExample:
    "The reasons allowed in this lesson are: the Alternate Interior Angles Theorem (proved in the previous lesson); the definition of a straight angle (angles on one side of a straight line have measures summing to 180 degrees); the Substitution Property of Equality; the definition of an angle bisector (a ray that divides an angle into two congruent angles); the Reflexive Property; the SAS Congruence Theorem; CPCTC; and the Midsegment Theorem stated below. FULL PROOF - triangle angle sum: given triangle ABC, draw the line through A parallel to side BC. Statement 1: the angle at A of the triangle and the two angles formed at A on the parallel line, on either side of it, lie on a straight line, so their measures sum to 180 degrees. Reason: definition of a straight angle. Statement 2: each of those two outer angles is congruent to an interior angle of the triangle (the angles at B and at C). Reason: Alternate Interior Angles Theorem, applied to the parallel line and side BC with transversals AB and AC. Statement 3: replacing the outer angles by the equal interior angles, the three interior angle measures of the triangle sum to 180 degrees. Reason: Substitution Property of Equality. FULL PROOF - base angles of an isosceles triangle: given triangle ABC with AB congruent to AC, draw the bisector of angle A, meeting BC at D. Statement 1: angle BAD is congruent to angle CAD. Reason: definition of an angle bisector. Statement 2: AD is congruent to AD. Reason: Reflexive Property. Statement 3: triangle ABD is congruent to triangle ACD. Reason: SAS Congruence Theorem (AB congruent to AC is given, the bisected angles, and the shared side). Statement 4: angle B is congruent to angle C. Reason: CPCTC - and angles B and C are exactly the base angles. STATED THEOREM - Midsegment Theorem: the segment joining the midpoints of two sides of a triangle is parallel to the third side and half as long as the third side. STATED FACT: the three medians of a triangle meet at one point, the centroid. Worked verification of the Midsegment Theorem: in triangle PQR, S is the midpoint of PQ and T is the midpoint of PR, and side QR measures 18 cm. The theorem predicts ST is parallel to QR and ST = 18 / 2 = 9 cm. Measuring the drawn figure gives ST parallel to QR and 9 cm long, as the theorem states.",
  selfExplanation: {
    prompt: "In the angle sum proof, drawing the line through A parallel to BC is the key step because...",
    choices: [
      "Parallel lines make every angle in the whole diagram equal to every other angle",
      "It copies angles B and C up to A, on a straight line",
      "It cuts the triangle into two smaller triangles whose angles are each half of the angles of the original triangle",
    ],
    answer: "It copies angles B and C up to A, on a straight line",
  },
  paired:
    "In triangle DEF, the measures of angle D and angle E are 47 degrees and 88 degrees. What is the measure of angle F? -> The three interior angles sum to 180 degrees, so angle F measures 180 - 47 - 88 = 45 degrees.",
  faded:
    "\"An isosceles triangle has a vertex angle of 76 degrees. Each base angle measures (180 - 76) / 2 = ___ degrees.\" -> 52",
};

export const USGEOU02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two angles of a triangle measure 50 degrees and 60 degrees. What is the measure of the third angle?",
    answer: "70 degrees", accept: ["70", "70 deg"],
    hints: [
      "Use the triangle angle sum theorem proved in this lesson.",
      "The three measures add to 180 degrees.",
      "Compute: 180 - 50 - 60.",
    ],
    wrongFeedback:
      "The interior angles of a triangle sum to 180 degrees, so the third angle measures 180 - 50 - 60 = 70 degrees.",
  },
  {
    n: 2, type: "mc",
    question: "In the angle sum proof, the two outer angles at A are replaced by the interior angles at B and C. That step is justified by which reason?",
    choices: ["The definition of an angle bisector", "The Alternate Interior Angles Theorem", "The Midsegment Theorem", "CPCTC"], answer: "The Alternate Interior Angles Theorem",
    hints: [
      "The outer angles sit on the line through A that is parallel to BC.",
      "The transversals AB and AC create alternate interior angle pairs.",
      "It is the theorem carried over from the previous lesson about parallel lines.",
    ],
    wrongFeedback:
      "The line through A is parallel to BC, so each outer angle and its matching interior angle form an alternate interior pair, congruent by the Alternate Interior Angles Theorem. No bisector, midsegment, or triangle congruence is involved in that step.",
  },
  {
    n: 3, type: "short",
    question: "An isosceles triangle has a vertex angle of 40 degrees. What is the measure of each base angle?",
    answer: "70 degrees", accept: ["70", "70 deg"],
    hints: [
      "The base angles are congruent (proved in this lesson), so they share what is left equally.",
      "The three angles sum to 180 degrees, leaving 180 - 40 for the two base angles together.",
      "Compute: (180 - 40) / 2.",
    ],
    wrongFeedback:
      "The base angles are congruent, and the angle sum is 180 degrees, so each base angle measures (180 - 40) / 2 = 70 degrees. Answering 140 degrees gives the two base angles combined, not each one.",
  },
  {
    n: 4, type: "short",
    question: "In a triangle, a midsegment is drawn joining the midpoints of two sides. The third side measures 14 cm. How long is the midsegment?",
    answer: "7 cm", accept: ["7", "7 centimeters"],
    hints: [
      "Use the Midsegment Theorem stated in this lesson.",
      "The midsegment is half as long as the third side.",
      "Compute: 14 / 2.",
    ],
    wrongFeedback:
      "By the Midsegment Theorem, the midsegment is half the length of the third side: 14 / 2 = 7 cm. It is not equal to the third side - half is the whole point of the theorem.",
  },
  {
    n: 5, type: "mc",
    question: "Which statement is the Midsegment Theorem?",
    choices: ["A midsegment is equal in length to the third side and perpendicular to it", "A midsegment joins two midpoints, is parallel to the third side, and is half as long as the third side", "A midsegment divides a triangle into two congruent triangles", "A midsegment is the longest segment inside a triangle"], answer: "A midsegment joins two midpoints, is parallel to the third side, and is half as long as the third side",
    hints: [
      "The theorem makes two claims about the midsegment: one about direction, one about length.",
      "Direction: parallel. Length: half.",
      "Pick the choice that states both claims.",
    ],
    wrongFeedback:
      "The Midsegment Theorem says the segment joining two midpoints is parallel to the third side and half its length. Equal length, perpendicular, and splitting the triangle into congruent triangles are all false claims about a midsegment in general.",
  },
  {
    n: 6, type: "mc",
    question: "What is the point where the three medians of a triangle meet called?",
    choices: ["The midpoint", "The centroid", "The vertex angle", "The midsegment"], answer: "The centroid",
    hints: [
      "Use the vocabulary of this lesson.",
      "A median runs from a vertex to a midpoint; all three medians meet at one named point.",
      "It is the term defined as the meeting point of the medians.",
    ],
    wrongFeedback:
      "The three medians meet at the centroid - that is the stated fact and vocabulary of this lesson. A midpoint is the middle of one side, and a midsegment joins two midpoints rather than naming a meeting point.",
  },
  {
    n: 7, type: "short",
    question: "In an isosceles triangle, one base angle measures 65 degrees. What is the measure of the other base angle?",
    answer: "65 degrees", accept: ["65", "65 deg"],
    hints: [
      "Use the base angles theorem proved in this lesson.",
      "The base angles of an isosceles triangle are congruent.",
      "Congruent angles have equal measures.",
    ],
    wrongFeedback:
      "The base angles of an isosceles triangle are congruent, so the other base angle also measures 65 degrees. It is not supplementary to the first base angle - the two base angles are equal, not a linear pair.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"The midsegment of a triangle whose third side is 18 cm must be 18 cm long, because the midsegment connects the same two sides that the third side connects.\" Find Leo's mistake: what is the correct length of the midsegment?",
    answer: "9 cm", accept: ["9", "9 centimeters", "Leo forgot the half. The Midsegment Theorem says the midsegment is half the third side: 18 / 2 = 9 cm."],
    hints: [
      "Leo has the joining right but the length claim wrong.",
      "Check the Midsegment Theorem's length claim: equal, double, or half?",
      "Compute half of 18.",
    ],
    wrongFeedback:
      "The Midsegment Theorem says the midsegment is half as long as the third side, so it measures 18 / 2 = 9 cm, not 18 cm. Joining the midpoints of two sides makes the segment parallel to the third side - but only half its length.",
  },
  {
    n: 9, type: "short",
    question: "A right triangle has one angle measuring 90 degrees and a second angle measuring 35 degrees. What is the measure of the third angle?",
    answer: "55 degrees", accept: ["55", "55 deg"],
    hints: [
      "Use the triangle angle sum theorem.",
      "The three measures add to 180 degrees.",
      "Compute: 180 - 90 - 35.",
    ],
    wrongFeedback:
      "The angles sum to 180 degrees, so the third angle measures 180 - 90 - 35 = 55 degrees.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Two angles of a triangle measure 45 degrees and 85 degrees. What is the measure of the third angle? (b) A midsegment is drawn in a triangle whose third side measures 12 cm. How long is the midsegment?",
    answer: "(a) 50 degrees (b) 6 cm", accept: ["50; 6", "50 degrees and 6 cm"],
    hints: [
      "For (a): the angles sum to 180 degrees. For (b): the midsegment is half the third side.",
      "(a) 180 - 45 - 85. (b) 12 / 2.",
      "Write both answers: (a) the third angle in degrees; (b) the midsegment length in cm.",
    ],
    wrongFeedback:
      "Part (a): 180 - 45 - 85 = 50 degrees, by the triangle angle sum theorem. Part (b): by the Midsegment Theorem the midsegment is half of 12 cm, which is 6 cm.",
  },
];

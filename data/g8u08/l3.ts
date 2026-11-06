// Lesson G8U08 L3 - transcribed from curriculum/content/G8U08-pythagoras-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U08L3_GOAL =
  "I can find unknown angles in triangles, including isosceles and equilateral triangles.";

export const G8U08L3_VOCAB = [
  { term: "Interior angle", def: "an angle inside a triangle at one of its vertices. A triangle has exactly three interior angles." },
  { term: "Isosceles triangle", def: "a triangle with two equal sides. The angles opposite the equal sides are also equal." },
  { term: "Base angles", def: "in an isosceles triangle, the two angles opposite the two equal sides. The base angles are always equal to each other. (\"Base angles\" names a relationship, not a position - they need not sit at the bottom of the page.)" },
  { term: "Equilateral triangle", def: "a triangle with all three sides equal. All three of its interior angles are 60 degrees." },
];

export const G8U08L3_TEACHING = {
  workedExample:
    "Two interior angles of a triangle measure 47 degrees and 63 degrees. Find the third, and justify it. Step 1: Name the theorem: the interior angles of a triangle sum to 180 degrees. Step 2: 47 + 63 = 110. Step 3: 180 - 110 = 70 degrees. The third angle is 70 degrees - justified BY the theorem, not by how the drawing looks. Second example (isosceles): An isosceles triangle has a vertex angle of 40 degrees. Find each base angle. Step 1: The base angles are equal - they sit opposite the equal sides. Step 2: Together they share what the vertex angle leaves: 180 - 40 = 140 degrees. Step 3: Split it equally: 140 / 2 = 70. Each base angle is 70 degrees.",
  selfExplanation: {
    prompt: "A triangle has angles 90 degrees and 41 degrees. The third angle is 49 degrees because...",
    choices: [
      "The two acute angles of a right triangle are always 41 degrees and 49 degrees",
      "90 + 41 = 131, and the three interior angles must total 180 degrees, leaving 180 - 131 = 49 degrees",
    ],
    answer: "90 + 41 = 131, and the three interior angles must total 180 degrees, leaving 180 - 131 = 49 degrees",
  },
  paired: "Angles 88 degrees and 35 degrees -> third = 180 - 123 = 57 degrees",
  faded:
    "\"A right triangle has one acute angle of 41 degrees. The other acute angle: 180 - 90 - ___ = ___\" -> 41; 49 degrees",
  visuals: {
    workedExample: {
      kind: "triangle",
      angles: [47, 70, 63],
      sideLabels: [null, null, null],
      angleLabels: ["47°", "70°", "63°"],
      caption: "47 + 63 = 110, and the interior angles of a triangle sum to 180° — the third angle is 70°.",
    } satisfies VisualSpec,
    paired: {
      kind: "triangle",
      angles: [88, 57, 35],
      sideLabels: [null, null, null],
      angleLabels: ["88°", "57°", "35°"],
      caption: "180 − (88 + 35) = 57°.",
    } satisfies VisualSpec,
  },
};

export const G8U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two interior angles of a triangle measure 55 degrees and 68 degrees. Find the third angle.",
    answer: "57", accept: ["57°", "57 degrees"],
    hints: [
      "What do the three interior angles of any triangle add to?",
      "Add the two known angles first: 55 + 68. The third angle is what the total leaves over.",
      "180 - 123 = 57. The third angle is 57 degrees.",
    ],
    wrongFeedback:
      "The three interior angles sum to 180 degrees: 55 + 68 = 123, and 180 - 123 = 57. Adding all three \"givens\" is impossible here - only two are given; the third is what the sum leaves over.",
  },
  {
    n: 2, type: "short",
    question: "A right triangle has one acute angle of 38 degrees. Find the other acute angle.",
    answer: "52", accept: ["52°", "52 degrees"],
    hints: [
      "One of the three angles is already known even though it is not stated as a number - which one, and what is its measure?",
      "Right angle 90 degrees plus 38 degrees uses up part of the 180 degrees; the rest belongs to the unknown.",
      "180 - 90 - 38 = 52. The other acute angle is 52 degrees.",
    ],
    wrongFeedback:
      "The right angle is 90 degrees, so the two acute angles share the remaining 90 degrees: 180 - 90 - 38 = 52.",
  },
  {
    n: 3, type: "mc",
    question: "In an isosceles triangle, which two angles must be equal?",
    choices: ["All three angles", "The two angles opposite the equal sides", "The vertex angle and either base angle", "Whichever two are at the bottom of the drawing"], answer: "The two angles opposite the equal sides",
    hints: [
      "The theorem connects angles to the equal SIDES, not to positions. Trace each angle: which side does it face?",
      "The two equal sides face two particular angles across the triangle; those two are the congruent pair.",
      "Choose the option that says \"opposite the equal sides.\"",
    ],
    wrongFeedback:
      "The theorem ties angles to SIDES: the angles opposite the two equal sides are congruent. Position on the page proves nothing - rotate the triangle and the \"bottom\" changes, but the equal sides do not.",
  },
  {
    n: 4, type: "short",
    question: "An isosceles triangle has a base angle of 72 degrees. Find the vertex angle.",
    answer: "36", accept: ["36°", "36 degrees"],
    visual: {
      kind: "triangle",
      angles: [72, 36, 72],
      sideLabels: [null, null, null],
      angleLabels: ["72°", "?", "72°"],
      equalSides: [0, 1],
      caption: "The two base angles are equal — the ticks mark the equal sides opposite them. Two 72° angles leave how much for the vertex?",
    },
    hints: [
      "A base angle never comes alone in an isosceles triangle - what is the other base angle?",
      "Write the sum: 72 + 72 + vertex = 180.",
      "180 - 144 = 36. The vertex angle is 36 degrees.",
    ],
    wrongFeedback:
      "Base angles come in pairs: the other base angle is also 72 degrees. Then the sum: 180 - 72 - 72 = 36.",
  },
  {
    n: 5, type: "short",
    question: "An isosceles triangle has a vertex angle of 84 degrees. Find each base angle.",
    answer: "48", accept: ["48°", "48 degrees", "48 each"],
    visual: {
      kind: "triangle",
      angles: [48, 84, 48],
      sideLabels: [null, null, null],
      angleLabels: ["?", "84°", "?"],
      equalSides: [0, 1],
      caption: "180 − 84 = 96° is left, and the two base angles split it equally.",
    },
    hints: [
      "What is left of the 180 degrees after the vertex angle takes 84 degrees?",
      "The leftover is shared EQUALLY by the two base angles - which operation shares it?",
      "(180 - 84) / 2 = 48. Each base angle is 48 degrees.",
    ],
    wrongFeedback:
      "The base angles are equal, so they split what the vertex leaves: (180 - 84) / 2 = 96 / 2 = 48.",
  },
  {
    n: 6, type: "mc",
    question: "Each interior angle of an equilateral triangle measures how many degrees?",
    choices: ["90 degrees", "45 degrees", "60 degrees", "180 degrees"], answer: "60 degrees",
    hints: [
      "In an equilateral triangle all three angles are equal, and together they make the usual total.",
      "Divide the total into three equal parts.",
      "180 / 3 = ? Compute it.",
    ],
    wrongFeedback:
      "All three angles are equal and they sum to 180 degrees: 180 / 3 = 60. The choice 180 degrees is the SUM of the three angles, not one angle.",
  },
  {
    n: 7, type: "short",
    question: "A triangular garden bed has interior angles of 35 degrees and 115 degrees at two corners. What is the angle at the third corner?",
    answer: "30", accept: ["30°", "30 degrees"],
    hints: [
      "Same theorem as the pure-number items: what is the total, and how much is used?",
      "35 + 115 = 150 is used; the third corner gets the remainder.",
      "180 - 150 = 30. The third corner is 30 degrees.",
    ],
    wrongFeedback:
      "Interior angles sum to 180 degrees: 180 - 35 - 115 = 30. The obtuse 115 degree angle is fine - a triangle can have one obtuse angle; it just leaves little for the others.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leah claims: \"My triangle has interior angles of 50 degrees, 60 degrees and 80 degrees.\" Find the error in Leah's claim, using a theorem from this lesson.",
    answer: "The angles sum to 190 degrees, not 180 degrees - no such triangle exists", accept: ["The angles sum to 190 degrees, not 180 degrees (50 + 60 + 80 = 190). Interior angles of a triangle must sum to exactly 180 degrees, so no such triangle exists - at least one of Leah's measures is wrong.", "190 degrees, not 180 - no such triangle", "The angles add to 190 degrees, so the triangle cannot exist"],
    hints: [
      "Test the claim against the theorem: add Leah's three angles.",
      "The sum is not 180 - compare: 50 + 60 + 80.",
      "State the sum and the required total side by side; the conclusion (no such triangle) is what the gate is checking.",
    ],
    wrongFeedback:
      "Add before you judge: 50 + 60 + 80 = 190. The angle-sum theorem is not approximate - a set of three angles totalling anything but 180 degrees cannot be the interior angles of a triangle.",
  },
  {
    n: 9, type: "short",
    question: "An isosceles triangle has two sides of 7 cm. The angles opposite those sides are marked as equal angles, and one of them measures 55 degrees. Find the third angle of the triangle.",
    answer: "70", accept: ["70°", "70 degrees"],
    hints: [
      "\"Marked as equal angles, one is 55 degrees\" - what is the other marked angle, and which theorem tells you?",
      "Now the sum: 55 + 55 + third = 180.",
      "Third = 180 - 110 = ? Compute it.",
    ],
    wrongFeedback:
      "Angles opposite EQUAL sides are equal: the marked pair are both 55 degrees. The third angle is 180 - 55 - 55 = 70.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An isosceles triangle has a vertex angle of 26 degrees. Find each base angle, and name the two theorems your solution uses.",
    answer: "77 degrees each - base angles equal (angles opposite equal sides), then angle sum 180 degrees", accept: ["77 degrees each - base angles are equal (angles opposite equal sides) and the angles sum to 180 degrees (180 - 26) / 2 = 77", "77 each, base angles equal and angles sum to 180"],
    hints: [
      "Two theorems are needed. First: what does the isosceles property say about the two unknown angles?",
      "Second: the total. Leftover after the vertex: 180 - 26 = 154, shared equally by the pair.",
      "154 / 2 = ? Compute it - and write both theorem names with the answer.",
    ],
    wrongFeedback:
      "Both facts are required: without the base-angle property you cannot split the remainder equally, and without the angle sum there is no remainder to split. (180 - 26) / 2 = 154 / 2 = 77.",
  },
];

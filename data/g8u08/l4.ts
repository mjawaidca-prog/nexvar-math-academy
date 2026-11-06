// Lesson G8U08 L4 - transcribed from curriculum/content/G8U08-pythagoras-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U08L4_GOAL =
  "I can test whether three lengths can form a triangle, and choose the right theorem to analyse a triangle problem.";

export const G8U08L4_VOCAB = [
  { term: "Triangle inequality theorem", def: "the sum of any two side lengths of a triangle is greater than the third side length: a + b > c, a + c > b, b + c > a. In practice only one check can fail: the two SHORTEST sides against the longest. Picture: two short sticks laid end to end along a longer stick - if they cannot reach past its end, no triangle closes." },
];

export const G8U08L4_TEACHING = {
  workedExample:
    "Can sides 4 cm, 5 cm and 8 cm form a triangle? Step 1: Only one check can fail - the two shortest against the longest: 4 + 5 = 9. Step 2: Compare with the longest: 9 > 8. The other two checks (4 + 8 > 5, 5 + 8 > 4) are automatic when this one passes. Step 3: Yes - the three lengths form a triangle. Say it plainly: the theorem demands GREATER THAN. Equal is not enough.",
  selfExplanation: {
    prompt: "Sides 5, 5, 10 cannot form a triangle because...",
    choices: [
      "5 + 5 = 10 only just fails - with sides this close, a triangle would form but be very flat",
      "5 + 5 = 10, and the theorem requires the sum to be GREATER than the third side - the two short sides would lie exactly along the long one, flat",
    ],
    answer: "5 + 5 = 10, and the theorem requires the sum to be GREATER than the third side - the two short sides would lie exactly along the long one, flat",
  },
  paired: "Sides 2 cm, 3 cm, 6 cm: 2 + 3 = 5 < 6 -> cannot form a triangle",
  faded:
    "\"Sides 5 cm, 5 cm, 10 cm: two shortest sum to ___; the theorem requires ___ than 10; so the sides ___ form a triangle.\" -> 10; greater; cannot",
  visuals: {
    workedExample: {
      kind: "triangle",
      sides: [5, 8, 4],
      sideLabels: ["5 cm", "8 cm", "4 cm"],
      caption: "The two shortest, 4 + 5 = 9, beat the longest, 8 — so the three lengths do close into a triangle. Equal would not be enough.",
    } satisfies VisualSpec,
  },
};

export const G8U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Can sticks of 2 cm, 4 cm and 9 cm be joined to form a triangle? Answer yes or no, with the deciding comparison.",
    answer: "No: 2 + 4 = 6 < 9",
    hints: [
      "Which two sticks must be added - the two longest, or the two shortest?",
      "Line the two shortest end to end along the 9 cm stick: do they reach past its end?",
      "2 + 4 = 6, compared with 9. Fill in <, = or > and read off the verdict.",
    ],
    wrongFeedback:
      "Only the two shortest against the longest can fail: 2 + 4 = 6, which does not reach past 9. The sticks fall short of closing.",
  },
  {
    n: 2, type: "short",
    question: "Can sides of 6 cm, 8 cm and 13 cm form a triangle? Answer yes or no, with the deciding comparison.",
    answer: "Yes: 6 + 8 = 14 > 13",
    hints: [
      "Same deciding check: two shortest vs longest.",
      "6 + 8 laid along 13: they overshoot the end - by how much?",
      "14 > 13: the overshoot means the sides close. State the verdict with the comparison.",
    ],
    wrongFeedback:
      "Check the two shortest against the longest: 14 > 13, so the sides close into a triangle. (The other two comparisons are automatic once this one passes.)",
  },
  {
    n: 3, type: "mc",
    question: "Which set of lengths CANNOT form a triangle?",
    choices: ["4 cm, 5 cm, 8 cm", "5 cm, 5 cm, 10 cm", "6 cm, 8 cm, 10 cm", "3 cm, 4 cm, 5 cm"], answer: "5 cm, 5 cm, 10 cm",
    hints: [
      "Run the shortest-pair check on each set in turn.",
      "First set: 9 > 8, passes. Second set: 10 compared with 10. Third: 14 > 10. Fourth: 7 > 5. One of these is not a strict pass.",
      "The set whose sum EQUALS the longest side is the failure - the theorem's word is \"greater.\"",
    ],
    wrongFeedback:
      "In the 5 cm, 5 cm, 10 cm set, 5 + 5 = 10 - equal to the longest side, not greater. The two short sides would lie flat along the long one. Every other set passes: 4 + 5 = 9 > 8; 6 + 8 = 14 > 10; 3 + 4 = 7 > 5.",
  },
  {
    n: 4, type: "short",
    question: "A right triangle has legs 5 cm and 10 cm. Find the hypotenuse to the nearest tenth.",
    answer: "approx 11.2 cm", accept: ["11.2 cm", "≈ 11.2 cm"],
    hints: [
      "Hypotenuse or leg missing?",
      "c^2 = 5^2 + 10^2 = 25 + 100.",
      "c^2 = 125. Compare 11.1^2 = 123.21 and 11.2^2 = 125.44: which square is closer to 125?",
    ],
    wrongFeedback:
      "c^2 = 25 + 100 = 125; 11.2^2 = 125.44 is the closest tenth-square (11.1^2 = 123.21), so c is approx 11.2 cm.",
  },
  {
    n: 5, type: "short",
    question: "An isosceles triangle has a vertex angle of 110 degrees. Find each base angle.",
    answer: "35", accept: ["35°", "35 degrees", "35 each"],
    hints: [
      "What is left of 180 degrees after the vertex takes 110 degrees?",
      "The leftovers go to two EQUAL angles.",
      "(180 - 110) / 2 = 70 / 2 = ? Compute it.",
    ],
    wrongFeedback:
      "(180 - 110) / 2 = 70 / 2 = 35. The leftover is shared equally because the base angles are congruent.",
  },
  {
    n: 6, type: "short",
    question: "Sam has sticks of 9 cm, 4 cm and 5 cm. Can Sam join them end to end to make a triangle frame? Explain.",
    answer: "No: 4 + 5 = 9, which is not greater than 9", accept: ["No: 4 + 5 = 9, which is not GREATER than 9 - the two short sticks exactly span the long one and lie flat."],
    hints: [
      "Line the 4 and 5 sticks end to end along the 9 stick: what do you notice about the total reach?",
      "4 + 5 = 9. The theorem's requirement is a strict word - which word?",
      "Equal reach means the sticks lie flat along the 9. Verdict: can, or cannot?",
    ],
    wrongFeedback:
      "Equal is the trap: the theorem says greater than. 4 + 5 = 9 only EQUALS the longest stick, so the \"triangle\" collapses to a straight line.",
  },
  {
    n: 7, type: "short",
    question: "A triangle has sides 6 cm, 7 cm and 10 cm. (a) Is it a triangle? (b) Is it right-angled? Justify both answers.",
    answer: "(a) Yes: 6 + 7 = 13 > 10 (b) No: 6^2 + 7^2 = 85, not 100", accept: ["(a) Yes (b) No", "(a) Yes: 13 > 10 (b) No: 85 is not 100"],
    hints: [
      "Two questions, two theorems. Part (a) is about lengths; part (b) is about squares.",
      "(a) 6 + 7 vs 10. (b) 36 + 49 vs 100.",
      "Write both comparisons with their verdicts - 13 > 10 for (a); 85 is not equal to 100 for (b).",
    ],
    wrongFeedback:
      "Two different theorems, two different comparisons: lengths added for existence (13 > 10, passes), squares added for the right angle (85 is not 100, fails). Passing one test says nothing about the other.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar's problem: \"Can sides of 9 cm, 4 cm and 5 cm form a triangle?\" Omar writes: \"4 + 9 = 13 > 5 and 5 + 9 = 14 > 4, so yes, they form a triangle.\" Find Omar's mistake and give the correct verdict.",
    answer: "Omar never tested the two shortest sides against the longest: 4 + 5 = 9 is not greater than 9, so the sides CANNOT form a triangle", accept: ["Omar never tested the pair that can fail: the two SHORTEST sides against the longest. 4 + 5 = 9, which is not greater than 9 - so the sides CANNOT form a triangle. (His two checks both include the longest side and can never fail.)", "No - 4 + 5 = 9 is not greater than 9"],
    hints: [
      "Omar's two checks both passed. Ask: could either of them EVER fail, for any three lengths?",
      "A pair containing the longest side always sums past the leftover side. The check with content in it is missing from his work - which pair is it?",
      "Compute the missing check: 4 + 5 compared with 9. The verdict follows the comparison.",
    ],
    wrongFeedback:
      "Any pair containing the longest side automatically beats the remaining side - those checks prove nothing. The only live check is shortest + shortest vs longest: 4 + 5 = 9, and 9 is not greater than 9.",
  },
  {
    n: 9, type: "short",
    question: "The diagonal of a rectangular picture frame measures 10 cm, and one side of the frame is 8 cm. Find the other side.",
    answer: "6 cm",
    hints: [
      "The frame's diagonal splits the rectangle into right triangles; the diagonal plays which role?",
      "Other side^2 = 10^2 - 8^2.",
      "100 - 64 = 36 is the square of the side. Take its root.",
    ],
    wrongFeedback:
      "The diagonal is the hypotenuse of the right triangle formed by the frame's sides: other side^2 = 100 - 64 = 36, so the side is 6 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A triangular brace has sides 6 m, 8 m and 10 m. (a) Show that the three sides form a triangle. (b) Show that the triangle is right-angled. (c) State the measure of the angle opposite the 10 m side.",
    answer: "(a) Yes: 6 + 8 = 14 > 10 (b) Yes: 6^2 + 8^2 = 100 = 10^2 (c) 90 degrees", accept: ["(a) 6 + 8 = 14 > 10, so by the triangle inequality theorem the sides form a triangle. (b) 6^2 + 8^2 = 36 + 64 = 100 = 10^2, so by the converse of the Pythagorean theorem it is right-angled. (c) 90 degrees - the right angle is opposite the longest side (the hypotenuse).", "(a) forms a triangle (b) right-angled (c) 90 degrees", "14 > 10 and 100 = 100; right-angled, 90 degrees"],
    visual: {
      kind: "triangle",
      sides: [6, 10, 8],
      rightAngleAt: 0,
      sideLabels: ["6 m", "10 m", "8 m"],
      caption: "6 + 8 > 10, so it is a triangle; 6² + 8² = 10², so it is right-angled — the 90° sits opposite the 10 m side.",
    },
    hints: [
      "Work in theorem order: existence first (lengths), then the right angle (squares), then locate the right angle.",
      "(a) 6 + 8 vs 10. (b) 36 + 64 vs 100. (c) The right angle faces the side that was c.",
      "Both comparisons come out in the triangle's favour; for (c), the angle opposite the hypotenuse in any right triangle is the right angle itself - state its measure.",
    ],
    wrongFeedback:
      "Three claims, three justifications: lengths for existence, squares for the right angle, and the right angle sits opposite the side that played c. An answer missing any one of the three parts is incomplete.",
  },
];

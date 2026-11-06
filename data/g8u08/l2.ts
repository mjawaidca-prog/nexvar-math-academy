// Lesson G8U08 L2 - transcribed from curriculum/content/G8U08-pythagoras-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U08L2_GOAL =
  "I can find a missing leg by subtracting squares. I can test whether a triangle is right-angled using the converse.";

export const G8U08L2_VOCAB = [
  { term: "Converse of the Pythagorean theorem", def: "the theorem run backwards: IF a triangle's side lengths satisfy a^2 + b^2 = c^2 (with c the longest side), THEN the triangle is right-angled, with the right angle opposite the longest side. It turns the theorem into a test." },
  { term: "Diagonal", def: "a straight segment joining opposite corners of a rectangle (or other polygon). A rectangle's diagonal is the hypotenuse of the two right triangles it creates." },
];

export const G8U08L2_TEACHING = {
  workedExample:
    "A right triangle has hypotenuse 10 cm and one leg 6 cm. Find the other leg. Step 1: The hypotenuse square is the SUM of the two leg squares: 100 = 36 + b^2. Step 2: A part is found by subtracting: b^2 = 100 - 36 = 64. Step 3: b = sqrt(64) = 8 cm. Sanity check: a leg must be SHORTER than the hypotenuse - 8 < 10. If your \"leg\" comes out longer than the hypotenuse, you added when you should have subtracted. Second example (the converse test): Can a triangle with sides 6 cm, 8 cm and 10 cm be right-angled? Step 1: The longest side plays the role of c: 10^2 = 100. Step 2: Add the other two squares: 6^2 + 8^2 = 36 + 64 = 100. Step 3: The sums match exactly, so by the converse of the Pythagorean theorem the triangle IS right-angled, with the right angle opposite the 10 cm side.",
  selfExplanation: {
    prompt: "To find a leg, you subtract the squares instead of adding them because...",
    choices: [
      "legs are always subtracted in the theorem",
      "the hypotenuse square is the total; a leg square is one part of that total",
    ],
    answer: "the hypotenuse square is the total; a leg square is one part of that total",
  },
  paired: "Hypotenuse 5 m, leg 4 m -> b^2 = 25 - 16 = 9 -> b = 3 m",
  faded:
    "\"Hypotenuse 10 cm, leg 8 cm: b^2 = 100 - ___ = ___; b = ___ cm\" -> 64; 36; 6 cm",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [6, 8],
      sideLabels: ["6 cm", "10 cm", "8 cm"],
      caption: "The leg comes from subtracting squares: b² = 100 − 36 = 64, so b = 8 cm — shorter than the hypotenuse, as a leg must be.",
    } satisfies VisualSpec,
    paired: {
      kind: "triangle",
      legs: [4, 3],
      sideLabels: ["4 m", "5 m", "3 m"],
      caption: "b² = 25 − 16 = 9, so b = 3 m.",
    } satisfies VisualSpec,
  },
};

export const G8U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 13 cm and one leg 5 cm. Find the other leg.",
    answer: "12 cm",
    hints: [
      "Is the missing side a leg or the hypotenuse - and which operation finds a part of a total?",
      "Picture the 169-square with a 25-square (5^2) removed from it.",
      "b^2 = 169 - 25 = 144. What number squares to 144?",
    ],
    wrongFeedback:
      "The hypotenuse square is the total: b^2 = 169 - 25 = 144, so b = 12. If you added (169 + 25), your leg would be longer than the hypotenuse - impossible.",
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 17 m and one leg 8 m. Find the other leg.",
    answer: "15 m",
    hints: [
      "Hypotenuse 17, leg 8: the unknown is the other part of the 289-square.",
      "b^2 = 17^2 - 8^2. Compute both squares first.",
      "289 - 64 = 225 is b^2. Take its square root.",
    ],
    wrongFeedback:
      "b^2 = 289 - 64 = 225, and sqrt(225) = 15. Subtracting is the leg move; adding belongs to finding the hypotenuse.",
  },
  {
    n: 3, type: "short",
    question: "A triangle has sides 7 cm, 10 cm and 12 cm. Is it right-angled?",
    answer: "No: 7^2 + 10^2 = 149, not equal to 144 = 12^2", accept: ["No - 149 ≠ 144", "Not right-angled"],
    hints: [
      "Which side must play the role of c in the test?",
      "Square all three sides: 49, 100, 144. Add the two smaller squares.",
      "Compare the sum 149 with 144: equal, or not? State the conclusion the comparison forces.",
    ],
    wrongFeedback:
      "The longest side is tested as c: compare 7^2 + 10^2 = 49 + 100 = 149 with 12^2 = 144. Close is not equal - the converse needs an exact match.",
  },
  {
    n: 4, type: "mc",
    question: "To test whether a triangle with sides 4 cm, 5 cm and 8 cm is right-angled, the correct comparison is:",
    choices: ["4 + 5 vs 8", "4^2 + 5^2 vs 8^2", "4^2 + 8^2 vs 5^2", "4 x 5 vs 8"], answer: "4^2 + 5^2 vs 8^2",
    hints: [
      "The converse test compares squares, not lengths. Which side is squared alone?",
      "The longest side is 8, so its square stands alone; the other two squares are added.",
      "Only one option adds 4^2 and 5^2 and compares them with 8^2 - pick it.",
    ],
    wrongFeedback:
      "Square the two shorter sides and compare their sum with the square of the LONGEST side. Adding the lengths (4 + 5 vs 8) is the triangle inequality - a different test that checks existence, not the right angle. Squaring 8 alongside a leg treats the longest side as if it were a leg.",
  },
  {
    n: 5, type: "short",
    question: "A 10 m ladder leans against a wall, forming a right triangle with the wall and the ground. The foot of the ladder is 6 m from the wall. How high up the wall does the ladder reach?",
    answer: "8 m",
    visual: {
      kind: "triangle",
      legs: [6, 8],
      sideLabels: ["6 m", "10 m", "?"],
      caption: "The ladder is the hypotenuse, the ground is one leg. The wall leg is what is missing.",
    },
    hints: [
      "Which object is the hypotenuse - the ladder, the wall, or the ground gap?",
      "The ladder (10) is the total square, 100; the ground leg contributes 36. The wall's square is what is left.",
      "height^2 = 100 - 36 = 64. What is sqrt(64)?",
    ],
    wrongFeedback:
      "The ladder itself is the hypotenuse. Height^2 = 10^2 - 6^2 = 100 - 36 = 64, so the height is 8 m. The wall side is a LEG - subtract.",
  },
  {
    n: 6, type: "short",
    question: "A boat sails 6 km east, then turns and sails 8 km north. The two legs of the trip meet at a right angle. How far is the boat from its starting point, in a straight line?",
    answer: "10 km",
    hints: [
      "Draw the trip in words: east leg, north leg, and the straight line home. Which is longest?",
      "c^2 = 6^2 + 8^2.",
      "36 + 64 = 100 is c^2 - finish with the square root.",
    ],
    wrongFeedback:
      "The straight-line distance is the hypotenuse: c^2 = 36 + 64 = 100, so c = 10 km. (6 + 8 = 14 km is the distance SAILED, not the distance from start.)",
  },
  {
    n: 7, type: "short",
    question: "A right triangle has hypotenuse 9 cm and one leg 5 cm. Find the other leg to the nearest tenth.",
    answer: "approx 7.5 cm", accept: ["7.5 cm", "≈ 7.5 cm"],
    hints: [
      "Leg or hypotenuse missing? Set up the subtraction.",
      "b^2 = 81 - 25 = 56; 56 lies between 49 (7^2) and 64 (8^2).",
      "Test the tenths: 7.4^2 = 54.76, 7.5^2 = 56.25. Which square is closer to 56?",
    ],
    wrongFeedback:
      "b^2 = 81 - 25 = 56. sqrt(56) is not whole: 7.5^2 = 56.25 is the closest tenth-square, so b is approx 7.5 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marcus's problem: \"A right triangle has hypotenuse 10 cm and one leg 6 cm. Find the other leg.\" Marcus writes: b^2 = 10^2 + 6^2 = 136, so b is approx 11.7 cm. Find Marcus's mistake and write the correct leg length.",
    answer: "8 cm - Marcus added the squares; finding a leg requires subtracting", accept: ["Marcus added the squares; finding a leg requires subtracting: b^2 = 10^2 - 6^2 = 64, so b = 8 cm. (His 11.7 cm is also longer than the hypotenuse - an instant tell.)", "8 cm"],
    hints: [
      "Before the arithmetic: can a leg (11.7) be longer than the hypotenuse (10)? What does that tell you about the operation Marcus chose?",
      "The 100-square is the total of the two leg squares, 36 and b^2. A part comes from subtracting.",
      "b^2 = 100 - 36 = 64. Take the root for the correct leg.",
    ],
    wrongFeedback:
      "The hypotenuse square is the SUM of the leg squares, so one leg square is what remains after the other is subtracted from it: 100 - 36 = 64. Adding rebuilt a bigger hypotenuse, not a leg.",
  },
  {
    n: 9, type: "short",
    question: "A tent's support rope runs from the top of a 4 m pole to a stake in the ground. The rope is 5 m long and forms the hypotenuse of a right triangle with the pole and the ground. How far is the stake from the base of the pole?",
    answer: "3 m",
    visual: {
      kind: "triangle",
      legs: [3, 4],
      sideLabels: ["?", "5 m", "4 m"],
      caption: "Rope 5 m (hypotenuse), pole 4 m (leg). The ground distance is the missing leg.",
    },
    hints: [
      "The rope is the longest side - what is its role? The pole is a leg; the ground distance is the other.",
      "distance^2 = 5^2 - 4^2.",
      "25 - 16 = 9 is the square of the distance. What is sqrt(9)?",
    ],
    wrongFeedback:
      "The rope is the hypotenuse and the pole is one leg: distance^2 = 25 - 16 = 9, so the distance is 3 m.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A triangle has sides 4 cm, 5 cm and 8 cm. Is it right-angled? Use the converse of the Pythagorean theorem.",
    answer: "Not right-angled: 4^2 + 5^2 = 41, not equal to 64 = 8^2", accept: ["4^2 + 5^2 = 16 + 25 = 41; 8^2 = 64; 41 is not equal to 64, so the triangle is NOT right-angled.", "Not right-angled"],
    hints: [
      "A proof here is one comparison. Which side is tested as c?",
      "Compute the three squares: 16, 25, 64. Add the two smaller ones.",
      "Set it out: 16 + 25 = 41, compared with 64. Are they equal or not? Write the conclusion the comparison forces.",
    ],
    wrongFeedback:
      "The proof is the comparison itself: square the two shorter sides, square the longest side, and set them side by side. 41 is not 64 - near misses and \"almost\" do not prove a right angle.",
  },
];

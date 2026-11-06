// Lesson G8U08 L1 - transcribed from curriculum/content/G8U08-pythagoras-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U08L1_GOAL =
  "I can find the hypotenuse of a right triangle using a^2 + b^2 = c^2.";

export const G8U08L1_VOCAB = [
  { term: "Hypotenuse", def: "the longest side of a right triangle; it is always the side directly opposite (across from) the right angle - the slanted side that never touches the right-angle corner." },
  { term: "Leg", def: "either of the two shorter sides of a right triangle; the legs are the sides that meet at the right angle." },
  { term: "Pythagorean theorem", def: "for any right triangle, a^2 + b^2 = c^2, where a and b are the legs and c is the hypotenuse. In area words: the square built on the hypotenuse has exactly the area of the two squares built on the legs, added together." },
  { term: "Square of a number", def: "the number multiplied by itself: 7^2 = 7 x 7 = 49. Squaring a side length gives the area of the square built on that side." },
];

export const G8U08L1_TEACHING = {
  workedExample:
    "A right triangle has legs 3 cm and 4 cm. The right angle sits between the two legs; the side opposite it is the hypotenuse. Step 1: Build the squares on the legs: 3^2 = 9 and 4^2 = 16. Step 2: The square on the hypotenuse has area 9 + 16 = 25, so c^2 = 25. Step 3: c = sqrt(25) = 5 cm. Say it plainly: you SQUARE the legs, ADD, then take the SQUARE ROOT. The theorem hands you c^2 first - never skip the root.",
  selfExplanation: {
    prompt: "In a^2 + b^2 = c^2, the letter c always stands for...",
    choices: [
      "whichever side is missing",
      "the hypotenuse - the side opposite the right angle",
    ],
    answer: "the hypotenuse - the side opposite the right angle",
  },
  paired: "Legs 6 cm and 8 cm -> c^2 = 36 + 64 = 100 -> c = sqrt(100) = 10 cm",
  faded:
    "\"Legs 1.5 m and 2 m: c^2 = 2.25 + ___ = ___; c = ___ m\" -> 4; 6.25; 2.5 m (sqrt(6.25) = 2.5, since 2.5 x 2.5 = 6.25)",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [3, 4],
      sideLabels: ["3 cm", "5 cm", "4 cm"],
      showSquares: true,
      squareLabels: ["9", "25", "16"],
      caption: "Square the legs: 9 + 16 = 25. The hypotenuse's square is 25, so the hypotenuse is √25 = 5 cm.",
    } satisfies VisualSpec,
    paired: {
      kind: "triangle",
      legs: [6, 8],
      sideLabels: ["6 cm", "10 cm", "8 cm"],
      showSquares: true,
      squareLabels: ["36", "100", "64"],
      caption: "36 + 64 = 100 — and √100 = 10 cm.",
    } satisfies VisualSpec,
  },
};

export const G8U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has legs 6 cm and 2.5 cm. Find the hypotenuse.",
    answer: "6.5 cm",
    hints: [
      "Which side are you asked for - a leg, or the side opposite the right angle?",
      "Square each leg and add: 6^2 + 2.5^2.",
      "36 + 6.25 = 42.25 is c^2. What number multiplied by itself gives 42.25? (6.5 x 6.5 - check it.)",
    ],
    wrongFeedback:
      "You need all three moves: square each leg (36 and 6.25), add (42.25), then take the square root: sqrt(42.25) = 6.5. If you answered 42.25, you stopped at c^2.",
  },
  {
    n: 2, type: "short",
    question: "A right triangle has legs 5 m and 5 m. Give the hypotenuse as an exact value and to the nearest tenth.",
    answer: "sqrt(50) m, approx 7.1 m", accept: ["√50 m ≈ 7.1 m", "sqrt(50) m ≈ 7.1 m", "sqrt(50), 7.1"],
    hints: [
      "Set up c^2 from the two legs first.",
      "25 + 25 = 50: is 50 a perfect square? Between which two perfect squares does it sit?",
      "The exact form keeps the radical: c = sqrt(50). For the tenth: test 7.0^2, 7.1^2 - which square lands closest to 50?",
    ],
    wrongFeedback:
      "c^2 = 25 + 25 = 50. 50 is not a perfect square: the exact answer is sqrt(50), and since 7.1^2 = 50.41 is the closest tenth-square, sqrt(50) is approx 7.1.",
  },
  {
    n: 3, type: "mc",
    question: "A right triangle has its right angle at vertex B. Its sides are AB = 4 cm, BC = 3 cm, AC = 5 cm. Which side is the hypotenuse?",
    choices: ["AB", "BC", "AC", "The shortest side"], answer: "AC",
    visual: {
      kind: "triangle",
      sides: [4, 3, 5],
      vertexLabels: ["A", "B", "C"],
      rightAngleAt: 1,
      sideLabels: ["AB = 4 cm", "BC = 3 cm", "AC = 5 cm"],
      caption: "The right angle sits at B, so the side opposite it — AC, the side that never touches B — is the hypotenuse.",
    },
    hints: [
      "The hypotenuse never touches the right-angle vertex. Which vertex holds the right angle?",
      "List the sides that touch B: AB and BC are the legs. The remaining side faces B across the triangle.",
      "The side with no B in its name is the one opposite B - check its length is the greatest of the three.",
    ],
    wrongFeedback:
      "The hypotenuse is the side OPPOSITE the right angle. The right angle is at B, so the side that does not touch B - AC - is the hypotenuse. It is also the longest side, 5 cm.",
  },
  {
    n: 4, type: "short",
    question: "A right triangle has legs 2 cm and 9 cm. Find the hypotenuse to the nearest tenth.",
    answer: "approx 9.2 cm", accept: ["9.2 cm", "≈ 9.2 cm"],
    hints: [
      "What is c^2 for legs 2 and 9?",
      "85 sits between 81 (9^2) and 100 (10^2) - so c is a nine-point-something.",
      "Square the candidate tenths: 9.2^2 = 84.64 and 9.3^2 = 86.49. Which is closer to 85?",
    ],
    wrongFeedback:
      "c^2 = 4 + 81 = 85. Trap sqrt(85) between 9^2 = 81 and 10^2 = 100, then test tenths: 9.2^2 = 84.64 is closest, so c is approx 9.2 cm.",
  },
  {
    n: 5, type: "short",
    question: "A path cuts diagonally across a park corner. The two sides of the corner path run 4 m and 7 m and meet at a right angle. How long is the diagonal shortcut, to the nearest tenth?",
    answer: "approx 8.1 m", accept: ["8.1 m", "≈ 8.1 m"],
    hints: [
      "The shortcut cuts across the right angle - which side of the triangle is it?",
      "c^2 = 4^2 + 7^2. Compute both squares before adding.",
      "c^2 = 65. Test 8.0^2 = 64 and 8.1^2 = 65.61: which square is closer to 65?",
    ],
    wrongFeedback:
      "The diagonal is the hypotenuse: c^2 = 16 + 49 = 65, and sqrt(65) is approx 8.1 because 8.1^2 = 65.61 is the closest tenth-square. Adding 4 + 7 = 11 measures the walk AROUND the corner, not across it.",
  },
  {
    n: 6, type: "mc",
    question: "For a right triangle with legs a = 3 and b = 4, the value of c^2 is:",
    choices: ["7", "25", "12", "5"], answer: "25",
    hints: [
      "The question asks for c^2, not c. What does the theorem say c^2 equals?",
      "Compute 3^2 and 4^2 separately, then add.",
      "9 + 16 = ? - that sum is the answer they want; do not take a square root in this item.",
    ],
    wrongFeedback:
      "c^2 = 3^2 + 4^2 = 9 + 16 = 25. The choice 5 is c itself, after the square root - this question asks for c^2. The choice 7 added the legs without squaring.",
  },
  {
    n: 7, type: "short",
    question: "In a right triangle, the square built on one leg has area 36 cm2 and the square built on the other leg has area 64 cm2. Find the hypotenuse.",
    answer: "10 cm",
    hints: [
      "The theorem adds AREAS of squares. What is the area of the square on the hypotenuse?",
      "36 + 64 = the big square's area; the hypotenuse is the side of that square.",
      "The big square has area 100 cm2. What side length squares to 100?",
    ],
    wrongFeedback:
      "The theorem is about the squares themselves: the square on the hypotenuse has area 36 + 64 = 100 cm2, so the hypotenuse is sqrt(100) = 10 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia's problem: \"Find the hypotenuse of a right triangle with legs 3 cm and 4 cm.\" Nia writes: a^2 + b^2 = 9 + 16 = 25, so the hypotenuse is 25 cm. Find Nia's mistake and write the correct hypotenuse.",
    answer: "5 cm - Nia found c^2, not c: she never took the square root", accept: ["Nia found c^2, not c: she never took the square root. c = sqrt(25) = 5 cm.", "5 cm"],
    visual: {
      kind: "triangle",
      legs: [3, 4],
      sideLabels: ["3 cm", "?", "4 cm"],
      showSquares: true,
      squareLabels: ["9", "25", "16"],
      caption: "25 is the area of the square on the hypotenuse — it is c², not c. Nia still owes the square root: c = 5 cm.",
    },
    hints: [
      "Nia's number 25 - is it a length, or an area? What are its units in the theorem?",
      "25 is c^2. The hypotenuse is c. What operation turns c^2 into c?",
      "Apply that operation to 25: sqrt(25) = the whole number that squares to 25.",
    ],
    wrongFeedback:
      "Nia's adding was right - 25 is correct as far as it goes. But 25 is the AREA of the square on the hypotenuse. The side itself is sqrt(25). A hypotenuse of 25 cm cannot sit on legs of 3 cm and 4 cm.",
  },
  {
    n: 9, type: "short",
    question: "A rectangular garden plot measures 9 m by 7 m. A hose runs straight from one corner to the opposite corner. How long is the hose's path, to the nearest tenth?",
    answer: "approx 11.4 m", accept: ["11.4 m", "≈ 11.4 m"],
    hints: [
      "A rectangle's diagonal splits it into two right triangles. Which sides are the legs?",
      "c^2 = 9^2 + 7^2 = 81 + 49.",
      "c^2 = 130. Test 11.3^2 = 127.69 and 11.4^2 = 129.96: which is closer to 130?",
    ],
    wrongFeedback:
      "The hose is the hypotenuse of a right triangle with legs 9 and 7: c^2 = 81 + 49 = 130, and sqrt(130) is approx 11.4 because 11.4^2 = 129.96 is the closest tenth-square.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right triangle has legs 9 cm and 5 cm. Give the hypotenuse as an exact value and as an approximation to the nearest tenth.",
    answer: "sqrt(106) cm, approx 10.3 cm", accept: ["√106 cm ≈ 10.3 cm", "sqrt(106) cm ≈ 10.3 cm", "sqrt(106), 10.3"],
    hints: [
      "Both legs are known; which quantity does the theorem give you first?",
      "c^2 = 81 + 25 = 106. Is 106 a perfect square (check 10^2 = 100, 11^2 = 121)?",
      "Exact form: c = sqrt(106). Closest tenth: compare 10.3^2 = 106.09 with 10.2^2 = 104.04 and pick the nearer square.",
    ],
    wrongFeedback:
      "c^2 = 81 + 25 = 106. 106 is not a perfect square, so the exact value is sqrt(106); 10.3^2 = 106.09 is the closest tenth-square, so sqrt(106) is approx 10.3. Both forms are required - the exact value alone or the decimal alone is incomplete.",
  },
];

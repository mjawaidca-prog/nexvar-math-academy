// Lesson T3U05 L1 - transcribed from curriculum/content/T3U05-pythagoras.md (Lesson L1)
import type { PracticeItem } from "../u04";

export const T3U05L1_GOAL =
  "I can test whether the side lengths of a triangle fit a^2 + b^2 = c^2, I can show with a counterexample why the equality works only for right triangles, and I can explain why a 3:4:5 triangle must be a right triangle.";

export const T3U05L1_VOCAB = [
  { term: "Right triangle", def: "a triangle with one angle of exactly 90 degrees. In trades language: two sides that are perpendicular, plumb or square with each other." },
  { term: "Hypotenuse", def: "the side opposite the 90 degree angle. It is always the LONGEST side of a right triangle." },
  { term: "Leg", def: "either of the two sides that form the 90 degree angle." },
  { term: "Pythagorean theorem", def: "in a right triangle, the areas of the squares on the two legs add to the area of the square on the hypotenuse: a^2 + b^2 = c^2, where c is the hypotenuse." },
];

export const T3U05L1_TEACHING = {
  workedExample:
    "A triangle has legs 3 cm and 4 cm and hypotenuse 5 cm. The angle between the 3 cm and 4 cm sides is 90 degrees. Step 1 (build the squares): a square on the 3 cm leg has area 3^2 = 9 cm2. A square on the 4 cm leg has area 4^2 = 16 cm2. A square on the 5 cm hypotenuse has area 5^2 = 25 cm2. Step 2 (test the balance): 9 + 16 = 25. The two leg-squares exactly fill the hypotenuse-square. Say it plainly - the two linked representations: SQUARES model says \"leg-square + leg-square = hypotenuse-square\"; EQUATION model says the same thing in symbols: a^2 + b^2 = c^2. Every check in this lesson runs BOTH ways. Step 3 (the 3:4:5 fact): ANY triangle whose sides are in the ratio 3:4:5 (3, 4, 5 or 6, 8, 10 or 30, 40, 50...) is a right triangle, because the areas always balance: (3k)^2 + (4k)^2 = 25k^2 = (5k)^2. Rope-stretchers in ancient Egypt used a 12-knot rope in a 3-4-5 loop to lay out square field corners - the theorem at work thousands of years ago.",
  selfExplanation: {
    prompt: "In the equation a^2 + b^2 = c^2, the letter c must always stand for...",
    choices: [
      "The longest side, opposite the right angle",
      "Whichever side is drawn at the bottom",
    ],
    answer: "The longest side, opposite the right angle",
  },
  paired: "A right triangle has legs 6 cm and 8 cm and hypotenuse 10 cm. Check it with both models. -> SQUARES: 36 + 64 = 100 cm2. EQUATION: 6^2 + 8^2 = 36 + 64 = 100 = 10^2, so the areas balance.",
  faded:
    "\"Legs 5 cm and 12 cm, hypotenuse 13 cm: 5^2 + 12^2 = 25 + ___ = ___, and 13^2 = ___, so the areas balance.\" -> 144; 169; 169",
};

export const T3U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has sides 6 cm, 8 cm and 10 cm. Is it a right triangle? Answer yes or no, with the check.",
    answer: "Yes", accept: ["Yes - 6^2 + 8^2 = 36 + 64 = 100 = 10^2", "Yes, the areas balance: 36 + 64 = 100 = 10^2"],
    hints: [
      "Which side would be the hypotenuse if it is a right triangle?",
      "SQUARES model: build the three square areas and test the balance.",
      "36 + 64 = 100 and 10^2 = 100 - the areas balance.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A triangle has sides 5 m, 12 m and 13 m. Is it a right triangle?",
    answer: "Yes", accept: ["Yes - 25 + 144 = 169 = 13^2", "Yes, 5^2 + 12^2 = 169 = 13^2"],
    hints: [
      "Start with the longest side: what is 13^2?",
      "EQUATION model: a^2 + b^2 with a = 5, b = 12.",
      "5^2 + 12^2 = 25 + 144 = 169 = 13^2.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which set of side lengths forms a right triangle?",
    choices: ["4, 5, 6", "6, 8, 10", "2, 3, 4", "7, 8, 9"], answer: "6, 8, 10",
    hints: [
      "Test each set the same way: square all three numbers.",
      "Only one set balances: two smaller squares adding exactly to the biggest.",
      "6^2 + 8^2 = 100 = 10^2. (The others: 41 vs 36, 13 vs 16, 113 vs 81.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "A carpenter checks whether a wall corner is square. She marks a point 60 cm along one wall and 80 cm along the other wall, then measures straight across between the two marks: exactly 100 cm. Is the corner square?",
    answer: "Yes", accept: ["Yes - 60^2 + 80^2 = 3600 + 6400 = 10000 = 100^2, so the two walls and the cross-measure form a right triangle (3:4:5 scaled by 20)", "Yes, the corner is square"],
    hints: [
      "The two marks and the cross-measure make a triangle - what are its three sides?",
      "This is the 3:4:5 check builders use: test the balance.",
      "3600 + 6400 = 10000 = 100^2 - square corner.",
    ],
  },
  {
    n: 5, type: "short",
    question: "The squares built on the two legs of a right triangle have areas 25 cm2 and 144 cm2. What is the area of the square built on the hypotenuse?",
    answer: "169 cm2", accept: ["169 cm²", "169"],
    hints: [
      "SQUARES model: how do the three square areas relate?",
      "Hypotenuse-square = leg-square + leg-square.",
      "25 + 144 = 169 cm2.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A triangle has sides 8 cm, 15 cm and 18 cm. Which statement is true?",
    choices: ["It is a right triangle, because 8^2 + 15^2 = 18^2", "It is not a right triangle, because 8^2 + 15^2 = 289 but 18^2 = 324", "It is a right triangle, because all three sides are whole numbers", "You cannot test side lengths - you must measure the angle"], answer: "It is not a right triangle, because 8^2 + 15^2 = 289 but 18^2 = 324",
    hints: [
      "Whole numbers alone prove nothing - run the balance test.",
      "8^2 + 15^2 = 64 + 225 = 289. What is 18^2?",
      "18^2 = 324, not 289 - no balance, not right.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A rectangular window frame is built with inside measurements 9 in. by 12 in. The diagonal brace measured corner-to-corner is exactly 15 in. Do the frame's corners form right angles?",
    answer: "Yes", accept: ["Yes - 9^2 + 12^2 = 81 + 144 = 225 = 15^2; equal diagonals plus balancing sides mean the corners are square", "Yes, the corners are square"],
    hints: [
      "The two sides and the diagonal form a triangle - name its sides.",
      "Test the balance with the SQUARES model.",
      "81 + 144 = 225 = 15^2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya checks the triangle with sides 7 cm, 24 cm and 25 cm. She says: \"It can't be a right triangle, because 7 + 24 = 31, not 25.\" Find Priya's mistake and give the correct verdict.",
    answer: "It IS a right triangle", accept: ["Priya added the side LENGTHS; the theorem adds the side SQUARES (the areas). Correct check: 7^2 + 24^2 = 49 + 576 = 625 = 25^2 - the areas balance, so it IS a right triangle.", "Priya added lengths instead of squares; it is a right triangle"],
    hints: [
      "What does the theorem actually add - lengths or areas?",
      "SQUARES model: build all three square areas first.",
      "49 + 576 = 625 = 25^2 - right triangle; her 7 + 24 test is not the theorem.",
    ],
    wrongFeedback:
      "The theorem never adds lengths. It adds AREAS - the squares built on the sides. Square each side first, then add: a^2 + b^2, never a + b.",
  },
  {
    n: 9, type: "short",
    question: "In a right triangle, the square on the hypotenuse has area 100 cm2 and the square on one leg has area 64 cm2. Find the area of the square on the other leg. (A1)",
    answer: "36 cm2", accept: ["36 cm²", "36"],
    hints: [
      "The three areas balance - which one is missing, and is it added or subtracted?",
      "EQUATION model, rearranged: leg-square = hypotenuse-square - other leg-square.",
      "100 - 64 = 36 cm2.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A triangular sail has sides 10 m, 24 m and 26 m. The sailmaker needs the corner between the 10 m and 24 m sides to be exactly 90 degrees for the sail to sit flat. (a) Is that corner a right angle? (b) Answer again using the SQUARES model: what is the area of the square on the longest side, and what does it equal?",
    answer: "(a) Yes (b) 676 m2 = 100 m2 + 576 m2", accept: ["(a) Yes - 10^2 + 24^2 = 100 + 576 = 676 = 26^2. (b) The square on the 26 m side has area 676 m2, exactly the sum of the leg-squares (100 m2 + 576 m2).", "Yes; 676 m2"],
    hints: [
      "Which side is opposite the corner in question - and what must be true of the areas?",
      "Run both models: equation first, then areas.",
      "100 + 576 = 676 = 26^2, and the hypotenuse-square (676 m2) equals the two leg-squares added.",
    ],
  },
];

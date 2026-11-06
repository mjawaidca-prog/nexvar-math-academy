// Lesson T3U05 L1 - transcribed from curriculum/content/T3U05-pythagoras.md (Lesson L1)
import type { PracticeItem } from "../u04";
import type { T3U05LessonData } from "./index";

export const T3U05L1_GOAL =
  "I can test whether the side lengths of a triangle fit a^2 + b^2 = c^2, I can show with a counterexample why the equality works only for right triangles, and I can explain why a 3:4:5 triangle must be a right triangle.";

export const T3U05L1_VOCAB = [
  { term: "Right triangle", def: "a triangle with one angle of exactly 90 degrees. In trades language: two sides that are perpendicular, plumb or square with each other." },
  { term: "Hypotenuse", def: "the side opposite the 90 degree angle. It is always the LONGEST side of a right triangle." },
  { term: "Leg", def: "either of the two sides that form the 90 degree angle." },
  { term: "Pythagorean theorem", def: "in a right triangle, the areas of the squares on the two legs add to the area of the square on the hypotenuse: a^2 + b^2 = c^2, where c is the hypotenuse." },
];

export const T3U05L1_TEACHING: T3U05LessonData["teaching"] = {
  workedExample:
    "A triangle has legs 3 cm and 4 cm and hypotenuse 5 cm. The angle between the 3 cm and 4 cm sides is 90 degrees. Step 1 (build the squares): a square on the 3 cm leg has area 3^2 = 9 cm2. A square on the 4 cm leg has area 4^2 = 16 cm2. A square on the 5 cm hypotenuse has area 5^2 = 25 cm2. Step 2 (test the balance): 9 + 16 = 25. The two leg-squares exactly fill the hypotenuse-square. Say it plainly - the two linked representations: SQUARES model says \"leg-square + leg-square = hypotenuse-square\"; EQUATION model says the same thing in symbols: a^2 + b^2 = c^2. Every check in this lesson runs BOTH ways. Step 3 (the 3:4:5 fact): ANY triangle whose sides are in the ratio 3:4:5 (3, 4, 5 or 6, 8, 10 or 30, 40, 50...) is a right triangle, because the areas always balance: (3k)^2 + (4k)^2 = 25k^2 = (5k)^2. Rope-stretchers in ancient Egypt used a 12-knot rope in a 3-4-5 loop to lay out square field corners - the theorem at work thousands of years ago.",
  selfExplanation: {
    prompt: "In the equation a^2 + b^2 = c^2, the letter c must always stand for...",
    choices: [
      "The longest side, opposite the right angle",
      "Whichever side is drawn at the bottom",
      "Whichever side is opposite the smallest angle",
    ],
    answer: "The longest side, opposite the right angle",
  },
  paired: "A right triangle has legs 6 cm and 8 cm and hypotenuse 10 cm. Check it with both models. -> SQUARES: 36 + 64 = 100 cm2. EQUATION: 6^2 + 8^2 = 36 + 64 = 100 = 10^2, so the areas balance.",
  faded:
    "\"Legs 5 cm and 12 cm, hypotenuse 13 cm: 5^2 + 12^2 = 25 + ___ = ___, and 13^2 = ___, so the areas balance.\" -> 144; 169; 169",
  visuals: {
    workedExample: {
      kind: "triangle", legs: [3, 4], sideLabels: ["3 cm", "5 cm", "4 cm"],
      showSquares: true, squareLabels: ["9 cm²", "25 cm²", "16 cm²"],
      caption:
        "A right triangle with legs 3 centimetres and 4 centimetres and hypotenuse 5 centimetres, with a square built on each side. The square on the 3 centimetre leg has area 9 square centimetres, the square on the 4 centimetre leg has area 16 square centimetres, and the square on the hypotenuse has area 25 square centimetres: 9 plus 16 equals 25, so the two leg squares exactly fill the hypotenuse square.",
    },
    paired: {
      kind: "triangle", legs: [6, 8], sideLabels: ["6 cm", "10 cm", "8 cm"],
      showSquares: true, squareLabels: ["36 cm²", "100 cm²", "64 cm²"],
      caption:
        "Legs 6 centimetres and 8 centimetres, hypotenuse 10 centimetres, with a square on each side. The leg squares have areas 36 and 64 square centimetres; they add to 100, which is exactly the area of the square on the hypotenuse, so the areas balance.",
    },
  },
};

export const T3U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has sides 9 cm, 40 cm and 41 cm. Is it a right triangle? Answer yes or no, with the check.",
    answer: "Yes - 9^2 + 40^2 = 81 + 1600 = 1681 = 41^2", accept: ["Yes, the areas balance: 81 + 1600 = 1681 = 41^2"],
    hints: [
      "Which side would be the hypotenuse if it is a right triangle?",
      "SQUARES model: build the three square areas and test the balance.",
      "81 + 1600 = 1681 and 41^2 = 1681 - the areas balance.",
    ],
    wrongFeedback:
      "Square the sides - do not add them, and do not trust the sizes by eye: 9^2 + 40^2 = 81 + 1600 = 1681 = 41^2. The areas balance, so it IS a right triangle.",
  },
  {
    n: 2, type: "short",
    question: "A triangle has sides 20 m, 48 m and 52 m. Is it a right triangle?",
    answer: "Yes", accept: ["Yes - 400 + 2304 = 2704 = 52^2", "Yes, 20^2 + 48^2 = 2704 = 52^2"],
    hints: [
      "Start with the longest side: what is 52^2?",
      "EQUATION model: a^2 + b^2 with a = 20, b = 48.",
      "20^2 + 48^2 = 400 + 2304 = 2704 = 52^2.",
    ],
    wrongFeedback:
      "Run the balance, do not eyeball it: 20^2 + 48^2 = 400 + 2304 = 2704 = 52^2. The areas balance exactly, so it IS a right triangle.",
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
    wrongFeedback:
      "Test all four sets by squaring: only 6, 8, 10 balances (36 + 64 = 100 = 10^2). The others miss: 41 vs 36, 13 vs 16, 113 vs 81.",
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
    wrongFeedback:
      "The marks and the cross-measure form a triangle with sides 60, 80, 100. Test the balance: 3600 + 6400 = 10000 = 100^2 - the corner IS square. (This is 3:4:5 scaled by 20.)",
  },
  {
    n: 5, type: "short",
    question: "The squares built on the two legs of a right triangle have areas 225 cm2 and 400 cm2. What is the area of the square built on the hypotenuse?",
    answer: "625 cm2", accept: ["625 cm²", "625"],
    hints: [
      "SQUARES model: how do the three square areas relate?",
      "Hypotenuse-square = leg-square + leg-square.",
      "225 + 400 = 625 cm2.",
    ],
    wrongFeedback:
      "The hypotenuse-square collects BOTH leg-squares: 225 + 400 = 625 cm2. It is the sum of the two areas, never just the bigger one alone.",
    visual: {
      kind: "triangle", legs: [15, 20], sideLabels: [null, null, null],
      showSquares: true, squareLabels: ["225 cm²", "?", "400 cm²"],
      caption:
        "A right triangle with a square built on each side. The squares on the two legs have areas 225 square centimetres and 400 square centimetres. The area of the square on the hypotenuse is marked with a question mark — it is yours to find from the two leg squares.",
    },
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
    wrongFeedback:
      "Run the balance before believing any statement: 8^2 + 15^2 = 64 + 225 = 289, but 18^2 = 324. No balance, so NOT a right triangle - whole-number sides prove nothing by themselves.",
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
    wrongFeedback:
      "The frame's sides and diagonal form a triangle: 9^2 + 12^2 = 81 + 144 = 225 = 15^2. The balance holds, so the corners ARE right angles.",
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
    wrongFeedback:
      "Work the balance backwards: the missing leg-square is what is LEFT of the hypotenuse-square after the known leg-square is taken away: 100 - 64 = 36 cm2.",
    visual: {
      kind: "triangle", legs: [8, 6], sideLabels: [null, null, null],
      showSquares: true, squareLabels: ["64 cm²", "100 cm²", "?"],
      caption:
        "A right triangle with a square built on each side. The square on the hypotenuse has area 100 square centimetres and the square on the base leg has area 64 square centimetres. The square on the other leg is marked with a question mark — its area comes from the balance between the other two squares.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A triangular sail has sides 10 m, 24 m and 26 m. The sailmaker needs the corner between the 10 m and 24 m sides to be exactly 90 degrees for the sail to sit flat. (a) Is that corner a right angle? (b) Answer again using the SQUARES model: what is the area of the square on the longest side, and what does it equal?",
    answer: "(a) Yes (b) 676 m2 = 100 m2 + 576 m2", accept: ["(a) Yes - 10^2 + 24^2 = 100 + 576 = 676 = 26^2. (b) The square on the 26 m side has area 676 m2, exactly the sum of the leg-squares (100 m2 + 576 m2)."],
    hints: [
      "Which side is opposite the corner in question - and what must be true of the areas?",
      "Run both models: equation first, then areas.",
      "100 + 576 = 676 = 26^2, and the hypotenuse-square (676 m2) equals the two leg-squares added.",
    ],
    wrongFeedback:
      "(a) Test the squares, not the sides: 10^2 + 24^2 = 100 + 576 = 676 and 26^2 = 676 - the areas balance exactly, so the corner IS a right angle. (b) The square on the 26 m side has area 676 m2, equal to 100 m2 + 576 m2.",
  },
];

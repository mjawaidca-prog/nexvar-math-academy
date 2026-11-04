// Lesson G5U11 L2 - transcribed from curriculum/content/G5U11-area-perimeter.md (Lesson L2)
import type { PracticeItem } from "../u04";

export const G5U11L2_GOAL =
  "I can find the area of a rectangle by multiplying its length by its width, state the area in square centimetres, square metres, or square kilometres, and explain how the units relate: 1 m2 = 10 000 cm2 and 1 km2 = 1 000 000 m2.";

export const G5U11L2_VOCAB = [
  { term: "Area", def: "the amount of surface a shape covers, counted in unit squares. Area answers \"how much covering?\" - perimeter answers \"how far around?\"" },
  { term: "Square centimetre (cm2)", def: "the area of a square 1 cm by 1 cm - about the size of a fingernail or a postage stamp." },
  { term: "Square metre (m2)", def: "the area of a square 1 m by 1 m - about the size of a large beach towel spread flat." },
  { term: "Square kilometre (km2)", def: "the area of a square 1 km by 1 km - about the size of a very large park, or 100 soccer fields side by side." },
];

export const G5U11L2_TEACHING = {
  workedExample:
    "A rectangular mat is 9 cm long and 4 cm wide. Step 1: Picture the covering: unit squares in rows. Each row holds 9 squares (the length), and there are 4 rows (the width). Step 2: Counting all of them is 9 x 4. A = length x width = 9 x 4 = 36. Step 3: State the unit: the squares are centimetre squares, so A = 36 cm2. Say it plainly: multiplication replaces the counting because the squares form a perfect array - rows x squares per row. The answer ALWAYS wears a square unit.",
  selfExplanation: {
    prompt: "In A = length x width, the two numbers being multiplied are...",
    choices: [
      "The number of squares in one row, and the number of rows",
      "The lengths of two neighbouring corners' walks",
    ],
    answer: "The number of squares in one row, and the number of rows",
  },
  paired: "A rectangle is 11 m by 5 m -> A = 11 x 5 = 55 m2",
  faded:
    "\"A rectangle is 8 cm by 7 cm: A = 8 x ___ = ___ cm2\" -> 7; 56 cm2",
};

export const G5U11L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is 9 cm long and 4 cm wide. Find its area.",
    answer: "36 cm2", accept: ["36 cm²", "36"],
    hints: [
      "Covering or walking - which operation does a covering use?",
      "A = length x width = 9 x 4, in square units.",
      "Multiply 9 by 4 and attach the square unit.",
    ],
    wrongFeedback:
      "13 cm2 means you added the sides - area multiplies; 26 cm is this rectangle's perimeter, a different measure wearing the wrong unit.",
  },
  {
    n: 2, type: "short",
    question: "A rectangular field is 13 m long and 5 m wide. Find its area.",
    answer: "65 m2", accept: ["65 m²", "65"],
    hints: [
      "Rows of what, how many rows?",
      "A = 13 x 5.",
      "13 x 5: 10 x 5 plus 3 x 5 - finish it.",
    ],
    wrongFeedback:
      "36 m is the perimeter (13 + 5 + 13 + 5); area needs the product.",
  },
  {
    n: 3, type: "mc",
    question: "A rectangle is 8 cm long and 6 cm wide. Its area is:",
    choices: ["14 cm2", "28 cm2", "48 cm2", "48 cm"], answer: "48 cm2",
    hints: [
      "Which option came from multiplying, and does it wear a square unit?",
      "8 x 6 gives the count of unit squares.",
      "Compute 8 x 6 and choose the option with that number AND the squared unit.",
    ],
    wrongFeedback:
      "A adds the sides; B is the perimeter's number wearing a square unit; D has the right product but area must wear cm2 - plain cm measures a length.",
  },
  {
    n: 4, type: "short",
    question: "A square tile has sides of 7 cm. Find its area.",
    answer: "49 cm2", accept: ["49 cm²", "49"],
    hints: [
      "For area, the two side lengths are 7 and 7 - which operation?",
      "A = 7 x 7.",
      "Seven rows of seven squares: multiply it out.",
    ],
    wrongFeedback:
      "28 cm would be the tile's perimeter.",
  },
  {
    n: 5, type: "short",
    question: "A bedroom floor is 5 m long and 4 m wide. Carpet is sold to cover the whole floor. How many square metres of carpet are needed?",
    answer: "20 m2", accept: ["20 m²", "20"],
    hints: [
      "Carpet COVERS - area or perimeter?",
      "A = 5 x 4 in square metres.",
      "Multiply the floor's length by its width.",
    ],
    wrongFeedback:
      "18 m is the perimeter - carpet is bought by covering, not by edging.",
  },
  {
    n: 6, type: "short",
    question: "How many square centimetres are in 1 square metre? Explain with the side lengths.",
    answer: "10 000 cm2", accept: ["10 000 cm²", "10000 cm2", "10 000 cm2, because the 1 m square is 100 cm by 100 cm, and 100 x 100 = 10 000", "10000"],
    hints: [
      "Rewrite the 1 m square using centimetres for BOTH sides.",
      "The square is 100 cm x 100 cm - area means multiply those.",
      "Compute 100 x 100.",
    ],
    wrongFeedback:
      "100 cm2 treats only ONE side as growing; both the length and the width are 100 cm.",
  },
  {
    n: 7, type: "short",
    question: "A rectangle has area 54 cm2. Its length is 9 cm. Find its width.",
    answer: "6 cm", accept: ["6"],
    hints: [
      "A = length x width run backwards - which operation undoes x 9?",
      "width = 54 / 9.",
      "Divide 54 by 9, then check: 9 x your answer must return 54.",
    ],
    wrongFeedback:
      "If you added or subtracted 9, undo it: area was built by multiplying, so the missing side comes from dividing.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina finds the area of a rectangle that is 12 cm long and 5 cm wide. She writes: \"Area = 12 + 5 = 17, so the area is 17 cm2.\" Find Mina's mistake and write the correct area.",
    answer: "60 cm2", accept: ["Mina ADDED the side lengths instead of multiplying them. Area counts unit squares in an array: A = 12 x 5 = 60 cm2. (Her 17 is not even the perimeter - that would be 34 cm.)", "60 cm²", "60"],
    hints: [
      "Picture the rectangle covered in unit squares: 12 in each row, 5 rows. Is the total found by adding 12 + 5 or by multiplying?",
      "The array has 5 rows of 12 - the count is 12 x 5.",
      "Multiply 12 by 5 and give the answer in cm2.",
    ],
    wrongFeedback:
      "If your \"correction\" still adds the sides, you have kept Mina's mistake - area is built from rows x squares per row.",
  },
  {
    n: 9, type: "short",
    question: "A vegetable garden is 11 m long and 3 m wide. The whole garden is covered with mulch. How many square metres does the mulch cover?",
    answer: "33 m2", accept: ["33 m²", "33"],
    hints: [
      "Mulch covers the surface - which measure, and which operation?",
      "A = 11 x 3.",
      "Multiply 11 by 3 and attach m2.",
    ],
    wrongFeedback:
      "28 m is the fence-line around the garden, not the covering on it.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangle is 20 cm long and 3 cm wide. Find (a) its area and (b) its perimeter. Watch the units.",
    answer: "(a) 60 cm2 (b) 46 cm", accept: ["(a) A = 20 x 3 = 60 cm2. (b) P = 20 + 3 + 20 + 3 = 46 cm.", "60 cm2; 46 cm", "60 cm²; 46 cm"],
    hints: [
      "Which job multiplies, and which job adds all four sides?",
      "Area: 20 x 3 in square units. Perimeter: double the half-walk, 2 x (20 + 3), in plain units.",
      "Compute both and label each with its own unit.",
    ],
    wrongFeedback:
      "If both answers wear the same unit, one measure has been confused with the other - area wears cm2, perimeter wears cm.",
  },
];

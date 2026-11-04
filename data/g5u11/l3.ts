// Lesson G5U11 L3 - transcribed from curriculum/content/G5U11-area-perimeter.md (Lesson L3)
import type { PracticeItem } from "../u04";

export const G5U11L3_GOAL =
  "I can show that rectangles with the SAME area can have DIFFERENT perimeters, find the perimeters of several rectangles with a given area, and state the rule: among all rectangles with the same area, the square has the least perimeter.";

export const G5U11L3_VOCAB = [
  { term: "Dimensions", def: "the pair of side lengths that describe a rectangle, written like \"6 cm by 4 cm\". Changing the dimensions changes the shape even when the area stays the same." },
  { term: "Factor pair", def: "two whole numbers that multiply to a given number. The factor pairs of 24 are 1 x 24, 2 x 12, 3 x 8, 4 x 6 - each pair is a possible set of dimensions for a rectangle of area 24." },
  { term: "Least perimeter", def: "the smallest possible perimeter for a given area. It belongs to the square (or the rectangle closest to a square)." },
];

export const G5U11L3_TEACHING = {
  workedExample:
    "Find rectangles with area 24 cm2, and their perimeters. Step 1: The dimensions must be factor pairs of 24: 1 x 24, 2 x 12, 3 x 8, 4 x 6. Step 2: Perimeter of each: 1 x 24 -> 1 + 24 + 1 + 24 = 50 cm. 2 x 12 -> 28 cm. 3 x 8 -> 22 cm. 4 x 6 -> 20 cm. Step 3: Read the table: the AREA never changed (24 cm2 every time) but the PERIMETER took four different values: 50, 28, 22, 20 cm. Say it plainly: area does NOT determine perimeter. A long skinny rectangle and a compact one can cover exactly the same surface while needing very different fences.",
  selfExplanation: {
    prompt: "Two rectangles both have area 24 cm2. Their perimeters...",
    choices: [
      "Must be equal, because the areas are equal",
      "Can be different, because the dimensions can differ",
    ],
    answer: "Can be different, because the dimensions can differ",
  },
  paired: "Rectangles with area 12 cm2: dimensions 2 x 6 and 3 x 4. Perimeters? -> 2 x 6: 16 cm; 3 x 4: 14 cm - different perimeters, same area",
  faded:
    "\"Area 18 cm2, dimensions 9 x 2: P = 9 + 2 + 9 + ___ = ___ cm\" -> 2; 22 cm",
};

export const G5U11L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rectangle A is 9 cm by 4 cm. Rectangle B is 6 cm by 6 cm. (a) Show both areas are 36 cm2. (b) Which rectangle has the smaller perimeter, and what is it?",
    answer: "B - the square - with P = 24 cm", accept: ["(a) A: 9 x 4 = 36 cm2; B: 6 x 6 = 36 cm2. (b) B - the square - with P = 24 cm (A's perimeter is 26 cm).", "Rectangle B, 24 cm", "B, 24 cm"],
    hints: [
      "Two jobs per rectangle: multiply for area, add four sides for perimeter. Start with the areas.",
      "A: 9 x 4; B: 6 x 6 - both 36. Now the walks: A = 9 + 4 + 9 + 4; B = 6 + 6 + 6 + 6.",
      "Finish both additions and compare - the smaller walk belongs to the squarer shape.",
    ],
    wrongFeedback:
      "If the perimeters came out equal, a side was dropped from one addition - recount all four sides of each.",
  },
  {
    n: 2, type: "short",
    question: "A rectangle has area 24 cm2 and dimensions 12 cm by 2 cm. Find its perimeter.",
    answer: "28 cm", accept: ["28"],
    hints: [
      "Perimeter or area - the question asks for the distance around.",
      "P = 12 + 2 + 12 + 2, or 2 x (12 + 2).",
      "Double the sum 12 + 2.",
    ],
    wrongFeedback:
      "14 cm is half the walk (12 + 2).",
  },
  {
    n: 3, type: "mc",
    question: "Which rectangle with area 16 cm2 has the LEAST perimeter?",
    choices: ["16 cm by 1 cm", "8 cm by 2 cm", "4 cm by 4 cm"], answer: "4 cm by 4 cm",
    hints: [
      "Which option is the square?",
      "The rule: for the same area, the square's perimeter is least.",
      "Choose the option whose sides are equal - then confirm: its perimeter is 4 x 4 = 16 cm.",
    ],
    wrongFeedback:
      "A needs 34 cm of edge and B needs 20 cm; C - the square - needs only 16 cm.",
  },
  {
    n: 4, type: "short",
    question: "Two rectangles both have area 18 m2. One is 9 m by 2 m; the other is 6 m by 3 m. Find each perimeter. Which is smaller?",
    answer: "9 x 2: P = 22 m; 6 x 3: P = 18 m - the 6 m by 3 m rectangle has the smaller perimeter", accept: ["22 m and 18 m; the 6 m by 3 m rectangle", "9 x 2: P = 22 m. 6 x 3: P = 18 m. The 6 m by 3 m rectangle - closer to a square - has the smaller perimeter."],
    hints: [
      "Areas are already equal (9 x 2 = 18, 6 x 3 = 18) - the question is only about the two walks.",
      "P1 = 2 x (9 + 2); P2 = 2 x (6 + 3).",
      "Compute both doubles and pick the smaller result.",
    ],
    wrongFeedback:
      "If one perimeter came out as 18, check whether you computed an area instead of a walk.",
  },
  {
    n: 5, type: "short",
    question: "Two gardens each have area 48 m2. Garden 1 is 12 m by 4 m. Garden 2 is 8 m by 6 m. Each garden is fenced on all four sides. Which garden needs less fencing, and how much less?",
    answer: "Garden 2, by 4 m less fencing", accept: ["Garden 2. Garden 1: P = 2 x (12 + 4) = 32 m. Garden 2: P = 2 x (8 + 6) = 28 m. Garden 2 needs 32 - 28 = 4 m less fencing.", "Garden 2 - 4 m less"],
    hints: [
      "Fencing = perimeter. Both areas are 48 (check: 12 x 4, 8 x 6) - so compare walks only.",
      "Compute both perimeters with 2 x (length + width).",
      "Subtract the smaller perimeter from the larger for the difference.",
    ],
    wrongFeedback:
      "If you answered Garden 1, a perimeter was mis-added; if the \"how much less\" is missing, one subtraction remains.",
  },
  {
    n: 6, type: "short",
    question: "A square has area 100 cm2 (its sides are 10 cm). A second rectangle also has area 100 cm2, with dimensions 20 cm by 5 cm. How much greater is the rectangle's perimeter than the square's?",
    answer: "10 cm greater", accept: ["10 cm greater. Square: P = 40 cm. Rectangle: P = 2 x (20 + 5) = 50 cm. 50 - 40 = 10 cm.", "10 cm"],
    hints: [
      "Two perimeters first, then one subtraction.",
      "Square: 4 x 10. Rectangle: 2 x (20 + 5).",
      "Subtract the square's perimeter from the rectangle's.",
    ],
    wrongFeedback:
      "50 cm alone is not the answer - the question asks how much GREATER.",
  },
  {
    n: 7, type: "short",
    question: "Rectangle 1 is 10 cm by 3 cm. Rectangle 2 is 6 cm by 5 cm. (a) Show the areas are equal. (b) Find both perimeters.",
    answer: "(a) Both areas are 30 cm2 (b) P1 = 26 cm; P2 = 22 cm", accept: ["(a) 10 x 3 = 30 cm2 and 6 x 5 = 30 cm2 - equal. (b) P1 = 26 cm; P2 = 22 cm.", "30 cm2 each; 26 cm and 22 cm"],
    hints: [
      "Part (a) is multiplication; part (b) is four-side addition. Keep them separate.",
      "P1 = 2 x (10 + 3); P2 = 2 x (6 + 5).",
      "Finish both doubles.",
    ],
    wrongFeedback:
      "If (a) failed, recompute both products; if (b) gives 30 twice, you recomputed areas instead of walks.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Owen says: \"Two rectangles with the same area must have the same perimeter.\" Use the two rectangles 12 cm by 2 cm and 6 cm by 4 cm to show Owen is wrong. Give the areas and both perimeters.",
    answer: "Owen is wrong - both areas are 24 cm2 but the perimeters are 28 cm and 20 cm", accept: ["Both areas are 24 cm2 (12 x 2 = 24; 6 x 4 = 24). But P of 12 x 2 = 28 cm while P of 6 x 4 = 20 cm. The perimeters differ, so Owen is wrong: equal areas do NOT force equal perimeters."],
    hints: [
      "To disprove \"must\", one counterexample with full numbers is enough. Compute both areas first - are they really equal?",
      "Areas both 24 cm2. Now walk both rectangles: 12 + 2 + 12 + 2 and 6 + 4 + 6 + 4.",
      "Finish the additions and state the conclusion with both numbers.",
    ],
    wrongFeedback:
      "A correct answer must show BOTH perimeters computed - just saying \"he is wrong\" without the numbers proves nothing.",
  },
  {
    n: 9, type: "mc",
    question: "Among rectangles with area 36 m2, which dimensions give the least perimeter?",
    choices: ["36 m by 1 m", "18 m by 2 m", "9 m by 4 m", "6 m by 6 m"], answer: "6 m by 6 m",
    hints: [
      "Which option is the square?",
      "The least-perimeter rule names the square for any fixed area.",
      "Choose the equal-sided option, and spot-check: 6 + 6 + 6 + 6 is smaller than every other option's walk.",
    ],
    wrongFeedback:
      "The perimeters are A: 74 m, B: 40 m, C: 26 m, D: 24 m - least belongs to the square.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A farmer builds a rectangular animal pen with area 64 m2. She can use dimensions 32 m by 2 m, 16 m by 4 m, or 8 m by 8 m. Fencing is expensive. Which dimensions should she choose, and how many metres of fencing will she need? Explain using the least-perimeter rule.",
    answer: "8 m by 8 m (the square), needing 32 m of fencing", accept: ["8 m by 8 m (the square), needing 32 m of fencing. (32 x 2 needs 68 m; 16 x 4 needs 40 m.) By the rule, among rectangles with the same area, the square has the least perimeter.", "8 m by 8 m - 32 m"],
    hints: [
      "All three options have area 64 (check: 32 x 2, 16 x 4, 8 x 8). So the choice is decided by perimeter alone.",
      "Compute all three walks: 2 x (32 + 2), 2 x (16 + 4), 2 x (8 + 8).",
      "The smallest walk wins - name its dimensions and its metres.",
    ],
    wrongFeedback:
      "If you chose 16 x 4, compare its walk (40 m) with the square's (32 m) - the square still wins.",
  },
];

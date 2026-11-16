// Lesson ONG3U03 L2 - ON G3 B2.9 "use the ratios of 1 to 2, 1 to 5, and 1 to
// 10 to scale up numbers and to solve problems" and C1.2 "create and
// translate patterns that have repeating elements, movements, or operations
// using various representations, including shapes, numbers, and tables of
// values."
import type { PracticeItem } from "../u04";
import type { ONG3U03LessonData } from "./index";

export const ONG3U03L2_GOAL =
  "I can use the ratios 1 to 2, 1 to 5, and 1 to 10 to scale up numbers, and I can create and translate patterns using shapes, numbers and tables of values.";

export const ONG3U03L2_VOCAB = [
  { term: "Ratio", def: "a comparison of two amounts. A ratio of 1 to 2 means for every 1 of the first amount, there are 2 of the second." },
  { term: "Scale up", def: "to make amounts bigger by the same ratio. With 1 to 5, every amount is multiplied to keep the same comparison." },
  { term: "Table of values", def: "a table that shows matching amounts side by side, row by row." },
  { term: "Translate (a pattern)", def: "to show the same pattern in a different way - shapes, letters, numbers, or a table." },
];

export const ONG3U03L2_TEACHING: ONG3U03LessonData["teaching"] = {
  workedExample:
    "A juice recipe in Windsor uses the ratio 1 to 2: for every 1 cup of juice concentrate, add 2 cups of water. To make a bigger batch with 4 cups of concentrate, scale both amounts up so the ratio stays 1 to 2. The concentrate went from 1 to 4 - multiplied by 4. So the water must also be multiplied by 4: 2 x 4 = 8 cups of water. Check with a table of values: 1 -> 2, 2 -> 4, 3 -> 6, 4 -> 8. Every row keeps the same ratio, so the juice tastes the same, only there is more of it.",
  selfExplanation: {
    prompt: "Why must BOTH amounts be multiplied by 4, and not just the concentrate?",
    choices: [
      "Because recipes always use the number 4 whenever they are made bigger",
      "Because multiplying only one amount would change the ratio and the taste",
      "Because water is cheaper than concentrate, so using more of it saves money",
    ],
    answer: "Because multiplying only one amount would change the ratio and the taste",
  },
  paired:
    "Ratio 1 to 5: for every 1 red tile, there are 5 blue tiles. With 3 red tiles, how many blue tiles? -> 15 blue tiles: the red went from 1 to 3 (x3), so blue is 5 x 3 = 15.",
  faded:
    "Ratio 1 to 10: a model car is 1 cm tall for every 10 cm of the real car. If the model is 6 cm tall, the real car is 6 x 10 = ___ cm tall. -> 60",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Concentrate (cups)", "Water (cups)"],
      columns: [
        { top: "1", bottom: "2" },
        { top: "2", bottom: "4" },
        { top: "3", bottom: "6" },
        { top: "4", bottom: "8" },
      ],
      highlightCol: 3,
      caption: "Table of values for the ratio 1 to 2. Each column keeps the ratio: the bottom number is always 2 times the top number. The last column shows 4 cups of concentrate with 8 cups of water.",
    },
  },
};

export const ONG3U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For every 1 red bead, there are 2 blue beads (ratio 1 to 2). If there are 4 red beads, how many blue beads are there?",
    answer: "8", accept: ["8 beads", "8 blue beads", "eight"],
    hints: [
      "The ratio says blue is always 2 times red.",
      "Red is 4, so double it.",
      "4 x 2 = 8 blue beads.",
    ],
    wrongFeedback:
      "With a ratio of 1 to 2, the second amount is always double the first. 4 red beads need 4 x 2 = 8 blue beads.",
  },
  {
    n: 2, type: "mc",
    question: "A ratio of 1 to 5 is used to scale up. What does 3 scale up to?",
    choices: ["8", "15", "5"],
    answer: "15",
    hints: [
      "Scaling by 1 to 5 means multiplying by 5.",
      "Multiply 3 by 5.",
      "3 x 5 = 15.",
    ],
    wrongFeedback:
      "A ratio of 1 to 5 means the second amount is 5 times the first. 3 x 5 = 15. (8 would be adding 5, which does not keep the ratio.)",
  },
  {
    n: 3, type: "short",
    question: "Use the ratio 1 to 10 to scale up: what does 6 scale up to?",
    answer: "60", accept: ["sixty"],
    hints: [
      "Scaling by 1 to 10 means multiplying by 10.",
      "Multiply 6 by 10.",
      "6 x 10 = 60.",
    ],
    wrongFeedback:
      "A ratio of 1 to 10 means the second amount is 10 times the first: 6 x 10 = 60.",
  },
  {
    n: 4, type: "mc",
    question: "A table of values shows: 1 -> 5, 2 -> 10, 3 -> 15. Following the same ratio, what is 4 -> ?",
    choices: ["19", "20", "25"],
    answer: "20",
    hints: [
      "Look at the jump in each row: the second number is the first number times what?",
      "1 x 5 = 5, 2 x 5 = 10, 3 x 5 = 15 - the ratio is 1 to 5.",
      "4 x 5 = 20.",
    ],
    wrongFeedback:
      "Each row multiplies by 5: 1 -> 5, 2 -> 10, 3 -> 15. So 4 -> 4 x 5 = 20. The table uses the ratio 1 to 5.",
  },
  {
    n: 5, type: "short",
    question: "A movement pattern repeats: jump, jump, clap. Translate 6 actions of this pattern using A for jump and B for clap. Write the letters in order, like A A B.",
    answer: "A A B A A B", accept: ["AAB AAB", "A, A, B, A, A, B", "a a b a a b"],
    hints: [
      "Translate the repeating part first: jump, jump, clap.",
      "Jump = A and clap = B, so the repeating part is A A B.",
      "The pattern repeats twice in 6 actions: A A B A A B.",
    ],
    wrongFeedback:
      "Jump becomes A and clap becomes B, so jump, jump, clap is A A B. Six actions means the part repeats twice: A A B A A B.",
  },
  {
    n: 6, type: "mc",
    question: "Which ratio scales 7 up to 70?",
    choices: ["1 to 2", "1 to 5", "1 to 10"],
    answer: "1 to 10",
    hints: [
      "Check each ratio: 7 x 2, 7 x 5, 7 x 10.",
      "Only one of them gives 70.",
      "7 x 10 = 70, so the ratio is 1 to 10.",
    ],
    wrongFeedback:
      "7 x 2 = 14 and 7 x 5 = 35. Only 7 x 10 = 70, so the ratio that scales 7 to 70 is 1 to 10.",
  },
  {
    n: 7, type: "short",
    question: "A drawing uses the ratio 1 to 5: every 1 cm in the drawing stands for 5 cm on a real bookshelf. The drawing of the bookshelf is 5 cm tall. How tall is the real bookshelf, in cm?",
    answer: "25", accept: ["25 cm", "twenty-five"],
    hints: [
      "Each centimetre of drawing means 5 cm of real bookshelf.",
      "Multiply the drawing height by 5.",
      "5 x 5 = 25 cm.",
    ],
    wrongFeedback:
      "With the ratio 1 to 5, multiply the drawing measurement by 5: 5 cm x 5 = 25 cm. The real bookshelf is 25 cm tall.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Use the ratio 1 to 5 to scale up: what does 8 scale up to?",
    answer: "40", accept: ["forty"],
    hints: [
      "Scaling by 1 to 5 means multiplying by 5.",
      "Multiply 8 by 5.",
      "8 x 5 = 40.",
    ],
    wrongFeedback:
      "A ratio of 1 to 5 means multiply by 5: 8 x 5 = 40.",
  },
  {
    n: 9, type: "mc",
    question: "A number pattern follows an operation: 3, 6, 12, 24, ___. Each number is double the one before. What number comes next?",
    choices: ["30", "48", "26"],
    answer: "48",
    hints: [
      "The operation in this pattern is 'multiply by 2' each time.",
      "Double the last number shown.",
      "24 x 2 = 48.",
    ],
    wrongFeedback:
      "Each step multiplies by 2: 3 -> 6 -> 12 -> 24. Doubling 24 gives 48. (Adding would break the pattern's operation.)",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - value",
    question: "A map uses the ratio 1 to 10: 1 cm on the map stands for 10 km in real life. Two towns are 7 cm apart on the map. How far apart are they in real life?",
    choices: ["17 km", "70 km", "7 km"],
    answer: "70 km",
    hints: [
      "Each map centimetre means 10 real kilometres.",
      "Multiply the map distance by 10.",
      "7 x 10 = 70 km.",
    ],
    wrongFeedback:
      "With the ratio 1 to 10, multiply the map distance by 10: 7 cm x 10 = 70 km in real life.",
  },
];

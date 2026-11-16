// Lesson ONG3U03 L1 - ON G3 B2.7 "represent and solve problems involving
// multiplication and division, including problems that involve groups of
// one half, one fourth, and one third, using tools and drawings."
import type { PracticeItem } from "../u04";
import type { ONG3U03LessonData } from "./index";

export const ONG3U03L1_GOAL =
  "I can solve multiplication and division problems that involve groups of one half, one fourth, and one third.";

export const ONG3U03L1_VOCAB = [
  { term: "One half (1/2)", def: "one of 2 equal parts of a whole. Two halves make one whole." },
  { term: "One fourth (1/4)", def: "one of 4 equal parts of a whole, also called a quarter. Four fourths make one whole." },
  { term: "One third (1/3)", def: "one of 3 equal parts of a whole. Three thirds make one whole." },
  { term: "Group", def: "a set of items counted together. In this lesson, each group is a fractional part like 1/2 or 1/4." },
];

export const ONG3U03L1_TEACHING: ONG3U03LessonData["teaching"] = {
  workedExample:
    "Problem: A class in Hamilton is making pizzas. Each student gets 1/2 of a small pizza. There are 4 students. How many whole pizzas are needed? Think of it as 4 groups of 1/2. Put the halves together: 1/2 + 1/2 = 1 whole pizza, and the other 1/2 + 1/2 = 1 more whole pizza. So 4 x 1/2 = 2. The class needs 2 whole pizzas. This works because multiplying by a fraction here means adding that fraction over and over - and every 2 halves join to make a whole.",
  selfExplanation: {
    prompt: "In the worked example, why do 4 groups of 1/2 make exactly 2 wholes?",
    choices: [
      "Because 4 is an even number, and even numbers always split into pairs easily",
      "Because every 2 halves join to make 1 whole, and 4 halves make 2 pairs",
      "Because pizza always comes in pairs whenever a class orders it for lunch",
    ],
    answer: "Because every 2 halves join to make 1 whole, and 4 halves make 2 pairs",
  },
  paired:
    "Six friends each drink 1/3 of a bottle of juice. How many whole bottles is that? -> 6 x 1/3 = 2 bottles: every 3 thirds make 1 whole, and 6 thirds make 2 groups of 3.",
  faded:
    "A ribbon is cut into pieces of 1/4 m. You have 8 pieces. The total length is 8 x 1/4 = ___ m. -> 2",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        { label: "1/2", parts: 2, shaded: 1 },
        { label: "1/2", parts: 2, shaded: 1 },
        { label: "1/2", parts: 2, shaded: 1 },
        { label: "1/2", parts: 2, shaded: 1 },
      ],
      caption: "Four bars, each with 1 of 2 parts shaded: 4 groups of 1/2. Pairing the shaded halves makes 2 whole bars.",
    },
  },
};

export const ONG3U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two groups of 1/2 make how many wholes? (2 x 1/2 = ?)",
    answer: "1", accept: ["1 whole", "one"],
    hints: [
      "Put the two halves together.",
      "A half plus a half fills one whole.",
      "2 x 1/2 = 1.",
    ],
    wrongFeedback:
      "Two halves join to make exactly one whole: 1/2 + 1/2 = 1, so 2 x 1/2 = 1.",
  },
  {
    n: 2, type: "mc",
    question: "What is 6 x 1/3?",
    choices: ["2", "3", "18"],
    answer: "2",
    hints: [
      "Every 3 thirds make 1 whole.",
      "Count the thirds: 6 thirds is two sets of 3 thirds.",
      "6 x 1/3 = 6/3 = 2.",
    ],
    wrongFeedback:
      "Every 3 thirds make a whole. 6 thirds is 2 sets of 3 thirds, so 6 x 1/3 = 2. (18 would be 6 x 3, which multiplies by the wrong number.)",
  },
  {
    n: 3, type: "short",
    question: "Eight fourths make how many wholes? (8 x 1/4 = ?)",
    answer: "2", accept: ["2 wholes", "two"],
    hints: [
      "Every 4 fourths make 1 whole.",
      "8 fourths is two sets of 4 fourths.",
      "8 x 1/4 = 2.",
    ],
    wrongFeedback:
      "Four fourths make one whole. 8 fourths is 2 sets of 4 fourths, so 8 x 1/4 = 2 wholes.",
  },
  {
    n: 4, type: "mc",
    question: "A baker has 3 whole pies. Each serving is 1/3 of a pie. How many servings can the baker make?",
    choices: ["9", "6", "3"],
    answer: "9",
    hints: [
      "Each whole pie gives 3 servings, because each serving is 1/3.",
      "There are 3 pies, and each makes 3 servings.",
      "3 x 3 = 9 servings.",
    ],
    wrongFeedback:
      "Each pie is cut into thirds, giving 3 servings per pie. With 3 pies, that is 3 x 3 = 9 servings. This is division: 3 wholes shared into groups of 1/3 gives 9 groups.",
  },
  {
    n: 5, type: "short",
    question: "Five jugs each hold 1/2 L of water. How many litres of water is that in total? (5 x 1/2 = ?)",
    answer: "2 1/2", accept: ["2.5", "5/2", "2 1/2 L", "2.5 L"],
    hints: [
      "Add the halves: 1/2 + 1/2 + 1/2 + 1/2 + 1/2.",
      "Every 2 halves make 1 whole litre. Four halves make 2 litres.",
      "Four halves make 2, and one half is left over: 2 1/2 L.",
    ],
    wrongFeedback:
      "5 halves: pair them up - 2 halves make 1 L, another 2 halves make 1 L, and 1 half remains. Total: 2 1/2 L. So 5 x 1/2 = 2 1/2.",
  },
  {
    n: 6, type: "mc",
    question: "What is 10 x 1/4?",
    choices: ["2 1/2", "4", "2"],
    answer: "2 1/2",
    hints: [
      "Every 4 fourths make 1 whole.",
      "8 fourths make 2 wholes. How many fourths are left?",
      "10 fourths = 8 fourths + 2 fourths = 2 + 1/2 = 2 1/2.",
    ],
    wrongFeedback:
      "Group the fourths: 4 fourths = 1, another 4 fourths = 1, leaving 2 fourths = 1/2. So 10 x 1/4 = 2 1/2.",
  },
  {
    n: 7, type: "short",
    question: "A cook cuts 4 whole oranges into fourths. How many fourth-pieces does the cook get?",
    answer: "16", accept: ["16 pieces", "sixteen"],
    hints: [
      "Each whole orange gives 4 fourths.",
      "There are 4 oranges, each giving 4 pieces.",
      "4 x 4 = 16 pieces.",
    ],
    wrongFeedback:
      "Each orange is cut into 4 fourths, and there are 4 oranges: 4 x 4 = 16 fourth-pieces.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A jug holds 2 L of lemonade. Each cup holds 1/4 L. How many cups can be filled from the jug?",
    answer: "8", accept: ["8 cups", "eight"],
    hints: [
      "Each litre fills 4 cups, because each cup is 1/4 L.",
      "There are 2 litres, and each gives 4 cups.",
      "2 x 4 = 8 cups.",
    ],
    wrongFeedback:
      "One litre makes 4 cups of 1/4 L. Two litres make 2 x 4 = 8 cups. This is division: 2 shared into groups of 1/4 gives 8 groups.",
  },
  {
    n: 9, type: "mc",
    question: "Which group of fraction pieces equals exactly 2 wholes?",
    choices: [
      "3 halves",
      "6 thirds",
      "5 fourths",
    ],
    answer: "6 thirds",
    hints: [
      "Work out each one: halves pair up, thirds group by 3, fourths group by 4.",
      "3 halves = 1 1/2 and 5 fourths = 1 1/4. Neither is 2.",
      "6 thirds = two sets of 3 thirds = 2 wholes.",
    ],
    wrongFeedback:
      "3 halves make 1 1/2 and 5 fourths make 1 1/4. But 6 thirds make two complete sets of 3 thirds, which is exactly 2 wholes.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Liam says: '8 x 1/4 = 32, because 8 x 4 = 32.' Is Liam correct?",
    choices: [
      "Yes, he is correct",
      "No - 8 fourths make 2 wholes, so 8 x 1/4 = 2",
    ],
    answer: "No - 8 fourths make 2 wholes, so 8 x 1/4 = 2",
    hints: [
      "Fourths are pieces smaller than 1. Can 8 small pieces make 32 wholes?",
      "Group the fourths: every 4 fourths make 1 whole.",
      "8 fourths = 2 sets of 4 fourths = 2, not 32.",
    ],
    wrongFeedback:
      "Liam multiplied by 4 instead of by 1/4. Fourths are small pieces: every 4 of them make just 1 whole, so 8 fourths make 2 wholes. 8 x 1/4 = 2.",
  },
];

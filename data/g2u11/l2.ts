// Lesson G2U11 L2 - transcribed from curriculum/content/G2U11-data-graphs.md
import type { PracticeItem } from "../u04";

export const G2U11L2_GOAL =
  "I can read tally marks, including a bundle of five.";

export const G2U11L2_VOCAB = [
  { term: "Tally marks", def: "short lines we make to record each answer as it comes in." },
  { term: "Table", def: "a chart with rows that organizes data so it is easy to read." },
  { term: "Count", def: "the number of answers in one row, written as a numeral." },
  { term: "Bundle of five", def: "five tally marks grouped together: four marks with one crossed over them, so a group of five can be counted at once." },
];

export const G2U11L2_TEACHING = {
  workedExample:
    "Our class tallied how we get to school. Walk: one bundle of five and 1 more mark. Step 1: Read the bundle first: one bundle = 5. Step 2: Count the extra marks: 1 more. Step 3: 5 + 1 = 6. Six students walk to school. Say it plainly: read a bundle as 5 all at once, then count the single marks.",
  selfExplanation: {
    prompt: "Why do we bundle tally marks in fives?",
    choices: [
      "Bundles are easy to count and easy to check — one bundle is always 5",
      "Five is a lucky number",
      "Bundles hide the marks so nobody can check them",
    ],
    answer: "Bundles are easy to count and easy to check — one bundle is always 5",
  },
  paired: "Read this tally: |||| |||| (two groups of four marks). How many? -> 8",
  faded:
    "\"One bundle of five and 4 more marks = 5 + 4 = ___.\" -> 9",
};

export const G2U11L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Read the tally: |||. How many is it?",
    answer: "3",
    hints: [
      "Are there any bundles, or only single marks?",
      "These are single marks. Count them slowly, pointing at each one.",
      "1, 2, ___ - the last number you say is the count.",
    ],
    wrongFeedback:
      "Count the single marks one by one: 1, 2, 3.",
  },
  {
    n: 2, type: "short",
    question: "Read the tally: one bundle of five and 2 more marks. How many is it?",
    answer: "7",
    hints: [
      "Read the bundle first. What is a bundle worth?",
      "A bundle is 5. Now count the marks after the bundle: 2 more.",
      "Add: 5 + 2 = ___.",
    ],
    wrongFeedback:
      "Start with the bundle: a bundle is 5. Then add the extra marks: 5 + 2.",
  },
  {
    n: 3, type: "mc",
    question: "Which tally shows 6?",
    choices: ["||||", "One bundle of five and 1 more mark", "||"],
    answer: "One bundle of five and 1 more mark",
    hints: [
      "Find the value of each choice first.",
      "The first choice is 4 single marks. The last choice is 2 single marks. The middle choice starts with a bundle.",
      "A bundle plus 1 more mark is 5 + 1 = ___. That is the tally that shows 6.",
    ],
    wrongFeedback:
      "The first choice shows 4 and the last choice shows 2. A bundle (5) plus 1 more mark makes 6.",
  },
  {
    n: 4, type: "short",
    question: "Read the tally: |||| ||. How many is it?",
    answer: "6",
    hints: [
      "Are there bundles here, or two groups of single marks?",
      "Count each group: the first group is 4, the second group is 2.",
      "Add the groups: 4 + 2 = ___.",
    ],
    wrongFeedback:
      "Count the marks in the two groups: 4 + 2. These are single marks, not bundles.",
  },
  {
    n: 5, type: "short",
    question: "For 10 days we tallied the weather. Sunny: one bundle of five. Cloudy: |||. Rainy: ||. How many days in all?",
    answer: "10 days", accept: ["10"],
    hints: [
      "Read the three tallies before you add.",
      "Sunny is a bundle: 5. Cloudy is 3. Rainy is 2.",
      "Now add: 5 + 3 + 2 = ___. It should match the 10 days.",
    ],
    wrongFeedback:
      "Read each tally first (5, 3, 2), then add: 5 + 3 + 2. The total should match the 10 days.",
  },
  {
    n: 6, type: "short",
    question: "Count the list: red, blue, red, green, blue, red. How many chose red?",
    answer: "3",
    hints: [
      "What word are you counting?",
      "Go through the list and touch each \"red\": red (1)... red (2)... red (3).",
      "You touched \"red\" ___ times.",
    ],
    wrongFeedback:
      "Go through the list slowly and mark each \"red\": there are three.",
  },
  {
    n: 7, type: "mc",
    question: "A table row says: Ball - tally |||| - count ___. What number goes in the count box?",
    choices: ["3", "4", "5"], answer: "4",
    hints: [
      "What must the count always match?",
      "The count must match the tally marks in the same row.",
      "Count ||||: 1, 2, 3, ___. Choose that number.",
    ],
    wrongFeedback:
      "The count must match the tally. Count the marks: |||| is 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo counts a bundle of five as 4. He reads \"one bundle and 3 more marks\" as 7. What is the right count?",
    answer: "Leo's mistake: a bundle counts as 5, not 4. Right count: 5 + 3 = 8.",
    accept: ["A bundle is 5, not 4; right count 8", "8"],
    hints: [
      "What did Leo think a bundle was worth?",
      "A bundle is 5 - four marks and one crossed over them - not 4.",
      "Redo his sum with 5: 5 + 3 = ___. That is the right count.",
    ],
    wrongFeedback:
      "A bundle is five marks grouped together - four straight marks and one crossed over them. Count it as 5.",
  },
  {
    n: 9, type: "short",
    question: "12 cars pass. Their colours: red, blue, red, green, blue, red, silver, blue, red, green, blue, red. How many cars are blue?",
    answer: "4 blue cars", accept: ["4"],
    hints: [
      "Which word are you counting this time?",
      "Scan the list and count only \"blue\": it appears after red, after green, after silver, and near the end.",
      "Count them: blue appears ___ times in the list of 12.",
    ],
    wrongFeedback:
      "Count only the word \"blue\" in the list. (Check: the whole list has 12 cars - red 5, blue 4, green 2, silver 1.)",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Finish this table. Apples: ||||. Oranges: one bundle of five. Grapes: |||. (a) What is the count for oranges? (b) How many fruits in all?",
    answer: "(a) 5 (b) 12 fruits",
    accept: ["5; 12", "5 and 12 fruits", "5. 12"],
    hints: [
      "Do (a) first: what is one bundle worth as a count?",
      "(a) A bundle of five is the count 5. (b) Now the row counts are 4, 5, 3.",
      "Add them: 4 + 5 = 9, then 9 + 3 = ___. Write both answers.",
    ],
    wrongFeedback:
      "(a) A bundle of five has count 5. (b) The counts are 4, 5, and 3. Add them all.",
  },
];

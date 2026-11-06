// Lesson G2U04 L3 - transcribed from curriculum/content/G2U04-comparing-ordering.md
import type { PracticeItem } from "../u04";

export const G2U04L3_GOAL =
  "I can use the < and > signs to show which number is greater or less.";

export const G2U04L3_VOCAB = [
  { term: "Greater than sign (>)", def: "the sign that means \"is greater than.\" Its open side faces the greater number." },
  { term: "Less than sign (<)", def: "the sign that means \"is less than.\" Its point faces the number that is less." },
  { term: "Sign sentence", def: "a comparison written with a sign, like 8 < 13, read in words." },
];

export const G2U04L3_TEACHING = {
  workedExample:
    "Write a sign sentence for 7 and 4. Step 1: Compare first, sign second: 7 is greater than 4. Step 2: The > sign opens wide toward the greater number and points at the number that is less. Step 3: 7 > 4, read aloud: \"7 is greater than 4.\"",
  selfExplanation: {
    prompt: "In 9 > 5, why does the open side face 9?",
    choices: [
      "The open side faces the greater number",
      "The open side faces the first number",
      "The open side faces 9 because 9 is written bigger",
    ],
    answer: "The open side faces the greater number",
  },
  paired: "Write the sign: 12 ___ 8. -> > (12 is greater than 8).",
  faded:
    "\"The sign in 15 ___ 9 opens toward 15, so the sign is ___.\" -> >",
};

export const G2U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the missing sign: 8 ___ 13.",
    answer: "<",
    hints: [
      "First compare the numbers in words.",
      "8 is less than 13, so the point must face 8.",
      "The sign that points at 8 and opens to 13 is ___.",
    ],
    wrongFeedback: "If you chose >, its open side would face 8 - but 8 is the number that is less.",
  },
  {
    n: 2, type: "mc",
    question: "Which sentence is true?",
    choices: ["25 > 19", "25 < 19", "19 > 25"], answer: "25 > 19",
    hints: [
      "Compare in words first: 25 against 19.",
      "25 is greater, so the open side must face 25.",
      "The sentence with the open side on 25 is choice ___.",
    ],
    wrongFeedback: "Say the comparison in words first, then match the sign to your sentence.",
  },
  {
    n: 3, type: "short",
    question: "Write the missing sign: 46 ___ 32.",
    answer: ">",
    hints: [
      "Compare the tens: 4 tens against 3 tens.",
      "46 is greater, so the open side faces 46.",
      "The sign that opens toward 46 is ___.",
    ],
    wrongFeedback: "The open side always greets the greater number. Here that number is 46.",
  },
  {
    n: 4, type: "short",
    question: "Read this sign sentence: 17 < 21. Which number is less?",
    answer: "17",
    hints: [
      "Which way does the point of the sign face?",
      "The point faces the number that is less.",
      "The point faces ___.",
    ],
    wrongFeedback: "Do not read left to right and guess. Follow the point: it names the number that is less.",
  },
  {
    n: 5, type: "short",
    question: "Kai has 34 marbles and Zoe has 43. Write the sign: 34 ___ 43.",
    answer: "<",
    hints: [
      "Compare the marble counts, tens first.",
      "3 tens is less than 4 tens, so 34 is less than 43.",
      "The sign points at the lesser count: ___.",
    ],
    wrongFeedback: "Kai's 34 ends in 4 and Zoe's 43 ends in 3, but the tens decide: 34 is less.",
  },
  {
    n: 6, type: "mc",
    question: "Which sentence matches \"58 is less than 85\"?",
    choices: ["58 > 85", "58 < 85", "85 < 58"], answer: "58 < 85",
    hints: [
      "In the words, which number is less?",
      "58 is less, so the point faces 58.",
      "The sentence with the point on 58 is choice ___.",
    ],
    wrongFeedback: "Match the sentence word by word: '58 is less than 85' keeps 58 on the left with the point on it.",
  },
  {
    n: 7, type: "short",
    question: "Write the missing sign: 120 ___ 102.",
    answer: ">",
    hints: [
      "Compare place by place: hundreds first.",
      "Hundreds tie at 1; tens: 2 against 0.",
      "120 is greater, so the sign is ___.",
    ],
    wrongFeedback: "The ones suggest nothing here. After the hundreds tie, the tens make 120 greater.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben writes 9 > 14. He says: \"The sign opens to 9, so 9 is greater.\" Is Ben right?",
    answer: "No, 9 < 14",
    accept: [
      "No. 14 is greater than 9, so the sign must open toward 14. The correct sentence is 9 < 14.",
      "9 < 14",
    ],
    hints: [
      "Compare the numbers in words, without the sign: 9 against 14.",
      "14 is greater, so the open side belongs on 14's side.",
      "Ben's sign opens toward 9, but 9 is ___, so Ben is not right.",
    ],
    wrongFeedback: "The sign cannot make a number greater. Compare first; the sign only reports the result.",
  },
  {
    n: 9, type: "short",
    question: "One tank holds 67 fish. Another holds 76 fish. Write the sign: 67 ___ 76.",
    answer: "<",
    hints: [
      "Compare the two counts, tens first.",
      "6 tens is less than 7 tens.",
      "The point faces the lesser count, 67, so the sign is ___.",
    ],
    wrongFeedback: "67 has the bigger ones digit, but tens rule: 67 is less than 76.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the sign: 245 ___ 254.",
    answer: "<", accept: ["245 is less than 254"],
    hints: [
      "Compare from the hundreds: do they tie?",
      "Hundreds tie; check the tens: 4 against 5.",
      "245 is less, so the point faces 245 and the sign is ___.",
    ],
    wrongFeedback: "Place by place: hundreds tie, tens decide. 4 tens is less than 5 tens.",
  },
];

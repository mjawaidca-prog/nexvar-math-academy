// Lesson USG5U02 L2 - CCSS 5.OA.A.2: interpret expressions without evaluating
import type { PracticeItem } from "../u04";
import type { USG5U02LessonData } from "./index";

export const USG5U02L2_GOAL =
  "I can interpret a numerical expression without evaluating it (5.OA.A.2): I can say that 3 x (18932 + 921) is three times as large as 18932 + 921, and compare expressions in words, without finding either value.";

export const USG5U02L2_VOCAB = [
  { term: "Interpret", def: "to say what an expression means - what it does to its parts - in words." },
  { term: "Times as large", def: "the comparison for a multiplier: 3 x (a sum) is 3 times as large as the sum itself." },
  { term: "Evaluate", def: "to work out the value of an expression. This lesson compares expressions WITHOUT evaluating them." },
  { term: "Parentheses", def: "the pair ( ) that groups numbers so that part is treated as one amount, like (18932 + 921)." },
];

export const USG5U02L2_TEACHING: USG5U02LessonData["teaching"] = {
  workedExample:
    "Interpret 3 x (18932 + 921) WITHOUT evaluating it. Do not add 18932 + 921 - you do not need its value. Step 1 (name the grouped part): the parentheses hold one amount, the sum 18932 + 921. Step 2 (name what happens to it): that whole amount is multiplied by 3. Step 3 (say it as a comparison): 3 x (18932 + 921) is three times as large as 18932 + 921. The multiplier outside the parentheses IS the comparison - that is the whole method. The same reading works at any size: 2 x (6 + 4) is two times as large as (6 + 4), and (6 + 4) by itself is the smaller expression, with no multiplier.",
  selfExplanation: {
    prompt: "To say how 5 x (300 + 40) compares with (300 + 40), what do you actually need to look at?",
    choices: [
      "The sum 300 + 40 = 340",
      "The multiplier outside the parentheses",
      "Both values, worked out in full first and then compared digit by digit",
    ],
    answer: "The multiplier outside the parentheses",
  },
  paired:
    "Compare 4 x (25 + 15) with (25 + 15), without evaluating. The grouped sum is multiplied by 4, so 4 x (25 + 15) is four times as large as (25 + 15). No addition was needed.",
  faded:
    "\"___ x (50 + 20) is six times as large as (50 + 20).\" The missing multiplier is the number that makes the comparison true. -> 6",
};

export const USG5U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Without evaluating: 2 x (6 + 4) is ___ as (6 + 4).",
    choices: ["the same size", "2 times as large", "2 more", "half as large"], answer: "2 times as large",
    hints: [
      "What is done to the grouped sum (6 + 4)?",
      "The whole sum is multiplied by the number outside the parentheses.",
      "That multiplier is the comparison.",
    ],
    wrongFeedback:
      "The whole sum is multiplied by 2, so the expression is 2 times as large as (6 + 4) - not 2 more. Multiplying by 2 doubles an amount; adding 2 would only grow it a little.",
  },
  {
    n: 2, type: "short",
    question: "Without evaluating: 4 x (15 + 9) is how many times as large as (15 + 9)?",
    answer: "4", accept: ["4 times as large", "4 times"],
    hints: [
      "You do not need the value of 15 + 9.",
      "Look at the multiplier outside the parentheses.",
      "That multiplier is your answer.",
    ],
    wrongFeedback:
      "The comparison is the multiplier outside the parentheses: the sum is multiplied by 4, so the expression is 4 times as large as (15 + 9). Adding 15 + 9 first (getting 24) answers a question nobody asked.",
  },
  {
    n: 3, type: "mc",
    question: "Without evaluating, which statement about 3 x (7 + 5) and (7 + 5) is true?",
    choices: [
      "They are equal",
      "3 x (7 + 5) is 3 more than (7 + 5)",
      "3 x (7 + 5) is 3 times as large as (7 + 5)",
      "(7 + 5) is 3 times as large as 3 x (7 + 5)",
    ],
    answer: "3 x (7 + 5) is 3 times as large as (7 + 5)",
    hints: [
      "Which expression has a multiplier outside the parentheses?",
      "That multiplier compares the two expressions directly.",
      "Multiplying a sum by 3 makes it 3 times as large, not 3 more.",
    ],
    wrongFeedback:
      "The sum (7 + 5) is multiplied by 3, so the first expression is 3 times as large as the sum. \"3 more\" would mean adding 3, which is a much smaller change.",
  },
  {
    n: 4, type: "short",
    question: "Without evaluating: 5 x (18932 + 921) is how many times as large as 18932 + 921?",
    answer: "5", accept: ["5 times as large", "5 times"],
    hints: [
      "The big numbers are a distraction - do not add them.",
      "The comparison lives outside the parentheses.",
      "Read the multiplier.",
    ],
    wrongFeedback:
      "No adding is needed: the sum 18932 + 921 is multiplied by 5, so the expression is 5 times as large as the sum. The size of the numbers inside changes nothing about the comparison.",
  },
  {
    n: 5, type: "mc",
    question: "Which words interpret 2 x (500 + 40) correctly?",
    choices: [
      "Add 2 and 500, then multiply by 40",
      "Double the sum of 500 and 40",
      "Multiply 500 by 40, then add 2",
      "The sum of 2, 500 and 40",
    ],
    answer: "Double the sum of 500 and 40",
    hints: [
      "What is grouped, and what is done to the group?",
      "The group is the sum of 500 and 40. It is multiplied by 2.",
      "Multiplying by 2 is doubling.",
    ],
    wrongFeedback:
      "The parentheses group the sum of 500 and 40, and the 2 outside doubles that whole sum: double the sum of 500 and 40. The other choices regroup the numbers into different calculations.",
  },
  {
    n: 6, type: "short",
    question: "True or false, without evaluating: (8 + 3) x 6 has the same value as 8 + 3.",
    answer: "False", accept: ["false", "No", "no"],
    hints: [
      "What is done to the sum (8 + 3) in the first expression?",
      "The sum is multiplied by 6.",
      "A sum multiplied by 6 cannot equal the sum itself.",
    ],
    wrongFeedback:
      "False. In (8 + 3) x 6 the whole sum is multiplied by 6, making it 6 times as large as 8 + 3 - so the two cannot have the same value.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression is 4 times as large as (12 + 8)?",
    choices: ["(12 + 8) + 4", "4 x (12 + 8)", "12 + 8 x 4", "4 + 12 + 8"], answer: "4 x (12 + 8)",
    hints: [
      "\"4 times as large\" means the whole sum is multiplied by 4.",
      "The sum must stay grouped so all of it is multiplied.",
      "Look for the 4 outside a pair of parentheses holding (12 + 8).",
    ],
    wrongFeedback:
      "Four times as large means multiply the whole grouped sum by 4: 4 x (12 + 8). Adding 4, in any of the other choices, makes the sum only 4 more - far less than 4 times as large.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"2 x (6 + 4) and (6 + 4) have the same value, because they use the same numbers.\" Find Priya's mistake: what is the value of 2 x (6 + 4)?",
    answer: "20", accept: ["20 dollars", "$20"],
    hints: [
      "Same numbers, but what extra operation does the first expression have?",
      "Work inside the parentheses first: 6 + 4 = 10.",
      "Now multiply that sum by 2.",
    ],
    wrongFeedback:
      "The numbers are the same but the operations are not: 2 x (6 + 4) = 2 x 10 = 20, while (6 + 4) alone is 10. The first expression is 2 times as large - Priya ignored the multiplier outside the parentheses.",
  },
  {
    n: 9, type: "mc",
    question: "Which words interpret 6 x (100 + 25) correctly?",
    choices: [
      "6 times the sum of 100 and 25",
      "The sum of 6, 100 and 25",
      "Add 6 and 100, then multiply by 25",
      "100 times the sum of 6 and 25",
    ],
    answer: "6 times the sum of 100 and 25",
    hints: [
      "What is grouped, and what is done to the group?",
      "The group is the sum of 100 and 25.",
      "The number outside the parentheses multiplies that whole sum.",
    ],
    wrongFeedback:
      "The parentheses hold the sum of 100 and 25, and the 6 outside multiplies that whole sum: 6 times the sum of 100 and 25. The other choices move the 6 inside a different calculation.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) What is the value of 3 x (7 + 5)? (b) What is the value of 7 + 5?",
    answer: "(a) 36 (b) 12", accept: ["36 and 12", "(a) 36. (b) 12"],
    hints: [
      "Work inside the parentheses first in both parts.",
      "(b) is the sum inside the parentheses. (a) multiplies that sum by 3.",
      "(a) 3 x 12. Compare the two values when you are done: one is 3 times the other.",
    ],
    wrongFeedback:
      "(b) 7 + 5 = 12. (a) 3 x (7 + 5) = 3 x 12 = 36. The values confirm the interpretation from this lesson: 36 is exactly 3 times as large as 12, matching the multiplier outside the parentheses.",
  },
];

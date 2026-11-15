// Lesson USG6U03 L1 - US G6 6.EE.B.8 writing inequalities for real-world constraints
import type { PracticeItem } from "../u04";
import type { USG6U03LessonData } from "./index";

export const USG6U03L1_GOAL =
  "I can write an inequality like x > c or x < c (including >= and <=) for a real-world constraint, and explain why such an inequality has infinitely many solutions.";

export const USG6U03L1_VOCAB = [
  { term: "Inequality", def: "a statement comparing two quantities with >, <, >= or <=, like x > 5." },
  { term: "Variable", def: "a letter that stands for an unknown quantity, like h for height in inches." },
  { term: "Solution of an inequality", def: "any value of the variable that makes the inequality true. An inequality usually has infinitely many solutions." },
  { term: "Constraint", def: "a real-world limit a quantity must obey, like a height requirement or a price limit." },
];

export const USG6U03L1_TEACHING: USG6U03LessonData["teaching"] = {
  workedExample:
    "A ride requires riders to be at least 48 inches tall. Let h be a rider's height in inches. 'At least 48' means 48 is allowed and anything taller is allowed, but nothing shorter: h >= 48. The >= symbol carries both parts: > (taller is fine) and = (exactly 48 is fine). Solutions: 48, 49, 52.5, 60 - in fact infinitely many heights work, because every number from 48 upward is a solution. That is the key difference from an equation like h = 48, which has exactly one solution. Words to watch: 'at least' and 'no less than' mean >=; 'at most' and 'no more than' mean <=; 'more than' means >; 'less than' or 'fewer than' means <.",
  selfExplanation: {
    prompt: "The phrase 'at least 48' is written with >= because...",
    choices: [
      "The symbol looks like an equals sign",
      "48 itself and every value above it are allowed",
      "At least always uses two symbols, and any pair of symbols would mean exactly the same thing here",
    ],
    answer: "48 itself and every value above it are allowed",
  },
  paired:
    "A movie ticket costs at most $12. Let p be the price in dollars. Write the inequality. -> 'At most 12' allows 12 and anything cheaper, so p <= 12. A $10 ticket and a $12 ticket are both solutions; a $13 ticket is not.",
  faded:
    "\"A team needs more than 20 points to win. Let s be the score. The inequality is s ___ 20, and two example solutions are ___ and ___.\" -> >; 21; 25 (any two numbers greater than 20)",
};

export const USG6U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "More than 12 students signed up. Let s be the number of students. Write the inequality.",
    answer: "s > 12", accept: ["s>12"],
    hints: [
      "'More than' means strictly greater - 12 itself is not enough.",
      "The variable s must be greater than the boundary number.",
      "Write s, then the symbol, then 12.",
    ],
    wrongFeedback:
      "More than 12 means s > 12: 13, 14 and 100 all work, but 12 itself does not. Using >= would wrongly include exactly 12 students.",
  },
  {
    n: 2, type: "short",
    question: "The temperature is below 32 degrees Fahrenheit. Let t be the temperature. Write the inequality.",
    answer: "t < 32", accept: ["t<32"],
    hints: [
      "'Below' means less than.",
      "The temperature t must sit under the boundary 32.",
      "Write t, then the symbol for less than, then 32.",
    ],
    wrongFeedback:
      "Below 32 means t < 32: values like 30 and 31.5 work, but 32 itself is not below 32. The inequality is t < 32.",
  },
  {
    n: 3, type: "mc",
    question: "Jada has at most $25 to spend. Let m be the amount she spends in dollars. Which inequality fits?",
    choices: ["m > 25", "m >= 25", "m < 25", "m <= 25"], answer: "m <= 25",
    hints: [
      "'At most' sets a ceiling: the amount can reach the limit but not pass it.",
      "Spending exactly $25 is allowed; spending $26 is not.",
      "Pick the symbol that includes the boundary and everything below it.",
    ],
    wrongFeedback:
      "At most $25 allows $25 and less: m <= 25. The symbol < 25 would wrongly exclude spending exactly $25, and the > symbols point the wrong way entirely.",
  },
  {
    n: 4, type: "short",
    question: "You must be at least 10 years old to join the club. Let a be your age in years. Write the inequality.",
    answer: "a >= 10", accept: ["a>=10", "a ≥ 10"],
    hints: [
      "'At least' includes the boundary itself.",
      "Age 10 is allowed, and so is every age above 10.",
      "Use the symbol that means greater than or equal to.",
    ],
    wrongFeedback:
      "At least 10 includes 10 itself, so a >= 10. Writing a > 10 would wrongly shut out a student who is exactly 10 years old.",
  },
  {
    n: 5, type: "short",
    question: "The speed limit is 30 miles per hour, so a car's speed must be no more than 30. Let s be the speed. Write the inequality.",
    answer: "s <= 30", accept: ["s<=30", "s ≤ 30"],
    hints: [
      "'No more than' is the same as 'at most' - a ceiling.",
      "Driving exactly 30 is legal; 31 is not.",
      "Use the symbol that includes the boundary and everything below.",
    ],
    wrongFeedback:
      "No more than 30 allows 30 and below: s <= 30. This is the same wording family as 'at most' from the paired problem - a ceiling always takes <=.",
  },
  {
    n: 6, type: "short",
    question: "Fewer than 5 tickets are left. Let t be the number of tickets left. Write the inequality.",
    answer: "t < 5", accept: ["t<5"],
    hints: [
      "'Fewer than' means strictly less - 5 itself is too many.",
      "Possible values are 4, 3, 2, 1 and 0.",
      "Write t with the less-than symbol and the boundary.",
    ],
    wrongFeedback:
      "Fewer than 5 means t < 5: the count can be 4 or less, but not 5. Using <= would include exactly 5 tickets, which contradicts 'fewer than'.",
  },
  {
    n: 7, type: "mc",
    question: "How many solutions does the inequality x > 7 have?",
    choices: ["Exactly one: 7", "Exactly seven", "Infinitely many", "None"], answer: "Infinitely many",
    hints: [
      "List a few solutions: 8 works, 9 works, 7.5 works, 100 works.",
      "Between any two solutions there is always another number.",
      "The solution set never runs out - what is that called?",
    ],
    wrongFeedback:
      "Every number greater than 7 is a solution - 8, 7.5, 7.1, 100, and infinitely many more. Unlike an equation, an inequality like this has infinitely many solutions; 7 itself is not one of them.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam writes 'a player must score at least 15 points' as x < 15. Find Sam's mistake: write the correct inequality.",
    answer: "x >= 15", accept: ["x>=15", "x ≥ 15"],
    hints: [
      "'At least' includes the boundary and everything above it. Sam's symbol points below it.",
      "Scoring exactly 15 must count as meeting the requirement.",
      "Use the greater-than-or-equal symbol with 15.",
    ],
    wrongFeedback:
      "At least 15 means 15 and above: x >= 15. Sam's x < 15 describes the opposite group - everyone who did NOT reach 15 points.",
  },
  {
    n: 9, type: "short",
    question: "A bag must weigh more than 20 pounds to ship at this rate. Let w be the weight in pounds. Write the inequality.",
    answer: "w > 20", accept: ["w>20"],
    hints: [
      "'More than' is strict: exactly 20 does not qualify.",
      "Weights like 20.5 and 25 qualify.",
      "Write w, the greater-than symbol, and 20.",
    ],
    wrongFeedback:
      "More than 20 pounds means w > 20. A bag of exactly 20 pounds does not weigh more than 20, so >= would wrongly include it.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) An elevator holds at most 8 people. Let n be the number of people. Write the inequality. (b) A game requires more than 100 points. Let s be the score. Write the inequality.",
    answer: "(a) n <= 8 (b) s > 100", accept: ["n <= 8; s > 100", "(a) n<=8. (b) s>100"],
    hints: [
      "(a) 'At most' is a ceiling that includes the boundary. (b) 'More than' is strict.",
      "(a) Use <= with 8. (b) Use > with 100.",
      "Check each boundary: is exactly 8 allowed? Is exactly 100 enough?",
    ],
    wrongFeedback:
      "(a) At most 8 includes 8 itself: n <= 8. (b) More than 100 excludes 100 itself: s > 100. The two phrases differ exactly at the boundary, and the symbols must show that.",
  },
];

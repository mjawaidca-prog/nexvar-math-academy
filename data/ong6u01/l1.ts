// Lesson ONG6U01 L1 - ON G6 C3.1 "solve problems and create computational
// representations of mathematical situations by writing and executing efficient
// code, including code that involves conditional statements and other control structures"
import type { PracticeItem } from "../u04";
import type { ONG6U01LessonData } from "./index";

export const ONG6U01L1_GOAL =
  "I can write efficient code using repeat blocks and if statements, and trace it to predict the outcome.";

export const ONG6U01L1_VOCAB = [
  { term: "Efficient code", def: "code that gets the same outcome with fewer steps or blocks, so it is shorter and easier to change." },
  { term: "Conditional statement", def: "an if statement: code that runs only when its condition is true." },
  { term: "Repeat block", def: "a control structure that runs the same steps a set number of times." },
  { term: "Variable", def: "a named value that can change as code runs, like total or score." },
];

export const ONG6U01L1_TEACHING: ONG6U01LessonData["teaching"] = {
  workedExample:
    "Problem: a game in Toronto awards 5 points on each of 4 levels. Slow code: set total to 0, then write 'add 5 to total' four separate times - 5 blocks after the set. Efficient code: set total to 0. repeat 4 times: add 5 to total. Trace the efficient code: total goes 0, 5, 10, 15, 20, so the final total is 20 - the same outcome as the slow code, reached with fewer blocks. Then add a condition: if total >= 20 then: display 'Champion!'. 20 >= 20 is true, so the code displays 'Champion!'. A repeat is efficient because one block does the work of many, and changing the repeat count changes every repetition at once.",
  selfExplanation: {
    prompt: "Why is the repeat version of the worked example more efficient than writing 'add 5' four times?",
    choices: [
      "Because it gives a bigger total than the slow code, which is what efficient means",
      "Because repeat blocks run faster on every computer than separate lines do",
      "Because one repeat block does the work of four add blocks, with the same outcome",
    ],
    answer: "Because one repeat block does the work of four add blocks, with the same outcome",
  },
  paired:
    "Efficient code: set score to 0. repeat 3 times: add 8 to score. if score > 20 then: display 'Pro'. -> Score: 0, 8, 16, 24. 24 > 20 is true, so the code displays 'Pro' and score ends at 24.",
  faded:
    "Efficient code: set total to 0. repeat 5 times: add 4 to total. if total = 20 then: display 'Exact!'. The total ends at ___, and the code displays ___. -> 20; Exact!",
};

export const ONG6U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A program must add 8 to a total six times. Which code is the most efficient way to do exactly that?",
    choices: [
      "repeat 6 times: add 8 to total",
      "Write 'add 8 to total' on six separate lines",
      "repeat 8 times: add 6 to total",
      "repeat 48 times: add 1 to total",
    ],
    answer: "repeat 6 times: add 8 to total",
    hints: ["Efficient code uses the fewest blocks for the same job.", "The job is: add 8, six times - match the add value and the count.", "repeat 6 times: add 8 matches the job in one block."],
    wrongFeedback: "The job is to add 8 six times. 'repeat 6 times: add 8' does exactly that in one block. Six separate lines work but are not efficient, repeat 8 of +6 runs more times, and repeat 48 of +1 runs far more times.",
  },
  {
    n: 2, type: "short",
    question: "Code: set total to 2. repeat 6 times: add 3 to total. What is the final value of total?",
    answer: "20", accept: ["twenty"],
    hints: ["The repeat adds 3 six times: 6 x 3.", "6 x 3 = 18, then add the starting value.", "2 + 18 = 20."],
    wrongFeedback: "The repeat contributes 6 x 3 = 18, and the starting value was 2: 2 + 18 = 20. Do not forget the starting value.",
  },
  {
    n: 3, type: "mc",
    question: "Code: set mark to 74. if mark >= 75 then: display 'Honours'. else: display 'Keep going'. What does the code display? (>= means 'greater than or equal to'.)",
    choices: ["Honours", "Keep going", "Both messages", "Nothing"],
    answer: "Keep going",
    hints: ["Check the condition: is 74 >= 75?", "74 is one less than 75, so the condition is false.", "A false condition runs the else part."],
    wrongFeedback: "mark is 74, and 74 >= 75 is false because 74 < 75. A false condition runs the else part, so the code displays 'Keep going'.",
  },
  {
    n: 4, type: "short",
    question: "Code: set total to 0. repeat 3 times: add 4 to total, then add 2 to total. What is the final value of total?",
    answer: "18", accept: ["eighteen"],
    hints: ["Each repeat adds two amounts. How much per repeat?", "Each repeat adds 4 + 2 = 6.", "3 repeats x 6 = 18."],
    wrongFeedback: "Each repeat adds 4 and then 2, which is 6 per repeat. Over 3 repeats: 3 x 6 = 18. The final total is 18.",
  },
  {
    n: 5, type: "mc",
    question: "A student wants code that adds 10 to a score exactly 3 times. The student writes: repeat 10 times: add 3 to score. What is wrong with this code?",
    choices: [
      "Nothing - it adds 10 three times",
      "It adds 3 ten times - the repeat count and the add value are swapped",
      "It needs an if statement before it can add",
      "The variable name score is not allowed",
    ],
    answer: "It adds 3 ten times - the repeat count and the add value are swapped",
    hints: ["In 'repeat A times: add B', which number is the count and which is added?", "A is how many times; B is how much is added.", "repeat 10 times: add 3 adds 3, ten times - swapped."],
    wrongFeedback: "In a repeat block, the first number is the count and the add value is what gets added. 'repeat 10 times: add 3' adds 3 ten times (total +30 by a different route). To add 10 exactly 3 times, the code must be 'repeat 3 times: add 10'.",
  },
  {
    n: 6, type: "short",
    question: "Code: set steps to 0. repeat 4 times: add 250 to steps. A fit tracker in Ottawa uses this for 4 walks. What is the final value of steps?",
    answer: "1000", accept: ["1,000", "one thousand"],
    hints: ["Multiply the add value by the repeat count.", "4 x 250.", "4 x 250 = 1000."],
    wrongFeedback: "Each of the 4 repeats adds 250 steps: 4 x 250 = 1000. The final value of steps is 1000.",
  },
  {
    n: 7, type: "mc",
    question: "Why is 'repeat 5 times: add 6 to total' more efficient than writing 'add 6 to total' on five separate lines?",
    choices: [
      "It gives a different, larger total",
      "It uses fewer blocks for the same outcome, and one change to the count updates every repetition",
      "It runs without a variable",
      "It skips some of the additions",
    ],
    answer: "It uses fewer blocks for the same outcome, and one change to the count updates every repetition",
    hints: ["Compare the outcomes first: do both give the same total?", "Both give 5 x 6 = 30. So the difference is not the outcome.", "Same outcome, fewer blocks - that is efficiency."],
    wrongFeedback: "Both versions give the same total, 30 - efficiency is not about a different outcome. The repeat version uses one block instead of five, and changing its count once updates every repetition. That is what makes it more efficient.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Code: set total to 1. repeat 4 times: add 5 to total. if total > 20 then: subtract 1 from total. What is the final value of total?",
    answer: "20", accept: ["twenty"],
    hints: ["Finish the repeat first, starting from 1.", "1 + 4 x 5 = 21. Then check: is 21 > 20?", "21 > 20 is true, so subtract 1: 21 - 1 = 20."],
    wrongFeedback: "Repeat first: 1 + 5 + 5 + 5 + 5 = 21. Then the condition: 21 > 20 is true, so subtract 1. Final total: 21 - 1 = 20.",
  },
  {
    n: 9, type: "short",
    question: "Code: set price to 40. if price >= 50 then: display 'Free delivery'. else: display 'Delivery fee applies'. What does the code display?",
    answer: "Delivery fee applies", accept: ["delivery fee applies"],
    hints: ["Check the condition with price = 40: is 40 >= 50?", "40 >= 50 is false.", "A false condition runs the else part."],
    wrongFeedback: "price is 40, and 40 >= 50 is false, so the else part runs and the code displays 'Delivery fee applies'. Free delivery needs a price of 50 or more.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Writing 'add 6 to total' on five separate lines and writing 'repeat 5 times: add 6 to total' give the same final total, but the repeat version is more efficient.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Check the totals first: 6 added five times, both ways.", "Both give 30. Then compare the number of blocks.", "Same outcome, fewer blocks in the repeat version - true."],
    wrongFeedback: "Both versions add 6 five times, so both give a total of 30 - the same outcome. The repeat version does it with one block instead of five lines, so it is more efficient. The statement is true.",
  },
];

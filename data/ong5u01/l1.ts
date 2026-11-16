// Lesson ONG5U01 L1 - ON G5 C3.1 "solve problems and create computational
// representations of mathematical situations by writing and executing code,
// including code that involves conditional statements and other control structures"
import type { PracticeItem } from "../u04";
import type { ONG5U01LessonData } from "./index";

export const ONG5U01L1_GOAL =
  "I can write and trace code that uses repeat blocks and if statements to solve a problem.";

export const ONG5U01L1_VOCAB = [
  { term: "Conditional statement", def: "an if statement: code that runs only when its condition is true. Example: if score > 10 then display a star." },
  { term: "Repeat block", def: "a control structure that runs the same steps a set number of times, instead of writing them out again and again." },
  { term: "Variable", def: "a named value that can change as code runs, like score or total." },
  { term: "Trace", def: "to follow code step by step, keeping track of each value, to predict what it will do." },
];

export const ONG5U01L1_TEACHING: ONG5U01LessonData["teaching"] = {
  workedExample:
    "Code: set score to 0. repeat 3 times: add 10 to score. if score > 25 then: display 'Bonus!'. Trace it step by step. Start: score = 0. After repeat 1: score = 10. After repeat 2: score = 20. After repeat 3: score = 30. Now check the condition: is 30 > 25? Yes, so the code displays 'Bonus!' and the final score is 30. Tracing works because repeat and if follow exact rules: the repeat runs its steps exactly 3 times, and the if runs only when its condition is true.",
  selfExplanation: {
    prompt: "In the worked example, why does the code display 'Bonus!'?",
    choices: [
      "Because the repeat block always displays a message when it finishes running",
      "Because the final score, 30, makes the condition score > 25 true",
      "Because the starting score was 0",
    ],
    answer: "Because the final score, 30, makes the condition score > 25 true",
  },
  paired:
    "Code: set points to 0. repeat 4 times: add 5 to points. if points > 15 then: display 'Star'. -> Points: 0, 5, 10, 15, 20. 20 > 15 is true, so the code displays 'Star' and points ends at 20.",
  faded:
    "Code: set total to 0. repeat 2 times: add 7 to total. if total = 14 then: display 'Exact!'. The total ends at ___, and the code displays ___. -> 14; Exact!",
};

export const ONG5U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code: set score to 0. repeat 3 times: add 4 to score. What is the final value of score?",
    choices: ["7", "12", "4", "3"],
    answer: "12",
    hints: ["How many times does the repeat run, and what is added each time?", "Trace it: 0, then add 4 three times.", "4 + 4 + 4 = 12."],
    wrongFeedback: "The repeat runs 3 times and adds 4 each time: 0 + 4 + 4 + 4 = 12. The answer is not the number added (4) or the number of repeats (3) on its own.",
  },
  {
    n: 2, type: "short",
    question: "Code: set x to 8. if x > 5 then: display 'Big'. else: display 'Small'. What does the code display?",
    answer: "Big", accept: ["big"],
    hints: ["First check the condition: is 8 > 5?", "The condition is true, so the 'then' part runs.", "8 > 5 is true, so the code displays Big."],
    wrongFeedback: "Check the condition first: x is 8, and 8 > 5 is true. When the condition is true, the then part runs, so the code displays 'Big'. The else part runs only when the condition is false.",
  },
  {
    n: 3, type: "mc",
    question: "A sprite in Ottawa must draw a square: move forward 1 step, then turn right, over and over. Which code draws the square?",
    choices: [
      "repeat 4 times: move forward 1 step, turn right",
      "repeat 2 times: move forward 1 step, turn right",
      "move forward 4 steps, turn right 4 times",
      "repeat 4 times: move forward 1 step",
    ],
    answer: "repeat 4 times: move forward 1 step, turn right",
    hints: ["A square has 4 equal sides and 4 corners.", "Each side needs one move and one turn, in that order.", "4 sides means the move-and-turn pair must repeat 4 times."],
    wrongFeedback: "A square has 4 sides, and each side is drawn by moving then turning. So the pair 'move forward 1 step, turn right' must repeat 4 times. Repeating 2 times draws only half a square, and moving 4 steps first draws one long side.",
  },
  {
    n: 4, type: "short",
    question: "Code: set count to 0. repeat 5 times: add 1 to count. What is the final value of count?",
    answer: "5", accept: ["five"],
    hints: ["Start at 0 and add 1 each time the repeat runs.", "The repeat runs 5 times.", "0 + 1 + 1 + 1 + 1 + 1 = 5."],
    wrongFeedback: "Count goes up by 1 on each of the 5 repeats: 0, 1, 2, 3, 4, 5. The final value of count is 5.",
  },
  {
    n: 5, type: "mc",
    question: "Code: set n to 6. if n < 10 then: display 'Low'. else: display 'High'. What does the code display?",
    choices: ["High", "Low", "Both Low and High", "Nothing"],
    answer: "Low",
    hints: ["Check the condition with n = 6: is 6 < 10?", "6 < 10 is true, so the then part runs.", "A true condition runs the then part: Low."],
    wrongFeedback: "n is 6, and 6 < 10 is true, so the then part runs and the code displays 'Low'. An if-else runs exactly one of its two parts, never both.",
  },
  {
    n: 6, type: "short",
    question: "Code: set total to 3. repeat 2 times: add 9 to total. What is the final value of total?",
    answer: "21", accept: ["twenty-one", "twenty one"],
    hints: ["Start from the starting value, not from 0.", "Add 9 twice, starting at 3.", "3 + 9 + 9 = 21."],
    wrongFeedback: "Start at 3, then add 9 on each of the 2 repeats: 3 + 9 = 12, then 12 + 9 = 21. The final total is 21.",
  },
  {
    n: 7, type: "mc",
    question: "Code: set laps to 0. repeat 6 times: add 1 to laps. A student runs it and says laps ends at 5. What is wrong?",
    choices: [
      "Nothing - 5 is correct",
      "The repeat runs 6 times, so laps ends at 6, not 5",
      "The code needs an if statement to count",
      "The starting value should have been 6",
    ],
    answer: "The repeat runs 6 times, so laps ends at 6, not 5",
    hints: ["Count the repeats: how many times is 1 added?", "Starting at 0, adding 1 six times gives 6.", "6 repeats of +1 from 0 ends at 6."],
    wrongFeedback: "Trace it: laps goes 0, 1, 2, 3, 4, 5, 6 - one step for each of the 6 repeats. So laps ends at 6. Counting with a repeat does not need an if statement.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Code: set total to 0. repeat 4 times: add 6 to total. if total > 20 then: add 1 to total. What is the final value of total?",
    answer: "25", accept: ["twenty-five", "twenty five"],
    hints: ["First finish the repeat, then check the if condition.", "The repeat gives 4 x 6 = 24. Is 24 > 20?", "24 > 20 is true, so add 1 more: 24 + 1 = 25."],
    wrongFeedback: "Step 1: the repeat adds 6 four times, so total = 24. Step 2: 24 > 20 is true, so the if adds 1 more. Final total: 24 + 1 = 25.",
  },
  {
    n: 9, type: "mc",
    question: "A weather app in Hamilton should display 'Freezing' when the temperature is below 0. Which condition does that?",
    choices: [
      "if temperature > 0 then: display 'Freezing'",
      "if temperature < 0 then: display 'Freezing'",
      "if temperature = 10 then: display 'Freezing'",
      "repeat temperature times: display 'Freezing'",
    ],
    answer: "if temperature < 0 then: display 'Freezing'",
    hints: ["'Below 0' means less than 0. Which symbol means less than?", "The message must appear only for below-zero temperatures.", "Below 0 is temperature < 0."],
    wrongFeedback: "'Below 0' means the temperature is less than 0, written temperature < 0. The > 0 condition would show 'Freezing' on warm days, which is the opposite of what the app needs.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Code: set score to 0. repeat 3 times: add 5 to score. This code ends with score equal to 20.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["Trace the code before you judge the claim.", "Add 5 three times, starting from 0.", "5 + 5 + 5 = 15, not 20."],
    wrongFeedback: "Trace the code: score goes 0, 5, 10, 15. The code ends with score = 15, not 20, so the statement is false.",
  },
];

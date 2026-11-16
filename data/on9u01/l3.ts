// Lesson ON9U01 L3 - ON G9 C2.3: read code to predict its outcome, and alter
// code to adjust constraints, parameters, and outcomes to represent a
// similar or new mathematical situation.
import type { PracticeItem } from "../u04";
import type { ON9U01LessonData } from "./index";

export const ON9U01L3_GOAL =
  "I can predict the outcome of given code, and choose the one change to a parameter or constraint that produces a stated new outcome.";

export const ON9U01L3_VOCAB = [
  { term: "Predict", def: "to work out what code will output by tracing its steps before it runs." },
  { term: "Constraint", def: "a limit or condition in code, like if x <= 100, that restricts which values or branches are allowed." },
  { term: "Trace", def: "to follow code line by line, keeping track of each variable's current value." },
  { term: "Alter", def: "to change one part of working code - a parameter, a value, or a constraint - so it represents a new situation." },
];

export const ON9U01L3_TEACHING: ON9U01LessonData["teaching"] = {
  workedExample:
    "Original code for the perimeter of a square:\n  set side = 5\n  set perimeter = 4 * side\n  print perimeter\nTrace it: side is 5, so perimeter = 4 x 5 = 20. The code prints 20. Now alter it for a new situation: a square garden in Ottawa has side 9 m. Change only the parameter: set side = 9. Trace again: perimeter = 4 x 9 = 36. Changing just the input value works because the relationship - perimeter is 4 times the side - stays the same; only the situation's number changed.",
  selfExplanation: {
    prompt: "In the worked example, why was changing only the side value enough to represent the new garden?",
    choices: [
      "Because print steps ignore stored values and always print the first result again",
      "The formula relating perimeter to side did not change - only the input did",
      "Because 9 is larger than 5, and larger inputs never need a new formula",
    ],
    answer: "The formula relating perimeter to side did not change - only the input did",
  },
  paired:
    "Code: set side = 6; set area = side * side; print area. Predict the output, then say what the output becomes if side is altered to 10. -> 36; with side = 10 the area becomes 100 - the formula side x side is unchanged.",
  faded:
    "Code: set n = 4; set result = 3 * n + 1; print result. The printed value is 13. If n is altered to 7, the printed value becomes ___. -> 22",
};

export const ON9U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Code:\n  set v = 9\n  set v = v - 4\n  set v = v * 3\n  print v\nWhat value is printed?",
    answer: "15", accept: ["15.0"],
    hints: [
      "Trace v after each reassignment.",
      "v becomes 9 - 4 = 5 after the second line.",
      "Then v = 5 x 3 = 15.",
    ],
    wrongFeedback:
      "Trace in order: v = 9, then v = 9 - 4 = 5, then v = 5 x 3 = 15.",
  },
  {
    n: 2, type: "mc",
    question: "Code:\n  set price = 40\n  set sale = price * 0.75\n  print sale\nThe shop in Thunder Bay now wants the sale price to be 20 instead. Which single change does that?",
    choices: [
      "Change price * 0.75 to price * 0.50",
      "Change price = 40 to price = 75",
      "Change print sale to print price",
    ],
    answer: "Change price * 0.75 to price * 0.50",
    hints: [
      "20 is what fraction of the original price 40?",
      "20 / 40 = 0.50, so the multiplier must become 0.50.",
      "Changing the stored price to 75 would give a sale price of 56.25, not 20.",
    ],
    wrongFeedback:
      "The target is 20 out of 40, which is a multiplier of 0.50. Changing the multiplier to 0.50 gives sale = 40 x 0.50 = 20. The other changes give different values.",
  },
  {
    n: 3, type: "short",
    question: "Code:\n  set count = 0\n  repeat 5 times:\n    count = count + 2\n  print count\nWhat value is printed?",
    answer: "10", accept: ["10.0"],
    hints: [
      "Count how many times the adding line runs.",
      "Each repeat adds 2, and there are 5 repeats.",
      "count = 5 x 2 = 10.",
    ],
    wrongFeedback:
      "The loop body runs 5 times and adds 2 each time: count = 0 + 2 + 2 + 2 + 2 + 2 = 10.",
  },
  {
    n: 4, type: "mc",
    question: "Code:\n  set mark = 74\n  if mark >= 80: print Honours\n  else: print Regular\nThe school lowers the honours threshold so that a mark of 74 earns Honours. Which single change does that?",
    choices: [
      "Change print Honours to print Regular",
      "Change mark = 74 to mark = 80 only",
      "Change the condition mark >= 80 to mark >= 74",
    ],
    answer: "Change the condition mark >= 80 to mark >= 74",
    hints: [
      "The threshold lives in the condition, not in the stored mark.",
      "Altering a constraint means editing the inequality itself.",
      "With mark >= 74, the stored mark 74 makes the condition true.",
    ],
    wrongFeedback:
      "The constraint is the inequality in the if line. Changing it to mark >= 74 makes 74 qualify, while the student's actual mark stays 74. Editing the stored mark would misrepresent the student's result.",
  },
  {
    n: 5, type: "short",
    question: "Code:\n  set total = 100\n  if total > 80: set total = total - 20\n  print total\nWhat value is printed?",
    answer: "80", accept: ["80.0"],
    hints: [
      "First test the condition with total = 100.",
      "100 > 80 is true, so the subtraction line runs.",
      "total = 100 - 20 = 80.",
    ],
    wrongFeedback:
      "The condition 100 > 80 is true, so total is reduced: 100 - 20 = 80, and 80 is printed.",
  },
  {
    n: 6, type: "mc",
    question: "Code is meant to print the area of a rectangle with length 12 and width 5, but it prints 34:\n  set length = 12\n  set width = 5\n  set area = 2 * (length + width)\n  print area\nWhat is the one error?",
    choices: [
      "The formula computes perimeter, not area - area should be length * width",
      "The values 12 and 5 are in the wrong order",
      "The print line should come first",
    ],
    answer: "The formula computes perimeter, not area - area should be length * width",
    hints: [
      "Check what 2 x (12 + 5) actually calculates.",
      "2 x (length + width) is the perimeter formula, and it gives 34.",
      "Area needs the two dimensions multiplied: 12 x 5 = 60.",
    ],
    wrongFeedback:
      "2 x (length + width) is the perimeter formula, which is why the code prints 34. The fix is the formula itself: area = length x width = 60. The order of 12 and 5 does not matter for either formula.",
  },
  {
    n: 7, type: "short",
    question: "A sub-program is defined as: cost(hours) returns 25 * hours. A program calls cost(4). The hourly rate then rises to $30. After the sub-program is altered for the new rate, what does cost(4) return?",
    answer: "120", accept: ["120 dollars", "$120", "120.0"],
    hints: [
      "Altering the rate changes the multiplier inside the sub-program.",
      "The new sub-program returns 30 x hours.",
      "cost(4) = 30 x 4 = 120.",
    ],
    wrongFeedback:
      "With the rate altered to 30, cost(4) = 30 x 4 = 120. The hours parameter stays 4; only the rate changed.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Code:\n  set budget = 50\n  set spent = 35\n  set left = budget - spent\n  if left >= 20: print Enough left\n  else: print Not enough left\nIs the printed message Enough left or Not enough left?",
    choices: ["Enough left", "Not enough left"],
    answer: "Not enough left",
    hints: [
      "Compute left before testing the condition.",
      "left = 50 - 35 = 15.",
      "15 >= 20 is false, so the else message is printed.",
    ],
    wrongFeedback:
      "left = 50 - 35 = 15. The condition 15 >= 20 is false, so the else branch prints Not enough left.",
  },
  {
    n: 9, type: "short",
    question: "Code:\n  set s = 3\n  repeat 4 times:\n    s = s + s\n  print s\nWhat value is printed?",
    answer: "48", accept: ["48.0"],
    hints: [
      "Each repeat doubles the current value of s.",
      "Trace: s goes 3, 6, 12, and then two more doublings.",
      "3 -> 6 -> 12 -> 24 -> 48.",
    ],
    wrongFeedback:
      "s = s + s doubles s each repeat. Four doublings: 3, 6, 12, 24, 48. The code prints 48.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Code:\n  set base = 20\n  set height = 6\n  set area = base * height / 2\n  print area\nThe code is altered by changing only height to 10. What value is printed after the change?",
    answer: "100", accept: ["100.0"],
    hints: [
      "Use the altered height in the same formula.",
      "area = 20 x 10 / 2.",
      "20 x 10 = 200, and 200 / 2 = 100.",
    ],
    wrongFeedback:
      "With height altered to 10: area = 20 x 10 / 2 = 200 / 2 = 100. The base and the formula are unchanged.",
  },
];

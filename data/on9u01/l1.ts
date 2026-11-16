// Lesson ON9U01 L1 - ON G9 C2.1: use coding to demonstrate an understanding
// of algebraic concepts including variables, parameters, equations, and
// inequalities.
import type { PracticeItem } from "../u04";
import type { ON9U01LessonData } from "./index";

export const ON9U01L1_GOAL =
  "I can read short code that uses variables, parameters, equations and inequalities, and predict what value or message it produces.";

export const ON9U01L1_VOCAB = [
  { term: "Variable", def: "a named storage spot in code, like x or total, whose value can change while the code runs." },
  { term: "Parameter", def: "a value passed into a sub-program when it is called, like the 100 and 0.13 in total(100, 0.13). Changing a parameter changes the result without rewriting the sub-program." },
  { term: "Assignment", def: "a line like pay = rate * hours. It works out the right side and stores the result in the variable on the left." },
  { term: "Condition", def: "a true-or-false test in code, often an inequality like score >= 60, that decides which line runs next." },
];

export const ON9U01L1_TEACHING: ON9U01LessonData["teaching"] = {
  workedExample:
    "Read this code line by line:\n  set rate = 5\n  set hours = 3\n  set pay = rate * hours\n  print pay\nStep 1: rate stores 5 and hours stores 3. These are variables - named values. Step 2: the assignment pay = rate * hours is the equation pay = 5 x 3 worked out by the code. Step 3: pay stores 15, so the code prints 15. The method works because code follows algebra exactly: substitute the stored values, then evaluate the expression in the usual order.",
  selfExplanation: {
    prompt: "In the worked example, why does the code print 15 and not the words rate * hours?",
    choices: [
      "Assignment evaluates the expression using the stored values before storing the result",
      "The print command always multiplies two numbers together whenever it displays a result",
      "rate and hours are just labels with no values, so the code invents the answer 15",
    ],
    answer: "Assignment evaluates the expression using the stored values before storing the result",
  },
  paired:
    "Code: set price = 8; set count = 4; set cost = price * count; print cost. What is printed? -> 32 - substitute the stored values: cost = 8 x 4 = 32.",
  faded:
    "Code: set base = 10; set extra = 2 * base + 5; print extra. The value printed is ___. -> 25",
};

export const ON9U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code:\n  set x = 4\n  set y = x + 3\n  print y\nWhat is printed?",
    choices: ["4", "7", "12"],
    answer: "7",
    hints: [
      "y is built from the stored value of x.",
      "Substitute x = 4 into y = x + 3.",
      "y = 4 + 3 = 7.",
    ],
    wrongFeedback:
      "Substitute the stored value: y = x + 3 = 4 + 3 = 7. The code does not print x itself, and it adds rather than multiplies.",
  },
  {
    n: 2, type: "short",
    question: "Code:\n  set a = 6\n  set b = 2 * a - 5\n  print b\nWhat value is printed?",
    answer: "7", accept: ["7.0"],
    hints: [
      "Work out b using a = 6, keeping order of operations.",
      "b = 2 x 6 - 5.",
      "b = 12 - 5 = 7.",
    ],
    wrongFeedback:
      "Multiplication comes before subtraction: b = 2 x 6 - 5 = 12 - 5 = 7.",
  },
  {
    n: 3, type: "mc",
    question: "A sub-program is defined as: total(price, taxRate) returns price + price * taxRate. What does the call total(200, 0.13) return?",
    choices: ["200.13", "226", "26"],
    answer: "226",
    hints: [
      "The parameters are price = 200 and taxRate = 0.13.",
      "First find the tax: 200 x 0.13 = 26.",
      "Return price + tax = 200 + 26 = 226.",
    ],
    wrongFeedback:
      "Substitute the parameters: 200 + 200 x 0.13 = 200 + 26 = 226. The tax alone is 26, and the rate is not simply added to the price.",
  },
  {
    n: 4, type: "short",
    question: "Code:\n  set score = 58\n  if score >= 60: print Pass\n  else: print Fail\nWhat word is printed?",
    answer: "Fail", accept: ["fail"],
    hints: [
      "Test the condition with the stored score.",
      "Is 58 >= 60 true or false?",
      "The condition is false, so the else line runs: Fail.",
    ],
    wrongFeedback:
      "The condition 58 >= 60 is false, so the code follows the else branch and prints Fail.",
  },
  {
    n: 5, type: "mc",
    question: "Which code correctly stores the value of the equation c = 3n + 2 when n is 5?",
    choices: [
      "set n = 5; set c = 3 * n + 2",
      "set n = 5; set c = 3 + n * 2",
      "set c = 5; set n = 3 * c + 2",
    ],
    answer: "set n = 5; set c = 3 * n + 2",
    hints: [
      "The variable being solved for is c, and n is the input value 5.",
      "In c = 3n + 2, the 3 multiplies n, not the 2.",
      "Only one choice keeps both the roles and the multiplication correct.",
    ],
    wrongFeedback:
      "c is the result and n = 5 is the input, and 3n means 3 x n. So the code is: set n = 5; set c = 3 * n + 2, giving c = 17.",
  },
  {
    n: 6, type: "short",
    question: "Code:\n  set total = 0\n  repeat 3 times:\n    total = total + 4\n  print total\nWhat value is printed?",
    answer: "12", accept: ["12.0"],
    hints: [
      "Trace total after each repeat.",
      "After the repeats total is 4, then 8, then one more value.",
      "total = 4 + 4 + 4 = 12.",
    ],
    wrongFeedback:
      "The loop adds 4 three times: 0 -> 4 -> 8 -> 12, so the code prints 12.",
  },
  {
    n: 7, type: "mc",
    question: "Code:\n  set temp = -4\n  if temp < 0: print Below freezing\n  else: print Not freezing\nWhat is printed?",
    choices: ["Not freezing", "Below freezing", "Nothing - the code has an error"],
    answer: "Below freezing",
    hints: [
      "Compare the stored temperature with 0.",
      "-4 is less than 0, so the condition is true.",
      "A true condition runs the first print line.",
    ],
    wrongFeedback:
      "-4 < 0 is true, so the if branch runs and the code prints Below freezing.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Code:\n  set x = 5\n  set x = x * 2\n  set x = x - 3\n  print x\nWhat value is printed?",
    answer: "7", accept: ["7.0"],
    hints: [
      "Trace x - each line replaces its value.",
      "After the second line x is 10.",
      "Then x = 10 - 3 = 7.",
    ],
    wrongFeedback:
      "Trace x as it is reassigned: x starts at 5, becomes 5 x 2 = 10, then becomes 10 - 3 = 7.",
  },
  {
    n: 9, type: "short",
    question: "A sub-program is defined as: area(length, width) returns length * width. In a program in Hamilton, a class calls area(9, 6) for a garden plot measured in metres. What value is returned?",
    answer: "54", accept: ["54 square metres", "54 m2"],
    hints: [
      "The parameters are length = 9 and width = 6.",
      "The sub-program multiplies its two parameters.",
      "9 x 6 = 54.",
    ],
    wrongFeedback:
      "Substitute the parameters into length x width: 9 x 6 = 54.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Code:\n  set guess = 6\n  set check = 3 * guess - 4\n  if check == 14: print Correct\n  else: print Try again\nIs the printed word Correct or Try again?",
    choices: ["Correct", "Try again"],
    answer: "Correct",
    hints: [
      "Compute check from the stored guess.",
      "check = 3 x 6 - 4 = 14.",
      "14 == 14 is true, so the first print line runs.",
    ],
    wrongFeedback:
      "check = 3 x 6 - 4 = 18 - 4 = 14, so check == 14 is true and the code prints Correct.",
  },
];

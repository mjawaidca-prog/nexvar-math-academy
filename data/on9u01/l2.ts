// Lesson ON9U01 L2 - ON G9 C2.2: create code by decomposing situations into
// computational steps in order to represent mathematical concepts and
// relationships, and to solve problems.
import type { PracticeItem } from "../u04";
import type { ON9U01LessonData } from "./index";

export const ON9U01L2_GOAL =
  "I can break a problem into ordered computational steps and sub-programs, and predict the result of the assembled code.";

export const ON9U01L2_VOCAB = [
  { term: "Decompose", def: "to break a problem into smaller steps or parts that are each easier to code and check." },
  { term: "Sub-program", def: "a named block of code that does one job, like finding an area, and can be called whenever that job is needed." },
  { term: "Call", def: "to run a sub-program by writing its name with values for its parameters, like area(8, 5)." },
  { term: "Sequence", def: "the order in which steps run. A value must be computed before a later step can use it." },
];

export const ON9U01L2_TEACHING: ON9U01LessonData["teaching"] = {
  workedExample:
    "Problem: a rectangular garden in Kingston is 8 m long and 5 m wide. Find its area and its perimeter. Decompose it into sub-programs:\n  sub-program area(length, width): return length * width\n  sub-program perimeter(length, width): return 2 * (length + width)\n  main steps: set a = area(8, 5); set p = perimeter(8, 5); print a; print p\nStep 1: area(8, 5) = 8 x 5 = 40. Step 2: perimeter(8, 5) = 2 x (8 + 5) = 26. Step 3: the code prints 40, then 26 (square metres, then metres). Decomposing works because each sub-program does one clear job, so each can be checked on its own before the parts are combined.",
  selfExplanation: {
    prompt: "Why must the main steps call area and perimeter before the print step?",
    choices: [
      "Print steps always come first in code, before any values are ever computed",
      "Because longer code runs faster, and calling sub-programs makes the code longer",
      "The print step needs values that only exist after the calls compute them",
    ],
    answer: "The print step needs values that only exist after the calls compute them",
  },
  paired:
    "Sub-programs: double(n) returns 2 * n; addTen(n) returns n + 10. Main steps: set v = addTen(double(4)); print v. What is printed? -> 18 - the inside call runs first: double(4) = 8, then addTen(8) = 18.",
  faded:
    "Sub-program: tax(amount) returns 0.13 * amount. Main steps: set t = tax(50); print t. The value printed is ___. -> 6.5",
};

export const ON9U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A program must find the total cost of items, then add tax, then print the bill. Which step order is correct?",
    choices: [
      "Print the bill, then add tax, then find the total cost",
      "Find the total cost, then add tax, then print the bill",
      "Add tax, then print the bill, then find the total cost",
    ],
    answer: "Find the total cost, then add tax, then print the bill",
    hints: [
      "A step cannot use a value that has not been computed yet.",
      "Tax is calculated on the total cost, so the total must come first.",
      "Compute, then tax, then print.",
    ],
    wrongFeedback:
      "Sequence matters: the tax step needs the total cost, and the print step needs the final bill. So the order is total cost, then tax, then print.",
  },
  {
    n: 2, type: "short",
    question: "Sub-program: square(n) returns n * n. Main steps: set s = square(7); print s. What value is printed?",
    answer: "49", accept: ["49.0"],
    hints: [
      "The call square(7) runs the sub-program with n = 7.",
      "The sub-program multiplies its parameter by itself.",
      "7 x 7 = 49.",
    ],
    wrongFeedback:
      "square(7) returns 7 x 7 = 49, and that value is stored in s and printed.",
  },
  {
    n: 3, type: "mc",
    question: "A coding task is: report the average of three test scores. Which decomposition splits the job into sensible sub-steps?",
    choices: [
      "One step that only prints the word average",
      "Add the scores in one step, then divide the sum by 3 in a second step",
      "Divide each score by 3 first, then guess the average",
    ],
    answer: "Add the scores in one step, then divide the sum by 3 in a second step",
    hints: [
      "An average needs a total before it can be shared equally.",
      "Which choice computes a sum and then uses it?",
      "Sum first, then divide by the count, 3.",
    ],
    wrongFeedback:
      "An average is sum divided by count. The decomposition that adds the scores first and then divides that sum by 3 is the one that represents the mathematics correctly.",
  },
  {
    n: 4, type: "short",
    question: "Sub-programs: half(n) returns n / 2; plusThree(n) returns n + 3. Main steps: set r = plusThree(half(20)); print r. What value is printed?",
    answer: "13", accept: ["13.0"],
    hints: [
      "Nested calls run from the inside out.",
      "First half(20) = 10.",
      "Then plusThree(10) = 13.",
    ],
    wrongFeedback:
      "Work inside out: half(20) = 10, then plusThree(10) = 10 + 3 = 13.",
  },
  {
    n: 5, type: "mc",
    question: "Code:\n  set total = 0\n  set total = total + 15\n  set total = total + 25\n  print total\nA student wants to split this into a sub-program addToTotal(amount) that adds amount to total. After both calls addToTotal(15) and addToTotal(25), what is total?",
    choices: ["25", "15", "40"],
    answer: "40",
    hints: [
      "Both calls add to the same running total, starting from 0.",
      "After the first call total is 15.",
      "Add the second amount: 15 + 25.",
    ],
    wrongFeedback:
      "Each call adds its amount to the running total: 0 + 15 = 15, then 15 + 25 = 40.",
  },
  {
    n: 6, type: "short",
    question: "A trip in Ontario is split into two legs. Sub-program: legCost(km) returns 0.60 * km, the cost in dollars of driving km kilometres. Main steps: set c = legCost(50) + legCost(30); print c. What value is printed?",
    answer: "48", accept: ["48 dollars", "$48", "48.0"],
    hints: [
      "Run each call separately, then add the two results.",
      "legCost(50) = 0.60 x 50 = 30 and legCost(30) = 0.60 x 30 = 18.",
      "c = 30 + 18 = 48.",
    ],
    wrongFeedback:
      "Decompose, then combine: legCost(50) = $30 and legCost(30) = $18, so c = 30 + 18 = 48.",
  },
  {
    n: 7, type: "mc",
    question: "Code steps are listed out of order:\n  A: print average\n  B: set sum = score1 + score2\n  C: set average = sum / 2\nWhich order makes the code work?",
    choices: ["A, B, C", "B, C, A", "C, A, B"],
    answer: "B, C, A",
    hints: [
      "average cannot be printed before it exists.",
      "C needs sum, so B must come before C.",
      "Compute sum, compute average, then print.",
    ],
    wrongFeedback:
      "C uses sum, so B must run before C, and A prints average, so it must run last. The working order is B, C, A.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Sub-programs: subtotal(price, qty) returns price * qty; withTax(amount) returns amount * 1.13. Main steps: set bill = withTax(subtotal(20, 3)); print bill. What value is printed?",
    answer: "67.8", accept: ["67.80", "$67.80", "67.8 dollars"],
    hints: [
      "Run the inside call first: subtotal(20, 3).",
      "subtotal = 20 x 3 = 60. Then apply withTax to 60.",
      "60 x 1.13 = 67.8.",
    ],
    wrongFeedback:
      "Inside out: subtotal(20, 3) = 60, then withTax(60) = 60 x 1.13 = 67.8.",
  },
  {
    n: 9, type: "short",
    question: "Sub-program: convert(celsius) returns celsius * 9 / 5 + 32, giving degrees Fahrenheit. Main steps: set f = convert(20); print f. What value is printed?",
    answer: "68", accept: ["68 degrees", "68.0"],
    hints: [
      "Substitute celsius = 20 into the sub-program's expression.",
      "Multiply and divide first: 20 x 9 / 5 = 36.",
      "Then add 32: 36 + 32 = 68.",
    ],
    wrongFeedback:
      "convert(20) = 20 x 9 / 5 + 32 = 36 + 32 = 68.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "A student decomposes 'find the area of a triangle with base 10 and height 6' as: Step 1: set area = base + height. Step 2: print area. Is this decomposition correct? Answer correct or incorrect.",
    choices: ["Correct", "Incorrect"],
    answer: "Incorrect",
    hints: [
      "Recall the area formula for a triangle.",
      "Area uses multiplication and halving, not addition.",
      "base + height = 16, but the area should be 30 - the step is wrong.",
    ],
    wrongFeedback:
      "The area of a triangle is (base x height) / 2 = (10 x 6) / 2 = 30. A step that adds base and height does not represent the mathematics, so the decomposition is incorrect.",
  },
];

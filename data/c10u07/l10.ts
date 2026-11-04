// Lesson C10U07 L10 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";

export const C10U07L10_GOAL =
  "I can write a linear function in function notation, translate back to a two-variable equation, evaluate f at a numerical value, find the input that produces a given output, and describe the graph of a linear function given in function notation.";

export const C10U07L10_VOCAB = [
  { term: "Function notation", def: "writing a function as f(x) (read \"f of x\") to name the function and show its input in one symbol." },
  { term: "f(x)", def: "the OUTPUT of function f at input x; f(x) is a single quantity (it does NOT mean f times x). It plays the role of y." },
  { term: "Domain value", def: "a chosen input; evaluating the function means computing the output for it." },
  { term: "Range value", def: "an output; finding the domain value for it means solving an equation (e.g. find x so that f(x) = 15)." },
];

export const C10U07L10_TEACHING = {
  workedExample:
    "Let f(x) = 3x - 2. The symbol f(4) is an instruction: \"run the function f on the input 4.\" Everywhere x appears, put 4: f(4) = 3(4) - 2 = 10. So f(4) = 10, which is the ordered pair (4, 10) in disguise. Two more: f(0) = 3(0) - 2 = -2 (the y-intercept!), and f(-1) = 3(-1) - 2 = -5. Negative inputs are where sign errors live: 3(-1) is -3, then -3 - 2 = -5. And the translation both ways: y = 6x - 4 becomes f(x) = 6x - 4; f(x) = 3x + 9 becomes the equation y = 3x + 9. Only the name of the output changes.",
  selfExplanation: {
    prompt: "f(4) = 10 means...",
    choices: [
      "The point (4, 10) is on the graph of f - input 4 produces output 10",
      "f multiplied by 4 equals 10",
    ],
    answer: "The point (4, 10) is on the graph of f - input 4 produces output 10",
  },
  paired:
    "For f(x) = 3x - 2, find f(2) and f(-3). -> f(2) = 4; f(-3) = 3(-3) - 2 = -11",
  faded:
    "\"For g(x) = -x + 5: g(0) = ___; g(5) = ___; g(-2) = ___.\" -> 5; 0; 7",
};

export const C10U07L10_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For f(x) = 4x + 1, find f(3).",
    answer: "13",
    accept: ["13", "f(3) = 13"],
    hints: [
      "Replace every x with 3.",
      "f(3) = 4(3) + 1.",
      "12 + 1 = 13.",
    ],
  },
  {
    n: 2, type: "short",
    question: "For f(x) = -2x + 7, find f(-3).",
    answer: "13",
    accept: ["13", "f(-3) = 13"],
    hints: [
      "Substitute -3 carefully - use brackets: -2(-3).",
      "-2 x -3 = +6 (negative times negative).",
      "f(-3) = 6 + 7 = 13.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "For g(x) = 5 - x, g(5) equals:",
    choices: ["0", "10", "-5", "25"],
    answer: "0",
    hints: [
      "Substitute 5 for x: 5 - 5.",
      "5 - 5 = 0.",
      "0. (The 25 option is the \"multiply\" trap: g(5) is not 5 x 5.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Express y = 6x - 4 using function notation.",
    answer: "f(x) = 6x - 4",
    accept: ["f(x) = 6x - 4", "g(x) = 6x - 4"],
    hints: [
      "Only the output's name changes: y becomes f(x).",
      "The rule 6x - 4 is untouched.",
      "f(x) = 6x - 4 (any function name is acceptable).",
    ],
  },
  {
    n: 5, type: "short",
    question: "A function is given as f(x) = 3x + 9. Write it as a linear equation in two variables.",
    answer: "y = 3x + 9",
    accept: ["y = 3x + 9"],
    hints: [
      "Reverse the renaming: f(x) plays the role of y.",
      "Replace f(x) with y; the rule stays.",
      "y = 3x + 9.",
    ],
  },
  {
    n: 6, type: "short",
    question: "For p(x) = 2x - 8, find x so that p(x) = 0.",
    answer: "x = 4",
    accept: ["4", "x = 4"],
    hints: [
      "\"p(x) = 0\" is an equation: 2x - 8 = 0.",
      "2x = 8.",
      "x = 4 (this is also the x-intercept of the graph).",
    ],
  },
  {
    n: 7, type: "short",
    question: "A phone battery's charge is B(t) = 100 - 4t percent after t hours. (a) Find B(6) and say what it means. (b) Find t when B(t) = 40.",
    answer: "(a) B(6) = 100 - 24 = 76 - after 6 hours the battery is at 76%. (b) 40 = 100 - 4t -> 4t = 60 -> t = 15 h.",
    accept: ["(a) 76% (b) t = 15 h", "B(6) = 76; t = 15"],
    hints: [
      "(a) Substitute t = 6. (b) Set the expression equal to 40 and solve.",
      "(a) 100 - 4(6) = 76. (b) 4t = 100 - 40 = 60.",
      "B(6) = 76%; t = 15 h.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jae evaluates f(-2) for f(x) = 5 - 2x: he writes 5 - 2(-2) = 5 - 4 = 1. Find and correct his error.",
    answer: "Jae's substitution set-up was right, but 2 x (-2) is -4, not +4: f(-2) = 5 - 2(-2) = 5 - (-4) = 5 + 4 = 9. Subtracting a negative added instead of subtracting.",
    accept: ["f(-2) = 9", "2(-2) = -4, so f(-2) = 5 + 4 = 9"],
    hints: [
      "Check the middle step: what is 2 x (-2)?",
      "2(-2) = -4, so the expression is 5 - (-4). Subtracting -4 is adding 4.",
      "f(-2) = 9, not 1.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Describe the graph of f(x) = -x + 4: give its two intercepts and one more point, in ordered pairs.",
    answer: "y-intercept (0, 4); x-intercept (4, 0); e.g. (2, 2). The graph is the falling line through them (slope -1).",
    accept: ["(0, 4); (4, 0); (2, 2)", "y-intercept (0, 4), x-intercept (4, 0)"],
    hints: [
      "f(0) gives the y-intercept point; solving f(x) = 0 gives the x-intercept point.",
      "f(0) = 4 -> (0, 4). 0 = -x + 4 -> x = 4 -> (4, 0). A third point: f(2) = 2 -> (2, 2).",
      "(0, 4), (4, 0), (2, 2) - a line of slope -1.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A plant's height is h(t) = 5t + 20 cm, t weeks after sprouting. (a) Find h(0) and say what it means. (b) Find h(8). (c) Find t when h(t) = 55.",
    answer: "(a) h(0) = 20 cm - the plant's height when timing starts (at sprouting). (b) h(8) = 5(8) + 20 = 60 cm. (c) 55 = 5t + 20 -> 5t = 35 -> t = 7 weeks.",
    accept: ["(a) 20 cm (b) 60 cm (c) 7 weeks", "20 cm; 60 cm; t = 7"],
    hints: [
      "(a) and (b) are evaluations: put the number in. (c) is the inverse: set 5t + 20 = 55.",
      "(a) 5(0) + 20 = 20. (b) 40 + 20 = 60. (c) 5t = 55 - 20 = 35.",
      "20 cm at sprouting; 60 cm at 8 weeks; 55 cm at t = 7 weeks (check: 5(7) + 20 = 55).",
    ],
  },
];

// Lesson USG6U03 L2 - US G6 6.EE.B.8 representing solutions on number lines and testing values
import type { PracticeItem } from "../u04";
import type { USG6U03LessonData } from "./index";

export const USG6U03L2_GOAL =
  "I can graph the solutions of an inequality on a number line - open dot for > and <, filled dot for >= and <= - and test whether a given value is a solution.";

export const USG6U03L2_VOCAB = [
  { term: "Open dot", def: "an unfilled circle at the boundary value: the boundary itself is NOT a solution (used for > and <)." },
  { term: "Filled dot", def: "a solid circle at the boundary value: the boundary itself IS a solution (used for >= and <=)." },
  { term: "Ray", def: "the arrow drawn from the boundary dot in the direction of the solutions, showing they go on without end." },
];

const GE3 = {
  kind: "numberLine" as const,
  min: 0, max: 8, step: 1,
  ray: { from: 3, filled: true, direction: "right" as const, label: "x >= 3" },
  caption: "The graph of x >= 3: a filled dot at 3 (3 is included) and an arrow to the right, covering 3 and every number above it.",
};

const GT5 = {
  kind: "numberLine" as const,
  min: 0, max: 10, step: 1,
  ray: { from: 5, filled: false, direction: "right" as const, label: "x > 5" },
  caption: "A number line with an open dot at 5 and an arrow pointing to the right, covering every number greater than 5 but not 5 itself.",
};

const LE2 = {
  kind: "numberLine" as const,
  min: -3, max: 6, step: 1,
  ray: { from: 2, filled: true, direction: "left" as const, label: "x <= 2" },
  caption: "A number line with a filled dot at 2 and an arrow pointing to the left, covering 2 and every number below it.",
};

const GT_NEG1 = {
  kind: "numberLine" as const,
  min: -4, max: 4, step: 1,
  ray: { from: -1, filled: false, direction: "right" as const, label: "x > -1" },
  caption: "A number line with an open dot at -1 and an arrow pointing to the right, covering every number greater than -1 but not -1 itself.",
};

export const USG6U03L2_TEACHING: USG6U03LessonData["teaching"] = {
  workedExample:
    "Graph x >= 3. Step 1 (the dot): the boundary is 3, and because the symbol is >=, 3 itself is a solution - draw a FILLED dot at 3. Step 2 (the direction): solutions are 3 and everything greater, so draw the arrow (ray) pointing right, on without end. Step 3 (test the picture): 3 is covered (filled dot), 5 is covered (under the arrow), 2 is not covered. For strict symbols > and < the dot is OPEN, because the boundary is not a solution: x > 5 has an open dot at 5. The dot answers 'is the boundary in?' and the arrow answers 'which way do solutions go?'",
  selfExplanation: {
    prompt: "An open dot at the boundary means...",
    choices: [
      "The boundary value is not a solution",
      "The graph is unfinished",
      "Every value on the line is a solution, including values far on both sides of the boundary point",
    ],
    answer: "The boundary value is not a solution",
  },
  paired:
    "Graph x < 4, and test 4 and 2. -> Open dot at 4 (4 is not a solution of a strict <), arrow pointing left. Test: 4 is NOT a solution; 2 IS a solution, because 2 < 4.",
  faded:
    "\"To graph x <= 6: draw a ___ dot at 6 (filled or open?) and an arrow pointing ___ (left or right?).\" -> filled; left",
  visuals: {
    workedExample: GE3,
  },
};

export const USG6U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Look at the number line: an open dot at 5 with an arrow to the right. Write the inequality it graphs. Use x as the variable.",
    answer: "x > 5", accept: ["x>5"],
    hints: [
      "The dot is open, so the symbol is strict - no equals part.",
      "The arrow points right, toward greater numbers.",
      "Combine: x, the strict greater symbol, and the boundary value.",
    ],
    wrongFeedback:
      "An open dot means the boundary is excluded (strict symbol) and the arrow points toward greater values: x > 5. A filled dot would have meant x >= 5.",
    visual: GT5,
  },
  {
    n: 2, type: "short",
    question: "Look at the number line: a filled dot at 2 with an arrow to the left. Write the inequality it graphs. Use x as the variable.",
    answer: "x <= 2", accept: ["x<=2", "x ≤ 2"],
    hints: [
      "The dot is filled, so the boundary is included - the symbol has an equals part.",
      "The arrow points left, toward lesser numbers.",
      "Combine: x, the less-than-or-equal symbol, and the boundary value.",
    ],
    wrongFeedback:
      "A filled dot includes the boundary and the arrow points toward lesser values: x <= 2. An open dot or a rightward arrow would describe a different solution set.",
    visual: LE2,
  },
  {
    n: 3, type: "short",
    question: "Is 7 a solution of x > 4? Answer Yes or No.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Substitute: replace x with 7 and check the statement.",
      "Is 7 > 4 a true statement?",
      "A value is a solution exactly when the statement comes out true.",
    ],
    wrongFeedback:
      "Substituting gives 7 > 4, which is true, so 7 IS a solution of x > 4. Every value above 4 passes this test - that is why the solution set is infinite.",
  },
  {
    n: 4, type: "short",
    question: "Is 3 a solution of x >= 5? Answer Yes or No.",
    answer: "No", accept: ["no"],
    hints: [
      "Substitute: replace x with 3.",
      "Is 3 >= 5 a true statement?",
      "3 sits below the boundary, on the side the arrow does not cover.",
    ],
    wrongFeedback:
      "Substituting gives 3 >= 5, which is false, so 3 is NOT a solution. Solutions of x >= 5 start at 5 and go up; 3 is below the boundary.",
  },
  {
    n: 5, type: "mc",
    question: "Which value is a solution of x < 10?",
    choices: ["12", "10", "9", "15"], answer: "9",
    hints: [
      "Test each choice in the inequality.",
      "The boundary itself, 10, is not less than 10.",
      "Only one choice is strictly below 10.",
    ],
    wrongFeedback:
      "Only 9 satisfies 9 < 10. The value 10 fails because the symbol is strict - 10 is not less than itself - and 12 and 15 are above the boundary.",
  },
  {
    n: 6, type: "short",
    question: "Is 6 a solution of x <= 6? Answer Yes or No.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "The symbol <= includes the boundary itself - that is the equals part.",
      "Substitute: is 6 <= 6 true?",
      "A value equal to the boundary passes when the symbol has the equals part.",
    ],
    wrongFeedback:
      "6 <= 6 is true because <= means 'less than OR equal to'. The filled dot on the graph of x <= 6 marks exactly this: the boundary counts as a solution.",
  },
  {
    n: 7, type: "short",
    question: "Look at the number line: an open dot at -1 with an arrow to the right. Write the inequality it graphs. Use x as the variable.",
    answer: "x > -1", accept: ["x>-1"],
    hints: [
      "Read the dot first: open means strict, filled means included.",
      "The arrow points right, toward greater numbers - even with a negative boundary.",
      "Combine x, the symbol, and -1.",
    ],
    wrongFeedback:
      "The open dot excludes -1 and the arrow covers everything greater: x > -1. Numbers like 0 and 2 are solutions; -1 and -2 are not.",
    visual: GT_NEG1,
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia graphs x < 4 with a filled dot at 4. Find Mia's mistake: what kind of dot should she have used? Answer with two words, like 'open dot' or 'filled dot'.",
    answer: "Open dot", accept: ["open dot", "Open"],
    hints: [
      "The dot type tells whether the boundary itself is a solution.",
      "Is 4 a solution of x < 4? The symbol is strict.",
      "A strict symbol excludes its boundary - which dot shows exclusion?",
    ],
    wrongFeedback:
      "For x < 4, the value 4 is not a solution (4 is not less than 4), so the dot must be OPEN. A filled dot would claim 4 is included, which belongs to x <= 4.",
  },
  {
    n: 9, type: "short",
    question: "Which of these values is NOT a solution of x >= 5: 2, 5, or 8? Write the value.",
    answer: "2", accept: ["2 is not"],
    hints: [
      "Test each value against the boundary 5, remembering >= includes 5 itself.",
      "5 passes (equal counts) and 8 passes (greater).",
      "One value sits below the boundary and fails.",
    ],
    wrongFeedback:
      "The value 2 is below 5, so 2 >= 5 is false - 2 is not a solution. Both 5 (by the equals part) and 8 (greater) are solutions.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Is 9 a solution of x > 9? Answer Yes or No. (b) Is 9 a solution of x >= 9? Answer Yes or No.",
    answer: "(a) No (b) Yes", accept: ["No; Yes", "(a) No. (b) Yes"],
    hints: [
      "Test the boundary value itself in both inequalities.",
      "(a) Is 9 > 9 true? A number is not greater than itself.",
      "(b) The equals part of >= is exactly about this case.",
    ],
    wrongFeedback:
      "(a) 9 > 9 is false - a number is never greater than itself, so 9 is not a solution of the strict inequality. (b) 9 >= 9 is true by the equals part, so 9 IS a solution there. The boundary is where > and >= differ.",
  },
];

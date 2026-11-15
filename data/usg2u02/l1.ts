// Lesson USG2U02 L1 - US G2 "arrays of equal addends" (CCSS 2.OA.C.4)
import type { PracticeItem } from "../u04";
import type { USG2U02LessonData } from "./index";

export const USG2U02L1_GOAL = "I can find the total in a rectangular array (up to 5 by 5) by writing it as a sum of equal addends, one addend for each row.";

export const USG2U02L1_VOCAB = [{"term": "Array", "def": "objects set out in equal rows and columns, like 4 rows of 3 dots."}, {"term": "Row", "def": "a line of objects going across. Each row of an array has the same number of objects."}, {"term": "Equal addends", "def": "addends that are all the same number, like 3 + 3 + 3 + 3."}, {"term": "Column", "def": "a line of objects going down. Each column of an array has the same number of objects."}];

export const USG2U02L1_TEACHING: USG2U02LessonData["teaching"] = {
  workedExample: "Count the array with 4 rows of 3 dots. Step 1: count one row: 3 dots. Step 2: there are 4 rows, and every row has the same count, so the total is a sum of equal addends with one 3 for each row: 3 + 3 + 3 + 3. Step 3: add: 3 + 3 + 3 + 3 = 12. The array holds 12 dots in all. Rule: the number of addends matches the number of ROWS, and each addend matches the count in one row.",
  selfExplanation: { prompt: "The sum 3 + 3 + 3 + 3 matches this array because...", choices: ["There are 4 rows of 3", "Dots are always counted in groups of three in every array ever made", "The number 12 is the biggest number you can make with four addends"], answer: "There are 4 rows of 3" },
  paired: "An array has 3 rows of 5 stars. Write its total as a sum of equal addends and find the total. -> One addend per row: 5 + 5 + 5 = 15 stars in all.",
  faded: "\"An array with 5 rows of 2 has the sum ___ and the total ___\" -> 2 + 2 + 2 + 2 + 2; 10",
  visuals: { workedExample: { kind: "array", layout: "grid", rows: 4, cols: 3, cell: "dot", caption: "An array of 4 rows with 3 dots in each row." }, paired: { kind: "array", layout: "grid", rows: 3, cols: 5, cell: "dot", caption: "An array of 3 rows with 5 dots in each row." } }
};

export const USG2U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "Look at the array. How many dots are there in all?",
    answer: "12",
    accept: ["12", "12 dots"],
    hints: ["Count one row first: 4 dots.", "There are 3 rows. Write one addend per row.", "Add: 4 + 4 + 4."],
    wrongFeedback: "Each of the 3 rows has 4 dots, so the total is 4 + 4 + 4 = 12 dots.",
    visual: { kind: "array", layout: "grid", rows: 3, cols: 4, cell: "dot", caption: "An array of 3 rows with 4 dots in each row." },
  },
  {
    n: 2,
    type: "short",
    question: "Look at the array. How many dots are there in all?",
    answer: "10",
    accept: ["10", "10 dots"],
    hints: ["Count one row: 5 dots.", "There are 2 rows, so add 5 twice.", "5 + 5 = ?"],
    wrongFeedback: "2 rows of 5 gives 5 + 5 = 10 dots in all.",
    visual: { kind: "array", layout: "grid", rows: 2, cols: 5, cell: "dot", caption: "An array of 2 rows with 5 dots in each row." },
  },
  {
    n: 3,
    type: "mc",
    question: "Which sum matches an array with 4 rows of 3 dots, using one addend for each row?",
    choices: ["4 + 4 + 4", "3 + 3 + 3 + 3", "3 + 4"],
    answer: "3 + 3 + 3 + 3",
    hints: ["One addend for each row.", "There are 4 rows, so the sum needs 4 addends.", "Each addend is the count in one row: 3."],
    wrongFeedback: "4 rows means 4 addends, and each row has 3 dots, so the sum is 3 + 3 + 3 + 3. The sum 4 + 4 + 4 would match 3 rows of 4.",
  },
  {
    n: 4,
    type: "short",
    question: "Look at the array. How many dots are there in all?",
    answer: "10",
    accept: ["10", "10 dots"],
    hints: ["Count one row: 2 dots.", "There are 5 rows, so there are 5 addends.", "Add: 2 + 2 + 2 + 2 + 2."],
    wrongFeedback: "5 rows of 2 gives 2 + 2 + 2 + 2 + 2 = 10 dots in all.",
    visual: { kind: "array", layout: "grid", rows: 5, cols: 2, cell: "dot", caption: "An array of 5 rows with 2 dots in each row." },
  },
  {
    n: 5,
    type: "short",
    question: "A teacher sets out chairs in 3 rows with 5 chairs in each row. How many chairs are there in all?",
    answer: "15",
    accept: ["15", "15 chairs"],
    hints: ["Write one addend for each row.", "3 rows of 5 is 5 + 5 + 5.", "Add the equal addends."],
    wrongFeedback: "3 rows of 5 chairs is 5 + 5 + 5 = 15 chairs in all.",
  },
  {
    n: 6,
    type: "mc",
    question: "An array has 4 rows of 4 dots. How many dots are there in all?",
    choices: ["8", "12", "16"],
    answer: "16",
    hints: ["Write the sum first: one 4 for each row.", "4 + 4 + 4 + 4.", "Add the four 4s."],
    wrongFeedback: "4 rows of 4 is 4 + 4 + 4 + 4 = 16 dots in all.",
  },
  {
    n: 7,
    type: "short",
    question: "Write the total for an array with 5 rows of 4 dots as a number.",
    answer: "20",
    accept: ["20"],
    hints: ["One addend per row: five addends.", "Each addend is 4: 4 + 4 + 4 + 4 + 4.", "Add the five 4s."],
    wrongFeedback: "5 rows of 4 is 4 + 4 + 4 + 4 + 4 = 20.",
  },
  {
    n: 8,
    type: "short",
    question: "Look at the array. Sam says: \"There are 3 rows, so the total is 3 + 3 + 3 = 9.\" Find Sam's mistake: how many dots are there really in all?",
    answer: "12",
    accept: ["12", "12 dots"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Sam used the number of ROWS as each addend. Each addend should be the count in one ROW.", "Count one row of this array: it has 4 dots.", "There are 3 rows, so add 4 three times."],
    wrongFeedback: "Sam added the row count instead of the count in each row. Each row has 4 dots and there are 3 rows, so the total is 4 + 4 + 4 = 12 dots, not 9.",
    visual: { kind: "array", layout: "grid", rows: 3, cols: 4, cell: "dot", caption: "An array of 3 rows with 4 dots in each row." },
  },
  {
    n: 9,
    type: "short",
    question: "Look at the array. How many dots are there in all?",
    answer: "25",
    accept: ["25", "25 dots"],
    hints: ["Count one row: 5 dots.", "There are 5 rows, so add 5 five times.", "5 + 5 + 5 + 5 + 5 = ?"],
    wrongFeedback: "5 rows of 5 gives 5 + 5 + 5 + 5 + 5 = 25 dots in all.",
    visual: { kind: "array", layout: "grid", rows: 5, cols: 5, cell: "dot", caption: "An array of 5 rows with 5 dots in each row." },
  },
  {
    n: 10,
    type: "short",
    question: "(a) Look at the array. How many dots are there in all? (b) Write that array's total as a sum of equal addends.",
    answer: "(a) 8 (b) 2 + 2 + 2 + 2",
    accept: ["8; 2 + 2 + 2 + 2", "(a) 8. (b) 2 + 2 + 2 + 2", "8; 4 + 4", "(a) 8. (b) 4 + 4"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): count one row (2 dots), then add one 2 per row.", "There are 4 rows, so the by-rows sum in (b) has 4 addends.", "Each addend is the count in one row: 2."],
    wrongFeedback: "Part (a): 4 rows of 2 is 8 dots. Part (b): one addend per row gives 2 + 2 + 2 + 2. (Adding by columns instead, 4 + 4, is also correct.)",
    visual: { kind: "array", layout: "grid", rows: 4, cols: 2, cell: "dot", caption: "An array of 4 rows with 2 dots in each row." },
  },
];

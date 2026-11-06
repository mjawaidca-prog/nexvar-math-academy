// Lesson G2U09 L4 - transcribed from curriculum/content/G2U09-patterns.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U09L4_GOAL =
  "I can find and continue patterns in the hundred chart: across a row, down a column, and by skip counting.";

export const G2U09L4_VOCAB = [
  { term: "Hundred chart", def: "a chart of the numbers 1 to 100, with 10 numbers in each row." },
  { term: "Row", def: "a line of numbers going across the chart. Moving right in a row adds 1." },
  { term: "Column", def: "a line of numbers going down the chart. Moving down in a column adds 10." },
  { term: "Skip counting", def: "counting by the same step, like by 2s or by 10s, instead of by 1s." },
];

export const G2U09L4_TEACHING = {
  workedExample:
    "Look at one column of the hundred chart: 3, 13, 23, 33. Step 1 - THE CHART'S SHAPE: the chart has 10 numbers in each row, so the number right below 3 is 10 numbers later: 3 + 10 = 13. Step 2 - THE PATTERN: 3 -> 13 -> 23 -> 33 grows by +10 each step. Every number in the column ends in 3. Step 3 - USE IT: the number below 57 is 57 + 10 = 67. The number above 57 is 57 - 10 = 47. Say it plainly: down a column adds 10; up a column takes away 10; the ones digit never changes inside a column.",
  selfExplanation: {
    prompt: "Why does moving down one row add exactly 10?",
    choices: [
      "Each row holds 10 numbers, so the number below is 10 numbers later",
      "Because the chart is drawn in columns",
      "Each row holds 100 numbers",
    ],
    answer: "Each row holds 10 numbers, so the number below is 10 numbers later",
  },
  paired: "What number is right below 26 in the chart? -> 36",
  faded:
    "\"The number above 48 is 48 - 10 = ___.\" -> 38",
  visuals: {
    workedExample: {
      kind: "numberLine",
      orientation: "vertical",
      min: 0, max: 40,
      points: [
        { value: 3, label: "3" },
        { value: 13, label: "13" },
        { value: 23, label: "23" },
        { value: 33, label: "33" },
      ],
      caption: "One column of the hundred chart: 3, 13, 23, 33. Going down adds 10 each step \u2014 and every number in the column ends in 3.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      orientation: "vertical",
      min: 20, max: 42,
      points: [
        { value: 26, label: "26", tone: "b" },
        { value: 36, label: "36 \u2014 right below", tone: "a" },
      ],
      caption: "The number right below 26 sits one row down: 26 + 10 = 36.",
    } satisfies VisualSpec,
  },
};

export const G2U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In the hundred chart, what number is right below 43?",
    answer: "53",
    hints: [
      "\"Below\" - which direction on the chart, and what does it add?",
      "Down one row adds 10.",
      "Add 10 to 43.",
    ],
    wrongFeedback:
      "Below means the next row down: add 10. 43 + 10.",
  },
  {
    n: 2, type: "short",
    question: "In the hundred chart, what number is right above 88?",
    answer: "78",
    hints: [
      "\"Above\" is the opposite move of \"below.\" What does it do to the number?",
      "Up one row takes away 10.",
      "Subtract 10 from 88.",
    ],
    wrongFeedback:
      "Above means one row up: take away 10. 88 - 10.",
  },
  {
    n: 3, type: "mc",
    question: "Going down one row in the hundred chart adds...",
    choices: ["1", "2", "10", "100"], answer: "10",
    hints: [
      "How many numbers fit in one row of the chart?",
      "10 numbers - so dropping one row jumps ahead 10 numbers.",
      "Pick the option that matches one full row.",
    ],
    wrongFeedback:
      "Each row holds 10 numbers, so the number below any number is 10 more.",
  },
  {
    n: 4, type: "short",
    question: "Count by 2s: 4, 6, 8, __, __. Write the next 2 numbers.",
    answer: "10, 12",
    hints: [
      "What is the step when counting by 2s?",
      "Add 2 each time: the number after 8 is 8 + 2.",
      "Do it twice to get both missing numbers.",
    ],
    wrongFeedback:
      "Skip counting by 2s adds 2 each time: 8 + 2, then once more.",
  },
  {
    n: 5, type: "short",
    question: "Numbers ending in 0 are shaded: 10, 20, 30, 40. What are the next 2 shaded numbers?",
    answer: "50, 60",
    hints: [
      "The shaded numbers live in one column. What is that column's step?",
      "10, 20, 30, 40 grows by +10.",
      "Add 10 to 40, then add 10 again.",
    ],
    wrongFeedback:
      "The shaded numbers count by 10s down the last column: add 10 each time.",
  },
  {
    n: 6, type: "short",
    question: "45 is in a column of the chart. What number is 2 rows below 45?",
    answer: "65",
    hints: [
      "What does ONE row down add? Now double it.",
      "One row: +10. Two rows: +10 and +10.",
      "Start at 45 and add 10 twice.",
    ],
    wrongFeedback:
      "Each row down adds 10. Two rows down adds 10 twice: 45 + 10 + 10.",
    visual: {
      kind: "numberLine",
      orientation: "vertical",
      min: 40, max: 70,
      points: [
        { value: 45, label: "45" },
        { value: 55, label: "55" },
        { value: 65, label: "65" },
      ],
      caption: "Down the column from 45: one row down is 55, two rows down is 65.",
    } satisfies VisualSpec,
  },
  {
    n: 7, type: "mc",
    question: "Which numbers are in the same column as 8?",
    choices: ["9, 10, 11", "18, 28, 38", "80, 81, 82", "16, 24, 32"], answer: "18, 28, 38",
    hints: [
      "What stays the same down a column: the tens digit or the ones digit?",
      "The ones digit stays: every number in the column ends in 8.",
      "Find the option where every number ends in 8.",
    ],
    wrongFeedback:
      "A column keeps the same ones digit (8) and grows by 10s: 18, 28, 38 all end in 8.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max says the number below 34 in the hundred chart is 35. Why is Max wrong?",
    choices: ["35 is beside 34 — below means the next row down, which adds 10, so the number below 34 is 44", "Max is right — 35 comes after 34", "The number below 34 is 24"], answer: "35 is beside 34 — below means the next row down, which adds 10, so the number below 34 is 44",
    hints: [
      "Is 35 below 34, or beside 34?",
      "Beside means +1 (same row). Below means +10 (next row).",
      "Max answered a \"right\" question. The \"below\" answer is 34 + 10.",
    ],
    wrongFeedback:
      "Keep the two moves apart: right adds 1; down adds 10. Max used the \"right\" move for a \"down\" question.",
    visual: {
      kind: "numberLine",
      orientation: "vertical",
      min: 28, max: 48,
      points: [
        { value: 34, label: "34", tone: "b" },
        { value: 44, label: "44 \u2014 right below", tone: "a" },
      ],
      caption: "Below means the next row DOWN: 34 + 10 = 44. The number 35 sits BESIDE 34 \u2014 one step right adds 1, not 10. Max mixed up beside and below.",
    } satisfies VisualSpec,
  },
  {
    n: 9, type: "short",
    question: "A chart pattern goes: 25, 35, 45, 55. By how much does it grow, and what is next?",
    answer: "It grows by 10; next is 65", accept: ["grows by 10; 65", "10; 65"],
    hints: [
      "Find the step: 25 -> 35.",
      "The step is +10 - a column pattern.",
      "Add the step to 55 for the next number.",
    ],
    wrongFeedback:
      "This is one column of the chart: each step down adds 10. Continue with one more +10 step.",
    visual: {
      kind: "numberLine",
      orientation: "vertical",
      min: 20, max: 70,
      points: [
        { value: 25, label: "25" },
        { value: 35, label: "35" },
        { value: 45, label: "45" },
        { value: 55, label: "55" },
        { value: 65, label: "65" },
      ],
      caption: "25, 35, 45, 55: the column grows by 10. Next is 65.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) What number is right below 72 in the chart? (b) Continue the column pattern: 15, 25, 35, __, __.",
    answer: "(a) 82 (b) 45, 55", accept: ["82; 45, 55", "82. 45, 55", "82, 45, 55"],
    hints: [
      "(a) Below adds how much? (b) What is the step in 15, 25, 35?",
      "(a) +10 from 72. (b) +10 each time.",
      "(a) 72 + 10. (b) Add 10 to 35, then once more.",
    ],
    wrongFeedback:
      "(a) Below = +10. (b) Each number in the column is 10 more than the one above it.",
  },
];

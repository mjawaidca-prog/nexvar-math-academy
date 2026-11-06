// Lesson G3U01 L5 - transcribed from curriculum/content/G3U01-place-value.md
import type { PracticeItem } from "../u04";
import type { G3U01LessonData } from "./index";

export const G3U01L5_GOAL =
  "I can compare and order numbers to 100,000 place by place, and write the comparison with <, > or =. More digits always means a bigger whole number.";

export const G3U01L5_VOCAB = [
  { term: "Compare", def: "to look at two numbers place by place to decide which is greater, which is less, or whether they are equal." },
  { term: "Order", def: "to arrange three or more numbers from least to greatest (or greatest to least)." },
  { term: "Less than (<)", def: "the sign that points at the smaller number: 40,090 < 40,900." },
  { term: "Greater than (>)", def: "the sign that opens toward the bigger number: 40,900 > 40,090." },
];

export const G3U01L5_TEACHING: G3U01LessonData["teaching"] = {
  workedExample:
    "Compare 56,483 and 56,438. Step 1 (count digits): both have 5 digits, so neither wins on size alone. Step 2 (walk the places): ten-thousands 5 = 5; thousands 6 = 6; hundreds 4 = 4; tens: 8 vs 3 — first difference. 8 tens > 3 tens. Step 3 (conclude): 56,483 > 56,438. Everything after the first difference does not matter — the ones digits (3 vs 8) never get a vote.",
  selfExplanation: {
    prompt: "Once the tens place differs, we stop comparing because...",
    choices: [
      "The places to the right are each worth less than one unit of the place that already differs — they can never make up the gap",
      "Comparing is finished after four places by rule",
    ],
    answer: "The places to the right are each worth less than one unit of the place that already differs — they can never make up the gap",
  },
  paired: "Compare: 29,705 ___ 29,750 -> < (hundreds 7 = 7; tens: 0 < 5)",
  faded:
    "\"83,216 and 83,261 agree until the tens place: 1 vs 6, so 83,216 ___ 83,261\" -> <",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["56,483", "56,438"],
      highlightFirstDifference: true,
      caption: "Walk the places: they agree until the tens place — 8 tens beat 3 tens. The ones digits never get a vote.",
    },
    paired: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["29,705", "29,750"],
      highlightFirstDifference: true,
      caption: "First difference is the tens place: 0 < 5, so 29,705 < 29,750.",
    },
  },
};

export const G3U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compare, using <, > or =: 64,517 ___ 64,217.",
    answer: ">",
    hints: [
      "Walk the places from the left — where do the two numbers first disagree?",
      "Ten-thousands 6 = 6 and thousands 4 = 4. The race reaches the hundreds place: 5 against 2.",
      "5 hundreds is more than 2 hundreds, and no later digit can undo that — choose the sign that opens toward the first number: >.",
    ],
    wrongFeedback:
      "Walk the places until the numbers first disagree. They agree in ten-thousands and thousands, then the hundreds place decides it: 5 hundreds against 2 hundreds. Nothing after that place can undo the decision — 64,517 is greater.",
  },
  {
    n: 2, type: "short",
    question: "Compare, using <, > or =: 9,876 ___ 10,234.",
    answer: "<",
    hints: [
      "Before walking any places, count the digits in each number.",
      "9,876 has 4 digits; 10,234 has 5. For whole numbers, what does more digits always mean?",
      "The 5-digit number is bigger — choose the sign that points at the smaller number.",
    ],
    wrongFeedback:
      "Count digits before walking places. 9,876 has four digits and 10,234 has five — for whole numbers, more digits always means a bigger number, so 9,876 is less, however large its digits look.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is the greatest?",
    choices: ["87,899", "88,099", "87,989", "88,909"], answer: "88,909",
    hints: [
      "Compare the ten-thousands and thousands first: which options start with 88 thousand?",
      "B and D start with 88. Between them, walk to the hundreds place: 0 against 9.",
      "The option with 9 hundreds is the greatest — pick it.",
    ],
    wrongFeedback:
      "Compare place by place, biggest place first. Only 88,099 and 88,909 reach 88 thousand; between them the hundreds place decides: 9 hundreds beats 0 hundreds.",
  },
  {
    n: 4, type: "short",
    question: "Order from least to greatest: 63,240; 63,024; 63,402.",
    answer: "63,024; 63,240; 63,402", accept: ["63,024, 63,240, 63,402"],
    hints: [
      "All three agree in ten-thousands and thousands. Which place separates them first?",
      "Hundreds digits: 2, 0, 4. The 0-hundreds number is smallest, the 4-hundreds number is biggest.",
      "Write the three numbers in hundreds order: 0, then 2, then 4.",
    ],
    wrongFeedback:
      "All three numbers agree until the hundreds place, so the hundreds digits do the sorting: 0 (63,024), then 2 (63,240), then 4 (63,402). The tens and ones digits never get a vote.",
    visual: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["63,240", "63,024", "63,402"],
      highlightFirstDifference: true,
      caption: "The ten-thousands and thousands places agree — the hundreds place sorts them: 0, then 2, then 4.",
    },
  },
  {
    n: 5, type: "short",
    question: "Town A has 32,150 people. Town B has 32,510 people. Which town has more people?",
    answer: "Town B", accept: ["B", "town B"],
    hints: [
      "Walk the places of 32,150 and 32,510 from the left — where do they first disagree?",
      "They agree until the hundreds place: 1 against 5.",
      "The town whose number has 5 hundreds is bigger — name it.",
    ],
    wrongFeedback:
      "The numbers agree until the hundreds place: Town A has 1 hundred, Town B has 5 hundreds. Five hundreds is more, so Town B — 32,510 — has more people.",
  },
  {
    // Converted from an open short-answer item to MC: the grader does exact string
    // matching, so only the exemplar "45,050" would ever score and any other correct
    // in-range answer (45,001 to 45,099) would be marked wrong. Distractors each fail
    // for a distinct reason: 44,990 is below the range, 45,100 is the endpoint, 45,200 is above.
    n: 6, type: "mc",
    question: "Which number is between 45,000 and 45,100?",
    choices: ["45,050", "44,990", "45,100", "45,200"], answer: "45,050",
    hints: [
      "\"Between\" means bigger than 45,000 and smaller than 45,100 — what must the ten-thousands, thousands and hundreds digits be?",
      "The number must start 45,0 — hundreds digit 0 — with tens and ones free.",
      "Pick any tens and ones digits (not both zero at the low end: 45,000 itself is not between) and choose the number.",
    ],
    wrongFeedback:
      "Between means strictly inside: bigger than 45,000 and smaller than 45,100, with both endpoints excluded. 45,100 is the endpoint itself, 44,990 is below it and 45,200 is above — only 45,050 sits inside.",
  },
  {
    n: 7, type: "mc",
    question: "Which sign makes this true? 71,306 ___ 71,360",
    choices: [">", "<", "=", "+"], answer: "<",
    hints: [
      "Walk the places: the numbers agree until which place?",
      "Tens: 0 against 6. The first number has fewer tens.",
      "Choose the sign that says the first number is smaller.",
    ],
    wrongFeedback:
      "The numbers agree until the tens place: 0 tens against 6 tens. The first number is smaller there, and no later digit can undo a first difference — the sign is <.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam wrote: \"9,999 > 10,000, because 9s are the biggest digits.\" Find Sam's mistake and write the correct comparison.",
    answer: "9,999 < 10,000", accept: ["Sam compared digit size, but digit COUNT decides first: 10,000 has five digits and 9,999 has only four, and for whole numbers more digits always means a bigger number. The correct comparison is 9,999 < 10,000."],
    hints: [
      "Count the digits in each number before looking at any digit's size.",
      "For whole numbers, five digits beat four digits — the biggest four-digit number, 9,999, is still one less than the smallest five-digit number, 10,000.",
      "Write the corrected comparison with the sign pointing at the smaller number.",
    ],
    wrongFeedback:
      "9 is the biggest digit, but 9,999 still loses to 10,000. Count the digits first — for whole numbers, more digits always means a bigger number.",
  },
  {
    n: 9, type: "short",
    question: "Three rinks hold 18,090, 18,900 and 18,009 fans. Order the rinks from smallest to largest.",
    answer: "18,009; 18,090; 18,900", accept: ["18,009, 18,090, 18,900"],
    hints: [
      "All three numbers start with 18 thousand. Which place separates them first?",
      "Hundreds digits: 0, 9, 0. The 9-hundreds rink is largest. The other two tie at hundreds — walk to their tens: 0 against 9.",
      "Write the order: the 0-tens number, then the 9-tens number, then the 9-hundreds number.",
    ],
    wrongFeedback:
      "The hundreds place splits them first: 18,900 has 9 hundreds and is largest. The other two tie at 0 hundreds, so the tens place decides: 18,009 (0 tens) comes before 18,090 (9 tens).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Order from greatest to least: 99,909; 99,990; 99,099; 100,000.",
    answer: "100,000; 99,990; 99,909; 99,099", accept: ["100,000, 99,990, 99,909, 99,099"],
    hints: [
      "Sort by digit count first: for whole numbers, more digits means a bigger number. One number here has six digits. Where must it go in a greatest-to-least order?",
      "The three five-digit numbers agree until the hundreds place: 9, 9, 0. The 0-hundreds number is smallest of the three; the other two tie until the tens place: 9 against 0.",
      "Write the full order: the six-digit number, then the 99,9- number with 9 tens, then the one with 0 tens, then the 0-hundreds number.",
    ],
    wrongFeedback:
      "Digit count decides first for whole numbers: the six-digit 100,000 goes first. Among the five-digit numbers, hundreds put 99,099 (0 hundreds) last, and tens separate 99,990 (9 tens) from 99,909 (0 tens).",
  },
];

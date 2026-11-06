// Lesson G2U10 L4 - transcribed from curriculum/content/G2U10-time-duration.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U10L4_GOAL =
  "I can change weeks into days and years into months.";

export const G2U10L4_VOCAB = [
  { term: "Day", def: "the time from one morning to the next. Days are counted in dates on a calendar." },
  { term: "Week", def: "a group of 7 days. A week is always 7 days long." },
  { term: "Month", def: "one of the 12 parts of a year. Months have 28 to 31 days." },
  { term: "Year", def: "12 months. One year is the time from one birthday to the next." },
];

export const G2U10L4_TEACHING = {
  workedExample:
    "How many days are in 2 weeks? Step 1: One week is a strip of 7 days. Step 2: Two weeks is two strips: 7 + 7. Step 3: 7 + 7 = 14. So 2 weeks = 14 days. Say it plainly: to change weeks into days, add 7 for each week.",
  selfExplanation: {
    prompt: "Why is 2 weeks NOT 10 days?",
    choices: [
      "Each week has 7 days, and 7 + 7 = 14",
      "Weeks are longer than days",
      "Weeks have 5 school days, so 2 weeks is 10 days",
    ],
    answer: "Each week has 7 days, and 7 + 7 = 14",
  },
  paired: "How many days are in 2 weeks and 1 more day? -> 15 days",
  faded:
    "\"1 week = 7 days, so 2 weeks = 7 + ___ = ___ days.\" -> 7; 14",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 2, cols: 7,
      rowLabels: ["Week 1", "Week 2"],
      caption: "One week is a strip of 7 days. Two weeks is two strips: 7 + 7 = 14 days.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rowCounts: [7, 7, 1],
      rowLabels: ["Week 1", "Week 2", "1 more day"],
      caption: "2 weeks and 1 more day: 7 + 7 + 1 = 15 days.",
    } satisfies VisualSpec,
  },
};

export const G2U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many days are in 1 week?",
    answer: "7 days", accept: ["7"],
    hints: [
      "How long is a week, every time?",
      "Picture the week strip and count its day squares.",
      "Count: 1, 2, 3, 4, 5, 6, ___.",
    ],
    wrongFeedback:
      "A week is always 7 days long. Count the squares on a week strip.",
  },
  {
    n: 2, type: "short",
    question: "How many months are in 1 year?",
    answer: "12 months", accept: ["12"],
    hints: [
      "What is a year made of?",
      "The year wheel has one card for each month. Count the cards.",
      "January through December is ___ months.",
    ],
    wrongFeedback:
      "A year is made of 12 months. Count the month cards on the year wheel.",
  },
  {
    n: 3, type: "mc",
    question: "Which is longer?",
    choices: ["1 week", "10 days", "They are the same"], answer: "10 days",
    hints: [
      "The two choices use different units. How can you compare fairly?",
      "Change 1 week into days: 1 week = 7 days.",
      "Now compare 7 days with 10 days. Which is more?",
    ],
    wrongFeedback:
      "Change to the same unit: 1 week is 7 days. Compare 7 days and 10 days: 10 days is longer.",
  },
  {
    n: 4, type: "short",
    question: "A puppy is 4 weeks old. How many days old is the puppy?",
    answer: "28 days", accept: ["28"],
    hints: [
      "How many days are in one week?",
      "The puppy is 4 weeks old, so add 7 four times.",
      "Add: 7 + 7 + 7 + 7 = ___.",
    ],
    wrongFeedback:
      "Add 7 for each week: 7 + 7 + 7 + 7.",
  },
  {
    n: 5, type: "short",
    question: "There are 5 school days in each week. How many school days are in 2 weeks?",
    answer: "10 school days", accept: ["10"],
    hints: [
      "How many school days are in the first week? In the second week?",
      "It is the same each week: 5 school days.",
      "Add: 5 + 5 = ___.",
    ],
    wrongFeedback:
      "Add the school days for each week: 5 + 5.",
  },
  {
    n: 6, type: "short",
    question: "June has 30 days. Is June longer or shorter than 2 weeks?",
    answer: "Longer", accept: ["June is longer"],
    hints: [
      "The units are different. Change 2 weeks into days first.",
      "2 weeks = 14 days. June has 30 days.",
      "Compare 30 and 14. June is ___.",
    ],
    wrongFeedback:
      "Change 2 weeks into days: 14 days. Compare 30 days and 14 days.",
  },
  {
    n: 7, type: "mc",
    question: "A baby is 1 year old. How many months old is the baby?",
    choices: ["7", "12", "30"], answer: "12",
    hints: [
      "Which fact do you need: days in a week, months in a year, or days in a month?",
      "The question asks for months in 1 year.",
      "Count the months on the year wheel: there are ___.",
    ],
    wrongFeedback:
      "One year is 12 months. The other choices are a week in days (7) and a month in days (30).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says 2 weeks is 12 days, because each week has 6 days. How many days are in 2 weeks, really?",
    answer: "Leo's mistake: a week has 7 days, not 6. Right answer: 2 weeks = 7 + 7 = 14 days.",
    accept: ["A week has 7 days, not 6; 2 weeks = 14 days", "14 days"],
    hints: [
      "What number did Leo use for the days in a week?",
      "A week has 7 days - Leo used 6. That is his mistake.",
      "Now fix it: 2 weeks = 7 + 7 = ___ days.",
    ],
    wrongFeedback:
      "Count a week strip: a week always has 7 days. Two weeks is 7 + 7.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2, cols: 7,
      rowLabels: ["Week 1", "Week 2"],
      caption: "Count one row: a week has 7 days \u2014 not 6, Leo. Two weeks: 7 + 7 = 14 days.",
    } satisfies VisualSpec,
  },
  {
    n: 9, type: "short",
    question: "Today is Monday, November 2. The fair is on November 16. How many weeks until the fair?",
    answer: "2 weeks", accept: ["2"],
    hints: [
      "First find how many days away the fair is.",
      "Count on from November 2 to November 16: that is 14 days.",
      "How many weeks make 14 days? 7 + 7 = 14, so it is ___ weeks.",
    ],
    wrongFeedback:
      "Count the days first: November 2 to November 16 is 14 days. 14 days makes 2 weeks.",
    visual: {
      kind: "numberLine",
      min: 0, max: 18, start: 2,
      jumps: [
        { from: 2, to: 9, hops: 7 },
        { from: 9, to: 16, hops: 7 },
      ],
      caption: "Each hop of 7 days is one week. From November 2, two week-hops land on November 16: the fair is 2 weeks away.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Finish both: (a) 3 weeks = ___ days. (b) 2 years = ___ months.",
    answer: "(a) 21 days (b) 24 months",
    accept: ["21 days; 24 months", "21; 24", "21 days, 24 months", "21 days and 24 months"],
    hints: [
      "Do (a) first: how many days in each week?",
      "(a) Add 7 three times: 7 + 7 + 7. (b) Add 12 two times: 12 + 12.",
      "Write both totals: (a) ___ days, (b) ___ months.",
    ],
    wrongFeedback:
      "For (a), add 7 three times: 7 + 7 + 7. For (b), add 12 two times: 12 + 12.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3, cols: 7,
      rowLabels: ["Week 1", "Week 2", "Week 3"],
      caption: "3 weeks: 7 + 7 + 7 = 21 days. (And 2 years = 24 months: 12 + 12.)",
    } satisfies VisualSpec,
  },
];

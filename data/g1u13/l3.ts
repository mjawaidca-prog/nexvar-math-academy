// Lesson G1U13 L3 - transcribed from curriculum/content/G1U13-time-cycles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U13L3_GOAL =
  "I can name the days of the week and the months of the year, in order.";

export const G1U13L3_VOCAB = [
  { term: "Calendar", def: "a chart that shows the days, weeks, and months of a year." },
  { term: "Week", def: "seven days in a row." },
  { term: "Month", def: "one of the twelve parts of a year." },
  { term: "Year", def: "twelve months. Then a new year starts." },
];

const G1U13L3_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "numberLine",
    min: 0,
    max: 8,
    points: [
      {
        value: 1,
        label: "Sunday",
      },
      {
        value: 2,
        label: "Monday",
      },
      {
        value: 3,
        label: "Tuesday",
      },
      {
        value: 4,
        label: "Wednesday",
      },
      {
        value: 5,
        label: "Thursday",
      },
      {
        value: 6,
        label: "Friday",
      },
      {
        value: 7,
        label: "Saturday",
      },
    ],
    caption: "The week strip: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday. After Saturday, the week starts again with Sunday.",
  },
};

export const G1U13L3_TEACHING = {
  workedExample:
    "The week strip. Step 1: The days go in this order: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday. Step 2: Saturday is the last day on the strip. Step 3: After Saturday, the week starts again with Sunday. Say it plainly: a week has 7 days, and the days go around in a cycle.\n\nThe year strip. Step 1: The months go in this order: January, February, March, April, May, June, July, August, September, October, November, December. Step 2: December is the last month on the strip. Step 3: After December, the year starts again with January. Say it plainly: a year has 12 months, and the months go around in a cycle.",
  selfExplanation: {
    prompt: "Why does Sunday come after Saturday?",
    choices: [
      "The week starts over.",
      "Saturday is the last day ever.",
      "Monday comes after Saturday.",
    ],
    answer: "The week starts over.",
  },
  paired: "What day comes after Thursday? -> Friday",
  faded:
    "\"Monday, Tuesday, ___, Thursday.\" -> Wednesday\n\"October, November, ___, January.\" -> December",
  visuals: G1U13L3_VISUALS,
};

export const G1U13L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What day comes after Tuesday?",
    answer: "Wednesday", accept: ["wednesday"],
    hints: [
      "Say the days in order: Sunday, Monday, Tuesday...",
      "Keep going until you pass Tuesday.",
      "The day right after Tuesday starts with W.",
    ],
    wrongFeedback:
      "Say the week strip in order: Sunday, Monday, Tuesday, Wednesday. Stop one step after Tuesday.",
  },
  {
    n: 2, type: "short",
    question: "How many days are in one week?",
    answer: "7",
    hints: [
      "Count the days on the week strip, from Sunday to Saturday.",
      "Count the boxes: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
      "Count the names one more time. The last number you say is the answer.",
    ],
    wrongFeedback:
      "Count the days on the week strip, Sunday to Saturday. There are seven boxes.",
  },
  {
    n: 3, type: "mc",
    question: "Which day comes right before Friday?",
    choices: ["Thursday", "Saturday", "Monday"], answer: "Thursday",
    hints: [
      "Say the days in order and stop just before Friday.",
      "The end of the strip goes: Thursday, Friday, Saturday.",
      "The day just before Friday is the one right before it in the list.",
    ],
    wrongFeedback:
      "Go along the week strip and stop just before Friday. The day before Friday is Thursday.",
  },
  {
    n: 4, type: "short",
    question: "What month comes after June?",
    answer: "July", accept: ["july"],
    hints: [
      "Say the months in order: January, February, March, April, May, June...",
      "Keep going one more month past June.",
      "The month after June starts with Ju.",
    ],
    wrongFeedback:
      "Say the months in order and stop one step after June.",
  },
  {
    n: 5, type: "short",
    question: "What month comes right before December?",
    answer: "November", accept: ["november"],
    hints: [
      "December is the last month. Which month is just before it?",
      "The year ends like this: ..., November, December.",
      "The month right before December starts with N.",
    ],
    wrongFeedback:
      "December is the last month. The month just before it is November.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam says the days: Monday, Tuesday, Thursday, Friday. What day did Sam miss?",
    answer: "Wednesday", accept: ["wednesday"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 6,
      points: [
        {
          value: 1,
          label: "Monday",
        },
        {
          value: 2,
          label: "Tuesday",
        },
        {
          value: 3,
          label: "?",
          tone: "attention",
        },
        {
          value: 4,
          label: "Thursday",
        },
        {
          value: 5,
          label: "Friday",
        },
      ],
      caption: "Sam's days jump from Tuesday to Thursday. The day marked ? is the one he missed.",
    },
    hints: [
      "Say all the days in order.",
      "The full list is: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
      "Sam jumped from Tuesday to Thursday. The day between them is missing.",
    ],
    wrongFeedback:
      "Sam jumped from Tuesday right to Thursday. The day between them is missing.",
  },
  {
    n: 7, type: "mc",
    question: "Which month is the last month of the year?",
    choices: ["November", "December", "January"], answer: "December",
    hints: [
      "Which month is at the very end of the year?",
      "The year ends with November, then one more month.",
      "The last month starts with D.",
    ],
    wrongFeedback:
      "The year ends with December. January starts the new year - it is first, not last.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "December ends the year. Then the year starts again. What is the first month of the new year?",
    answer: "January", accept: ["january"],
    hints: [
      "The months are a cycle. After the last month, we go back to the first.",
      "The first month of every year comes right after December.",
      "The year starts with the month that starts with Ja.",
    ],
    wrongFeedback:
      "The months are a cycle. After the last month (December), we go back to the first month.",
  },
];

// Lesson G2U10 L1 - transcribed from curriculum/content/G2U10-time-duration.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U10L1_GOAL =
  "I can read a calendar date and tell which of two dates comes first.";

export const G2U10L1_VOCAB = [
  { term: "Calendar", def: "a chart that shows the days, weeks, and months of a year in order." },
  { term: "Date", def: "the month, day, and year of one day. Example: September 15, 2026." },
  { term: "Month", def: "one of the 12 parts of a year. September is the 9th month." },
  { term: "Event", def: "something that happens on a day, like a birthday or a book fair." },
];

export const G2U10L1_TEACHING = {
  workedExample:
    "Read this date: September 15, 2026. Step 1: The month is September. September is the 9th month of the year. Step 2: The day is 15 - the 15th day of the month. Step 3: The year is 2026. Step 4: Find the weekday. The Tuesdays in September are 1, 8, 15, 22, 29. 15 is in the Tuesday list, so September 15, 2026 is a Tuesday. Say it plainly: a date has three parts - month, day, year - and the calendar tells us the weekday.",
  selfExplanation: {
    prompt: "Why do we say the month first when we read a date?",
    choices: [
      "The month comes first in the year — the day number only counts inside its month",
      "Because September is the 9th month",
      "The day number tells where the month sits in the year",
    ],
    answer: "The month comes first in the year — the day number only counts inside its month",
  },
  paired: "The Tuesdays are 1, 8, 15, 22, 29. What is the date of the third Tuesday? -> September 15",
  faded:
    "\"The Mondays are 7, 14, 21, 28. The second Monday is September ___.\" -> 14",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 31,
      points: [
        { value: 1, label: "Tue 1" },
        { value: 8, label: "Tue 8" },
        { value: 15, label: "Tue 15", tone: "a" },
        { value: 22, label: "Tue 22" },
        { value: 29, label: "Tue 29" },
      ],
      caption: "The Tuesdays of September: 1, 8, 15, 22, 29. The highlighted 15th is the third Tuesday \u2014 September 15, 2026 is a Tuesday.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 31,
      points: [
        { value: 7, label: "Mon 7" },
        { value: 14, label: "Mon 14", tone: "a" },
        { value: 21, label: "Mon 21" },
        { value: 28, label: "Mon 28" },
      ],
      caption: "The Mondays are 7, 14, 21, 28. The second Monday is September 14.",
    } satisfies VisualSpec,
  },
};

export const G2U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The Book Fair is on Tuesday, September 15. Write the date with numbers: month ___, day ___.",
    answer: "Month 9, day 15", accept: ["9, 15", "9 and 15", "9/15"],
    hints: [
      "A date has three parts. Which part is the month here?",
      "Count the months: January is 1, and September is the 9th month. The day is written right after the month name.",
      "Month = 9. Now find the day number in \"September 15.\"",
    ],
    wrongFeedback:
      "September is the 9th month. The day is the number after the month name: 15.",
  },
  {
    n: 2, type: "short",
    question: "The Tuesdays in September are 1, 8, 15, 22, 29. Picture Day is on the last Tuesday. What is the date?",
    answer: "September 29", accept: ["Sep 29", "29"],
    hints: [
      "What does \"last\" mean in a list?",
      "The Tuesdays are listed in order: 1, 8, 15, 22, 29.",
      "The last Tuesday is the biggest number in the list. Picture Day is September ___.",
    ],
    wrongFeedback:
      "Read the Tuesday list to the end. The last number in the list is the last Tuesday.",
  },
  {
    n: 3, type: "mc",
    question: "Which date comes first?",
    choices: ["September 30", "October 2", "September 12"], answer: "September 12",
    hints: [
      "First compare the months. Which month comes earlier in the year?",
      "September comes before October, so the first date is one of the September dates.",
      "Inside September, compare 30 and 12. The smaller day number comes first.",
    ],
    wrongFeedback:
      "September 12 and September 30 are both in September, which comes before October. Inside one month, the smaller day number comes first: 12.",
  },
  {
    n: 4, type: "short",
    question: "Ana's birthday is September 12. Ben's party is September 21. Whose date comes first?",
    answer: "Ana's (September 12)", accept: ["Ana's", "Ana", "September 12"],
    hints: [
      "Are the two dates in the same month?",
      "Both are in September, so only the day numbers matter.",
      "Compare 12 and 21. The date with 12 comes first - whose date is that?",
    ],
    wrongFeedback:
      "Both dates are in September, so compare the day numbers: 12 comes before 21.",
  },
  {
    n: 5, type: "short",
    question: "Today is Tuesday, September 8. The Book Fair is September 15. How many days until the Book Fair?",
    answer: "7 days", accept: ["7"],
    hints: [
      "Both dates are in September. What do we count from 8 to 15?",
      "Count on with your fingers: 9 is 1 day, 10 is 2 days...",
      "Keep counting on until you reach 15 and say how many counts you made.",
    ],
    wrongFeedback:
      "Count on from 8 to 15, or subtract: 15 - 8. Do not count today.",
    visual: {
      kind: "numberLine",
      min: 5, max: 17, start: 8,
      jumps: [{ from: 8, to: 15, hops: 7 }],
      caption: "From Tuesday, September 8, count the days to September 15: 7 hops \u2014 7 days until the Book Fair.",
    } satisfies VisualSpec,
  },
  {
    n: 6, type: "short",
    question: "Orange Shirt Day is September 30. The next day starts a new month. What is the date of the next day?",
    answer: "October 1", accept: ["Oct 1"],
    hints: [
      "How many days does September have?",
      "September has 30 days, so September 30 is the last day of the month.",
      "The next day is day 1 of the next month. Name that month.",
    ],
    wrongFeedback:
      "September has 30 days, so the day after September 30 is the first day of the next month: October 1.",
  },
  {
    n: 7, type: "mc",
    question: "Which date is in October?",
    choices: ["September 29", "October 2", "September 30"], answer: "October 2",
    hints: [
      "What is the same about two of the dates?",
      "Two dates have the month September. Cross them out.",
      "The date left has a different month name - read it.",
    ],
    wrongFeedback:
      "Read the month name in each date. Only one date has the month October.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai says October 2 comes before September 29, because 2 is less than 29. Is Kai right?",
    answer: "No - September 29 comes first, because September comes before October",
    accept: ["No. September comes before October in the year, so September 29 comes first. The month decides first, not the day number.", "No"],
    hints: [
      "What did Kai compare - the months or the day numbers?",
      "All of September comes before all of October, whatever the day numbers are.",
      "So the September date comes first. Say why in one sentence: September is an earlier ___.",
    ],
    wrongFeedback:
      "Kai compared only the day numbers. Dates are ordered by month first: all of September comes before any day in October.",
  },
  {
    n: 9, type: "short",
    question: "Today is Friday, December 18. A holiday show is on December 25. How many days until the show?",
    answer: "7 days", accept: ["7"],
    hints: [
      "Are both dates in the same month?",
      "Both are in December. Count on from 18: 19 is 1 day, 20 is 2 days...",
      "Keep counting on until 25 and say how many counts you made.",
    ],
    wrongFeedback:
      "Count on from 18 to 25: that is 7 days. Both dates are in December, so only the day numbers change.",
    visual: {
      kind: "numberLine",
      min: 15, max: 27, start: 18,
      jumps: [{ from: 18, to: 25, hops: 7 }],
      caption: "From December 18 to December 25: 7 hops \u2014 7 days until the holiday show.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Put these dates in order from first to last: October 2, September 29, September 12.",
    answer: "September 12, September 29, October 2",
    accept: ["September 12; September 29; October 2", "Sep 12, Sep 29, Oct 2"],
    hints: [
      "Start with the months. Which month comes first in the year?",
      "September comes before October, so both September dates go before October 2.",
      "Now order the two September dates by day number: 12, then 29. Write all three in order.",
    ],
    wrongFeedback:
      "Order by month first: both September dates come before October. Then order the September days: 12 before 29.",
  },
];

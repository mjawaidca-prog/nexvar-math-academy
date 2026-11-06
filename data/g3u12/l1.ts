// Lesson G3U12 L1 - transcribed from curriculum/content/G3U12-telling-time.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U12L1_GOAL =
  "I can explain how seconds, minutes, and hours fit together on an analog clock: the second hand's full turn is 60 seconds = 1 minute, and the minute hand's full turn is 60 minutes = 1 hour.";

export const G3U12L1_VOCAB = [
  { term: "Analog clock", def: "a clock with hands that move around a round face numbered 1 to 12." },
  { term: "Hour hand", def: "the short hand. It points at the hour and creeps slowly from number to number." },
  { term: "Minute hand", def: "the long hand. It points at the minutes and makes one full turn every hour." },
  { term: "Second hand", def: "the thin hand. It moves the fastest and makes one full turn every minute." },
];

export const G3U12L1_TEACHING = {
  workedExample:
    "Watch the second hand on an analog clock. Step 1: The second hand is the thin, fast hand. Start it at the top (12). Step 2: It ticks past every small mark on the face. One full turn passes 60 marks - that is 60 seconds. Step 3: When the second hand finishes one full turn, exactly 1 minute has been measured, and the minute hand has crept forward just one small mark. Say it plainly: 60 seconds = 1 minute. Time does NOT group by 100 like centimetres do - it groups by 60.",
  selfExplanation: {
    prompt: "Why does the second hand make a full turn so much faster than the minute hand?",
    choices: [
      "Because a minute holds 60 seconds - the second hand must fit 60 ticks into the time the minute hand moves one mark",
      "Because seconds are smaller units than minutes",
    ],
    answer: "Because a minute holds 60 seconds - the second hand must fit 60 ticks into the time the minute hand moves one mark",
  },
  paired: "The second hand makes 3 full turns. How many seconds is that? How many minutes? -> 180 seconds - and 180 seconds is 3 minutes, because each turn of 60 seconds is 1 minute",
  faded:
    "\"One full turn of the second hand is 60 seconds, and 60 seconds = ___ minute.\" -> 1",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [{ angle: 360, label: "one full turn — 60 seconds", tone: "a" }],
      caption: "One full turn of the second hand passes all 60 marks on the face: 60 seconds = 1 minute. In that same turn, the minute hand creeps forward just one mark.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: -10, max: 190, step: 30, start: 0,
      points: [{ value: 180, label: "180 seconds = 3 minutes", tone: "result" }],
      jumps: [
        { from: 0, to: 60, label: "turn 1 — 60 seconds" },
        { from: 60, to: 120, label: "turn 2 — 60 seconds" },
        { from: 120, to: 180, label: "turn 3 — 60 seconds" },
      ],
      caption: "Three full turns of the second hand: 60 + 60 + 60 = 180 seconds — and each turn is 1 minute, so that is 3 minutes.",
    } satisfies VisualSpec,
  },
};

export const G3U12L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many seconds are in 1 minute?",
    answer: "60 seconds", accept: ["60"],
    hints: [
      "Think of the second hand making one full turn. How many marks does it pass?",
      "The face has 60 small marks, and the second hand ticks past all of them in one turn - that turn IS one minute.",
      "One minute holds the same number of seconds as the marks in a full turn: 60 of them.",
    ],
    wrongFeedback:
      "Time groups by 60, not by 100. One full turn of the second hand passes 60 marks: 60 seconds = 1 minute.",
  },
  {
    n: 2, type: "short",
    question: "How many minutes are in 1 hour?",
    answer: "60 minutes", accept: ["60"],
    hints: [
      "The minute hand makes one full turn in exactly one hour. How many minute marks does it pass?",
      "Count by 5s around the numbers: at 12 numbers × 5 minutes, the minute hand passes 60 marks.",
      "So an hour holds 60 of the minute hand's marks.",
    ],
    wrongFeedback:
      "One full turn of the minute hand is 60 minutes, and that same turn moves the hour hand one number: 60 minutes = 1 hour.",
  },
  {
    n: 3, type: "mc",
    question: "Which hand on an analog clock moves the fastest?",
    choices: ["The hour hand", "The minute hand", "The second hand", "They all move at the same speed"], answer: "The second hand",
    hints: [
      "Which hand finishes a full turn first - in the shortest time?",
      "The thin hand races around once every minute. The long hand needs an hour; the short hand needs 12 hours.",
      "The hand that turns once every minute is the fastest.",
    ],
    wrongFeedback:
      "The second hand finishes a full turn every minute. The minute hand needs a whole hour for one turn, and the hour hand needs 12 hours. Fastest = second hand.",
  },
  {
    n: 4, type: "short",
    question: "The second hand makes 2 full turns. How many seconds is that?",
    answer: "120 seconds", accept: ["120"],
    visual: {
      kind: "numberLine",
      min: -10, max: 130, step: 30, start: 0,
      points: [{ value: 120, label: "?", tone: "attention" }],
      jumps: [{ from: 0, to: 120, hops: 2 }],
      caption: "Two full turns of the second hand. Each turn is worth the same number of seconds — the total is marked ?.",
    },
    hints: [
      "How many seconds is ONE full turn of the second hand?",
      "One turn = 60 seconds. This question has two turns.",
      "Add the turns: 60 + 60.",
    ],
    wrongFeedback:
      "Each full turn is 60 seconds. Two turns: 60 + 60.",
  },
  {
    n: 5, type: "short",
    question: "A song plays while the minute hand makes one full turn. How many minutes is the song? Write it as minutes and as hours.",
    answer: "60 minutes = 1 hour", accept: ["60 minutes; 1 hour", "60 minutes (1 hour)"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 360, label: "one full turn — 60 minutes = 1 hour", tone: "a" }],
      caption: "One full turn of the minute hand measures 60 minutes — and 60 minutes is the same amount of time as 1 hour.",
    },
    hints: [
      "What does one full turn of the minute hand measure?",
      "One full turn = 60 minutes. And 60 minutes is the same amount as one whole hour.",
      "The song lasts 60 minutes, which is also written as 1 of the bigger unit.",
    ],
    wrongFeedback:
      "One full turn of the minute hand is 60 minutes - and 60 minutes is the same as 1 hour.",
  },
  {
    n: 6, type: "short",
    question: "The hour hand points at 8 and the minute hand points straight up at 12. What time does the clock show?",
    answer: "8:00",
    visual: {
      kind: "clock",
      hour: 8, minute: 0,
      caption: "The clock face: the short hour hand points at 8, and the long minute hand points straight up at 12. A minute hand at 12 means the time is exactly on the hour.",
    },
    hints: [
      "When the minute hand points at 12, how many extra minutes past the hour are there?",
      "Zero extra minutes - the time is exactly on the hour, so the minutes part is :00.",
      "The hour hand points at 8, and the minutes are :00.",
    ],
    wrongFeedback:
      "Minute hand at 12 means exactly on the hour - 0 extra minutes. The hour hand tells the hour: 8.",
  },
  {
    n: 7, type: "mc",
    question: "One full turn of the minute hand is the same amount of time as:",
    choices: ["1 second", "60 seconds", "1 hour", "12 hours"], answer: "1 hour",
    hints: [
      "One full turn of the minute hand = 60 minutes. Which choice equals 60 minutes?",
      "Not B: 60 SECONDS is only one minute - the second hand's turn. Compare 60 minutes with one hour.",
      "60 minutes is exactly the amount in a single hour.",
    ],
    wrongFeedback:
      "The minute hand's full turn is 60 minutes, and 60 minutes = 1 hour. (60 seconds is one full turn of the SECOND hand - a much smaller amount.)",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai says, \"There are 100 seconds in a minute, just like 100 centimetres in a metre.\" Find Kai's mistake.",
    answer: "Time does not group by 100. There are 60 seconds in 1 minute - one full turn of the second hand passes 60 marks, not 100.",
    accept: ["Time groups by 60, not 100: 60 seconds = 1 minute", "60 seconds"],
    hints: [
      "Kai is using the centimetre rule. Does the clock group its units the same way?",
      "Count a full turn of the second hand: it passes 60 marks, not 100. Clock units group by 60.",
      "So one minute holds 60 seconds - Kai's number 100 belongs to metres and centimetres, not to clocks.",
    ],
    wrongFeedback:
      "Kai used the measuring rule for lengths. Clock units group by 60: count the second hand's full turn and you get 60, not 100.",
  },
  {
    n: 9, type: "short",
    question: "During art class, the minute hand makes 3 full turns. For how many hours was the class painting?",
    answer: "3 hours", accept: ["3"],
    visual: {
      kind: "numberLine",
      min: -10, max: 190, step: 30, start: 0,
      points: [{ value: 180, label: "?", tone: "attention" }],
      jumps: [{ from: 0, to: 180, hops: 3 }],
      caption: "Three full turns of the minute hand during art class. Each turn is worth 1 hour — the total, in hours, is marked ?.",
    },
    hints: [
      "What is one full turn of the minute hand worth, in hours?",
      "One turn = 60 minutes = 1 hour. The class lasted 3 turns.",
      "3 turns × 1 hour per turn.",
    ],
    wrongFeedback:
      "Each full turn of the minute hand is 60 minutes = 1 hour. Count the turns: 3 turns = 3 hours.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Answer all three parts. (a) Which hand counts the hours on an analog clock? (b) The minute hand makes 2 full turns. How many hours is that? (c) The second hand makes 1 full turn. How many seconds is that?",
    answer: "(a) The hour hand (the short hand) (b) 2 hours (c) 60 seconds",
    accept: ["Hour hand; 2 hours; 60 seconds", "the hour hand, 2 hours, 60 seconds", "Hour hand. 2 hours. 60 seconds", "Hour hand, 2, 60"],
    hints: [
      "Take the parts one at a time. Which hand is short and points at the hour number?",
      "(b) Each minute-hand turn is worth 1 hour - there are 2 turns. (c) One second-hand turn passes 60 marks.",
      "(a) The short hand. (b) 2 turns is 2 of that unit. (c) The count of one full turn of ticks.",
    ],
    wrongFeedback:
      "(a) The short hand points at the hour. (b) One full turn of the minute hand is 1 hour, so 2 turns is 2 hours. (c) Count the marks in one full turn of the second hand: 60.",
  },
];

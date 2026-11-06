// Lesson G4U11 L3 - transcribed from curriculum/content/G4U11-time-duration.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U11L3_GOAL =
  "I can convert between hours, minutes and seconds using the two facts 1 hour = 60 minutes and 1 minute = 60 seconds - multiplying to go to a smaller unit and grouping by 60 to go to a bigger unit.";

export const G4U11L3_VOCAB = [
  { term: "Convert", def: "to rewrite the same amount in a different unit, like writing 120 minutes as 2 hours. The amount of time does not change; only its name tag changes." },
  { term: "Hour", def: "a unit of time equal to 60 minutes." },
  { term: "Minute", def: "a unit of time equal to 60 seconds. There are 60 minutes in one hour." },
  { term: "Second", def: "the smallest of our three units. There are 60 seconds in one minute, so a second is a very short time - about one heartbeat." },
];

export const G4U11L3_TEACHING = {
  workedExample:
    "Change 3 hours into minutes, and 150 minutes into hours and minutes. Step 1: Hours are the BIG unit, minutes are the SMALL unit. Going big -> small, the number grows: multiply by 60. 3 hours = 3 x 60 = 180 minutes. Step 2: Going small -> big, group by 60. In 150 minutes: 150 / 60 makes 2 whole groups (120 minutes) with 30 minutes left over. Step 3: So 150 minutes = 2 hours 30 minutes. Timeline picture: three hour-blocks, each labelled \"60 minutes,\" make a strip 180 minutes long; below it, a 150-minute strip fills two whole hour-blocks and half of the third. Say it plainly: the number 60 runs this whole lesson. Bigger unit -> smaller unit: multiply by 60. Smaller unit -> bigger unit: make groups of 60.",
  selfExplanation: {
    prompt: "Why does 2 hours become a BIGGER number (120) when we write it in minutes?",
    choices: [
      "Minutes are smaller units, so we need more of them to measure the same time",
      "Because 2 hours is 2 groups of 100 minutes",
    ],
    answer: "Minutes are smaller units, so we need more of them to measure the same time",
  },
  paired: "Change 4 hours into minutes. -> 240 minutes (4 x 60)",
  faded:
    "\"125 minutes: two groups of 60 make 120 minutes, with 5 minutes left over. So 125 minutes = ___ hours ___ minutes.\" -> 2 hours 5 minutes",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: -10, max: 190, step: 30, start: 0,
      points: [
        { value: 60, label: "1 hour" },
        { value: 120, label: "2 hours" },
        { value: 150, label: "150 minutes", tone: "a" },
        { value: 180, label: "3 hours = 180 minutes", tone: "result" },
      ],
      jumps: [{ from: 0, to: 180, hops: 3, label: "60 minutes each" }],
      bracket: { from: 120, to: 150, label: "30 minutes left over" },
      caption: "Three hour-blocks of 60 minutes make a strip 180 minutes long: 3 hours = 180 minutes. Below it, 150 minutes fills two whole hour-blocks and half of the third: 150 minutes = 2 hours 30 minutes.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: -10, max: 250, step: 30, start: 0,
      points: [{ value: 240, label: "240 minutes", tone: "result" }],
      jumps: [{ from: 0, to: 240, hops: 4, label: "60 minutes each" }],
      caption: "Four hour-blocks of 60 minutes: 4 hours = 4 × 60 = 240 minutes.",
    } satisfies VisualSpec,
  },
};

export const G4U11L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many minutes are in 2 hours?",
    answer: "120 minutes", accept: ["120 min", "120"],
    visual: {
      kind: "numberLine",
      min: -10, max: 130, step: 30, start: 0,
      points: [{ value: 120, label: "?", tone: "attention" }],
      jumps: [{ from: 0, to: 120, hops: 2 }],
      caption: "Two hours is two hour-blocks of 60 minutes each. The total, in minutes, is marked ? — multiply, don't add 2 + 60.",
    },
    hints: [
      "Are you going from a bigger unit to a smaller one, or the other way?",
      "Draw two hour-blocks on the timeline and label each block \"60 minutes.\"",
      "The total is 2 x 60 minutes.",
    ],
    wrongFeedback:
      "Each hour is a group of 60 minutes. Two hours means two groups of 60 - multiply, don't add 2 + 60.",
  },
  {
    n: 2, type: "short",
    question: "Write 90 minutes in hours and minutes.",
    answer: "1 hour 30 minutes", accept: ["1 hour and 30 minutes", "90 = 1 hour 30 minutes"],
    visual: {
      kind: "numberLine",
      min: -10, max: 94, step: 30,
      points: [
        { value: 60, label: "1 hour — 60 minutes", tone: "a" },
        { value: 90, label: "90 minutes" },
      ],
      bracket: { from: 60, to: 90, label: "? minutes left over" },
      caption: "One whole group of 60 fits inside 90 minutes. What is left over stays written in minutes — the leftover is bracketed ?.",
    },
    hints: [
      "How many whole groups of 60 can you pull out of 90?",
      "On the timeline, one hour-block (60) fits inside 90, and a piece is left over.",
      "One group comes out; the leftover is 90 - 60 = 30, and it stays written in minutes after the 1 hour.",
    ],
    wrongFeedback:
      "Pull out whole groups of 60 first: 90 holds one group of 60, and the leftover is 30 - the leftover stays in minutes.",
  },
  {
    n: 3, type: "mc",
    question: "5 minutes is the same as:",
    choices: ["50 seconds", "300 seconds", "500 seconds", "60 seconds"], answer: "300 seconds",
    hints: [
      "What is the group size between minutes and seconds?",
      "Picture the second hand making 5 full sweeps, each sweep 60 seconds.",
      "The total is 5 x 60 seconds; pick the option that matches that product.",
    ],
    wrongFeedback:
      "One minute is 60 seconds, so 5 minutes is 5 groups of 60. Options A and C use 10 or 100 as the group size - our group size is 60.",
  },
  {
    n: 4, type: "short",
    question: "Write 1 hour 25 minutes in minutes only.",
    answer: "85 minutes", accept: ["85 min", "85"],
    visual: {
      kind: "numberLine",
      min: -10, max: 90, step: 30,
      points: [
        { value: 60, label: "1 hour = 60 minutes", tone: "a" },
        { value: 85, label: "?", tone: "attention" },
      ],
      bracket: { from: 60, to: 85, label: "25 minutes" },
      caption: "Only the hour part of 1 hour 25 minutes needs converting: the hour-block is worth 60 minutes, and the 25 minutes sit beside it. The total, in minutes only, is marked ?.",
    },
    hints: [
      "Which part of \"1 hour 25 minutes\" needs converting, and which part is already in minutes?",
      "The hour-block is worth 60 minutes; the 25 minutes sit beside it on the timeline.",
      "Add the two pieces: 60 + 25.",
    ],
    wrongFeedback:
      "Change the hour part first (1 hour = 60 minutes), then add the 25 minutes that were already there.",
  },
  {
    n: 5, type: "short",
    question: "A song lasts 3 minutes. How many seconds long is the song?",
    answer: "180 seconds", accept: ["180 s", "180"],
    hints: [
      "A song in minutes - will the number of seconds be bigger or smaller than 3?",
      "Three minute-blocks, each split into 60 second-ticks.",
      "The total is 3 x 60 seconds.",
    ],
    wrongFeedback:
      "Minutes are the bigger unit, seconds the smaller one, so the number of seconds is bigger: multiply 3 by the 60 seconds in each minute.",
  },
  {
    n: 6, type: "short",
    question: "How many hours are in 240 minutes?",
    answer: "4 hours", accept: ["4"],
    visual: {
      kind: "numberLine",
      min: -10, max: 250, step: 30, start: 0,
      points: [{ value: 240, label: "?", tone: "attention" }],
      jumps: [{ from: 0, to: 240, hops: 4 }],
      caption: "Count hour-blocks along the strip: after 1 block 60, after 2 blocks 120, after 3 blocks 180, after 4 blocks 240. How many blocks to reach 240 minutes is marked ?.",
    },
    hints: [
      "Minutes -> hours is small -> big. What do you do with groups of 60?",
      "Count hour-blocks along the timeline: after 1 block 60, after 2 blocks 120, after 3 blocks 180, after 4 blocks 240.",
      "240 is reached after exactly 4 groups of 60, with nothing left over.",
    ],
    wrongFeedback:
      "Group the minutes by 60: count how many whole groups of 60 fit into 240 (60, 120, 180, 240).",
  },
  {
    n: 7, type: "short",
    question: "Write 145 seconds in minutes and seconds.",
    answer: "2 minutes 25 seconds", accept: ["2 min 25 s", "2 minutes and 25 seconds"],
    visual: {
      kind: "numberLine",
      min: -10, max: 150, step: 30,
      points: [
        { value: 60, label: "1 minute — 60 seconds", tone: "a" },
        { value: 120, label: "2 minutes — 120 seconds", tone: "a" },
        { value: 145, label: "145 seconds" },
      ],
      bracket: { from: 120, to: 145, label: "? seconds left over" },
      caption: "Two whole groups of 60 fit in 145 seconds; a third group would need 180 — too many. The seconds left over are bracketed ?.",
    },
    hints: [
      "How many whole groups of 60 fit in 145 before the groups stop fitting?",
      "Two sweeps of the second hand use 120 seconds; a third sweep would need 180, which is too many.",
      "Whole minutes: 2. Leftover seconds: 145 - 120.",
    ],
    wrongFeedback:
      "Two groups of 60 make 120 seconds; the rest (145 - 120) stays as seconds. A third group of 60 does not fit.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom changes 2 hours into minutes. He says, \"2 hours = 200 minutes, because hours work like hundreds.\" Find Tom's mistake and give the correct conversion.",
    answer: "120 minutes", accept: ["An hour is 60 minutes, not 100 minutes - time groups by 60, not by 100. Correct: 2 hours = 2 x 60 = 120 minutes.", "2 hours = 120 minutes"],
    visual: {
      kind: "numberLine",
      min: -10, max: 210, step: 30,
      points: [
        { value: 60, label: "1 hour — 60 minutes", tone: "a" },
        { value: 120, label: "?", tone: "attention" },
        { value: 200, label: "200 minutes — Tom's answer", tone: "b", labelSide: "below" },
      ],
      caption: "Time's hour-block holds 60 minutes, not 100. Two blocks of 60 land on the mark labelled ? — Tom's 200 sits far past it, because he built his answer from groups of 100.",
    },
    hints: [
      "What group size did Tom use, and what group size does time actually use?",
      "Tom built his answer from groups of 100 (2 x 100). Time's hour-block on the timeline holds 60 minutes, not 100.",
      "Rebuild with two groups of 60: 60 + 60.",
    ],
    wrongFeedback:
      "Check Tom's group size against the fact from the lesson: how many minutes are in ONE hour? Then rebuild his answer with groups of that size.",
  },
  {
    n: 9, type: "short",
    question: "Film A lasts 95 minutes. Film B lasts 1 hour 40 minutes. Which film is longer, and by how much?",
    answer: "Film B is longer by 5 minutes", accept: ["Film B is longer by 5 minutes (95 min vs 100 min)", "Film B, by 5 minutes"],
    visual: {
      kind: "numberLine",
      min: -10, max: 104, step: 10,
      points: [
        { value: 95, label: "Film A — 95 minutes", tone: "a" },
        { value: 100, label: "Film B — ? minutes", tone: "b" },
      ],
      bracket: { from: 95, to: 100, label: "difference — ? minutes" },
      caption: "The two films wear different name tags, so first rewrite Film B (1 hour 40 minutes) in minutes only — its landing is marked ?. Then compare the two landings: the difference is bracketed ?.",
    },
    hints: [
      "Can you compare 95 and \"1 hour 40\" fairly while they wear different name tags?",
      "Convert Film B into minutes only: its hour-block is 60 minutes, plus 40 more.",
      "Film B is 100 minutes; compare 95 and 100 and subtract the smaller from the larger.",
    ],
    wrongFeedback:
      "The two films wear different name tags. Convert Film B first: 1 hour 40 minutes = 60 + 40 = 100 minutes, then compare and subtract.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Write 2 minutes 45 seconds in seconds only. (b) A stopwatch shows 300 seconds. Write that time in minutes.",
    answer: "(a) 165 seconds (b) 5 minutes", accept: ["165 seconds; 5 minutes", "(a) 165 seconds; (b) 5 minutes"],
    hints: [
      "For (a), which part converts and which part is already seconds? For (b), what grouping question are you asking about 300?",
      "(a) Two minute-blocks are 2 x 60 seconds, with 45 loose seconds beside them. (b) Count groups of 60 along a timeline until you reach 300.",
      "(a) Add 120 + 45. (b) The count of groups is 300 / 60.",
    ],
    wrongFeedback:
      "(a) Split it: convert the 2 minutes (2 x 60) and then add the 45 seconds that were already there. (b) Count groups of 60 inside 300: 60, 120, 180, 240, 300 - how many groups is that?",
  },
];

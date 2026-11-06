// Lesson G3U12 L2 - transcribed from curriculum/content/G3U12-telling-time.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U12L2_GOAL =
  "I can read a clock two ways: as minutes past the hour (like '15 minutes past 7') and as minutes until the next hour (like '15 minutes until 8') - and I know the two numbers always add to 60.";

export const G3U12L2_VOCAB = [
  { term: "Minutes past", def: "how many minutes have gone by since the hour started. \"20 minutes past 4\" is 4:20." },
  { term: "Minutes until", def: "how many minutes are left before the next hour starts. \"10 minutes until 5\" is 4:50." },
  { term: "Next hour", def: "the hour that is coming. After 4 comes 5, so at 4:50 the next hour is 5." },
  { term: "On the hour", def: "exactly at the start of an hour, when the minute hand points at 12: 3:00, 7:00." },
];

export const G3U12L2_TEACHING = {
  workedExample:
    "Read this clock: the hour hand is just past 7, and the minute hand points at 3. Step 1: The hour hand is just past 7, so the hour is 7. Step 2: The minute hand counts by 5s. At the 1 it means 5 minutes, at the 2 it means 10 minutes, at the 3 it means 3 × 5 = 15 minutes. Step 3: Say it two ways: the time is 7:15, and it is \"15 minutes past 7.\" Say it plainly: the minute hand NEVER means its number as minutes. Multiply the number by 5 - that is the minutes past the hour.",
  selfExplanation: {
    prompt: "Why does a minute hand pointing at 5 mean 25 minutes, not 5 minutes?",
    choices: [
      "Each number on the clock stands for 5 minutes, and 5 × 5 = 25",
      "Because the hand points at the minutes number",
    ],
    answer: "Each number on the clock stands for 5 minutes, and 5 × 5 = 25",
  },
  paired: "The hour hand is just past 4 and the minute hand points at 8. Write the time and say it as minutes past. -> 4:40 - 40 minutes past 4 (8 × 5 = 40)",
  faded:
    "\"The minute hand points at 6. Minutes past the hour = 6 × 5 = ___ minutes.\" -> 30",
  visuals: {
    workedExample: {
      kind: "clock",
      hour: 7, minute: 15,
      caption: "The clock: the hour hand is just past 7 — it has started its creep toward 8 — and the minute hand points at 3. Count by 5s to the 3: 5, 10, 15 — the time is 7:15, 15 minutes past 7.",
    } satisfies VisualSpec,
    paired: {
      kind: "clock",
      hour: 4, minute: 40,
      caption: "The hour hand is just past 4, and the minute hand points at 8: 8 × 5 = 40 minutes past — the time is 4:40.",
    } satisfies VisualSpec,
  },
};

export const G3U12L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The hour hand is just past 9 and the minute hand points at 2. Write the time, and say how many minutes past 9 it is.",
    answer: "9:10 - 10 minutes past 9", accept: ["9:10; 10 minutes past 9"],
    visual: {
      kind: "clock",
      hour: 9, minute: 10,
      caption: "The hour hand is just past 9 — the hour is still 9. The minute hand points at 2: count by 5s — 5, 10 — so it is 10 minutes past 9.",
    },
    hints: [
      "The minute hand's number is not the minutes. What do you do to the number?",
      "Multiply the number by 5, counting by 5s around the face: at the 1 it is 5, at the 2 it is…",
      "2 × 5 gives the minutes past, and the hour hand just past 9 keeps the hour at 9.",
    ],
    wrongFeedback:
      "The number is not the minutes. Multiply by 5: at the 2, minutes = 2 × 5 = 10. The hour hand just past 9 keeps the hour at 9.",
  },
  {
    n: 2, type: "short",
    question: "A digital clock shows 3:35. How many minutes past 3 is it?",
    answer: "35 minutes past 3", accept: ["35", "35 minutes"],
    visual: {
      kind: "numberLine",
      min: -2, max: 62, step: 5,
      points: [
        { value: 0, label: "3:00" },
        { value: 35, label: "35 minutes past 3", tone: "a" },
        { value: 60, label: "4:00" },
      ],
      jumps: [{ from: 0, to: 35, label: "minutes past" }],
      caption: "On a digital clock the number after the colon counts the minutes since the hour started: 3:35 is 35 minutes past 3.",
    },
    hints: [
      "On a digital clock, which part of 3:35 tells the minutes past the hour?",
      "The hour is 3; the number after the colon counts the minutes since 3:00.",
      "That number is the minutes past 3 - read it straight off.",
    ],
    wrongFeedback:
      "The number after the colon IS the minutes past the hour on a digital clock: 35 minutes past 3.",
  },
  {
    n: 3, type: "mc",
    question: "The minute hand points at 11. How many minutes past the hour is it?",
    choices: ["11 minutes", "50 minutes", "55 minutes", "5 minutes"], answer: "55 minutes",
    visual: {
      kind: "clock",
      hour: 12, minute: 55,
      caption: "The minute hand points at 11 — the last number before the turn completes. The number itself is never the minutes: count by 5s around the face to the 11.",
    },
    hints: [
      "Never answer with the hand's number itself. What operation turns a clock number into minutes?",
      "Multiply by 5. Count by 5s up to 11 if you need to: 5, 10, 15, …",
      "11 × 5 is the minutes past - one number short of a full turn of 60.",
    ],
    wrongFeedback:
      "Multiply the number by 5: 11 × 5 = 55. It is never the number itself (not 11), and the 10 would be 50, not the 11.",
  },
  {
    n: 4, type: "short",
    question: "A clock shows 25 minutes past 8. How many minutes until 9 is it?",
    answer: "35 minutes until 9", accept: ["35", "35 minutes"],
    visual: {
      kind: "numberLine",
      min: -2, max: 62, step: 5,
      points: [
        { value: 0, label: "0 minutes past" },
        { value: 25, label: "25 minutes past", tone: "a" },
        { value: 60, label: "the next hour" },
      ],
      bracket: { from: 25, to: 60, label: "? minutes until" },
      caption: "Minutes past and minutes until fill the whole hour together: past + until = 60. The past part is 25 — the part still to go is bracketed ?.",
    },
    hints: [
      "For one clock reading, minutes past and minutes until fill the whole hour together. How many minutes are in the whole hour?",
      "Past + until = 60. You know past = 25.",
      "Until = 60 − 25.",
    ],
    wrongFeedback:
      "Past + until = 60 for one reading. 60 − 25 = 35.",
  },
  {
    n: 5, type: "short",
    question: "The lunchroom clock shows 12:45. How many minutes until 1 is it?",
    answer: "15 minutes until 1", accept: ["15", "15 minutes"],
    visual: {
      kind: "numberLine",
      min: -2, max: 62, step: 5,
      points: [
        { value: 0, label: "12:00" },
        { value: 45, label: "45 minutes past 12", tone: "a" },
        { value: 60, label: "1:00" },
      ],
      bracket: { from: 45, to: 60, label: "? minutes until 1" },
      caption: "12:45 is 45 minutes past 12. The stretch left before 1:00 is bracketed ? — past and until always add to 60.",
    },
    hints: [
      "First say 12:45 as minutes past 12: the :45 is the past part.",
      "Then use past + until = 60 to find the minutes left before 1.",
      "Until = 60 − 45.",
    ],
    wrongFeedback:
      "12:45 is 45 minutes past 12. Until the next hour (1): 60 − 45 = 15.",
  },
  {
    n: 6, type: "short",
    question: "The hour hand is almost at 6 and the minute hand points at 10. Write the time, and say how many minutes until 6 it is.",
    answer: "5:50 - 10 minutes until 6", accept: ["5:50; 10 minutes until 6"],
    visual: {
      kind: "clock",
      hour: 5, minute: 50,
      caption: "The hour hand is ALMOST at 6 but has not reached it — the hour is still 5. The minute hand points at 10: 10 × 5 = 50 minutes past, so the time is 5:50 — 10 minutes until 6.",
    },
    hints: [
      "The minute hand at 10 means how many minutes past? And has the hour hand reached 6 yet?",
      "10 × 5 = 50 minutes past, and \"almost at 6\" means the hour is still 5.",
      "The time is 5:50; minutes until 6 = 60 − 50.",
    ],
    wrongFeedback:
      "Minutes past: 10 × 5 = 50, and the hour hand has not reached 6, so the hour is still 5: 5:50. Until 6: 60 − 50 = 10.",
  },
  {
    n: 7, type: "mc",
    question: "Which clock shows \"20 minutes until 5\"?",
    choices: ["4:20", "5:20", "4:40", "5:40"], answer: "4:40",
    hints: [
      "\"Until 5\" - is the hour 5 already, or still 4?",
      "Still 4. Now turn \"20 until\" into \"past\": past = 60 − 20 = 40 minutes past 4.",
      "The clock shows hour 4 with :40 minutes.",
    ],
    wrongFeedback:
      "\"Until 5\" means the hour is still 4, and 60 − 20 = 40 minutes are past: 4:40. At 4:20 it is 40 minutes until 5, not 20.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Zoe reads a clock whose minute hand points at 4 and says, \"It is 4 minutes past the hour.\" Find Zoe's mistake and give the correct minutes past.",
    answer: "The minute hand's number is not the minutes. Each number stands for 5 minutes: 4 × 5 = 20, so it is 20 minutes past the hour.",
    accept: ["20 minutes past the hour", "Each number = 5 minutes: 4 × 5 = 20 minutes past"],
    visual: {
      kind: "clock",
      hour: 12, minute: 20,
      caption: "The clock Zoe read: the minute hand points at 4. Zoe used the number itself as the minutes — but each number stands for 5 minutes: count by 5s to the 4 — 5, 10, 15, 20.",
    },
    hints: [
      "Zoe read the hand's number as the minutes. What does each number on the face really stand for?",
      "Each number = 5 minutes. Count by 5s to the 4: 5, 10, 15, …",
      "4 × 5 gives the true minutes past.",
    ],
    wrongFeedback:
      "Zoe read the number as minutes. On a clock face, count by 5s to the number: 5, 10, 15, 20 at the 4.",
  },
  {
    n: 9, type: "short",
    question: "The school clock shows 30 minutes past 10. Write the time, and say how many minutes until 11 it is.",
    answer: "10:30 - 30 minutes until 11", accept: ["10:30; 30 minutes until 11"],
    visual: {
      kind: "numberLine",
      min: -2, max: 62, step: 5,
      points: [
        { value: 0, label: "10:00" },
        { value: 30, label: "30 minutes past 10", tone: "a" },
        { value: 60, label: "11:00" },
      ],
      bracket: { from: 30, to: 60, label: "? minutes until 11" },
      caption: "30 minutes past 10 is written 10:30. At the half hour the two sayings meet: the stretch left before 11 is bracketed ?.",
    },
    hints: [
      "\"30 minutes past 10\" written as a time is 10:___. Fill in the minutes.",
      "Until 11 = 60 − minutes past.",
      "60 − 30 - at the half hour the two sayings match.",
    ],
    wrongFeedback:
      "30 minutes past 10 is written 10:30. Until 11: 60 − 30 = 30 - at the half hour, past and until are the same.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The hour hand is just past 2 and the minute hand points at 9. (a) Write the time. (b) Say it as minutes past 2. (c) Say it as minutes until 3. (d) What do your answers to (b) and (c) add to?",
    answer: "(a) 2:45 (b) 45 minutes past 2 (c) 15 minutes until 3 (d) 60",
    accept: ["2:45; 45 minutes past 2; 15 minutes until 3; 60", "2:45, 45, 15, 60", "2:45; 45; 15; 60", "2:45. 45 past. 15 until. 60."],
    visual: {
      kind: "clock",
      hour: 2, minute: 45,
      caption: "The hour hand is just past 2, so the hour is 2. The minute hand points at 9: 9 × 5 = 45 minutes past — 2:45. The minutes until 3 fill the rest of the hour: 45 + 15 = 60.",
    },
    hints: [
      "Work part by part. The hand at 9: multiply by 5 for the minutes past.",
      "(c) Until 3 = 60 − (minutes past). (d) Add your (b) and (c) answers and see what total one full hour forces.",
      "(a) Hour 2, minutes 45. (c) 60 − 45. (d) The total must be the minutes in one hour.",
    ],
    wrongFeedback:
      "(b) The hand at 9 means 9 × 5 = 45 minutes past. (c) Until the next hour: 60 − 45 = 15. (d) Past + until fill one whole hour: 45 + 15 = 60.",
  },
];

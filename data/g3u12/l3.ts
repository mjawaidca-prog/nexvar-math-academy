// Lesson G3U12 L3 - transcribed from curriculum/content/G3U12-telling-time.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U12L3_GOAL =
  "I can tell the time on both analog and digital clocks, and I can say whether a time is a.m. (midnight to noon) or p.m. (noon to midnight) - including noon and midnight themselves.";

export const G3U12L3_VOCAB = [
  { term: "Digital clock", def: "a clock that shows the time in numbers, like 7:15. The number before the colon is the hour; the number after is the minutes." },
  { term: "a.m.", def: "the half of the day from midnight to noon. Morning times are a.m.: breakfast at 7:30 a.m." },
  { term: "p.m.", def: "the half of the day from noon to midnight. Afternoon and evening times are p.m.: supper at 6:00 p.m." },
  { term: "Noon", def: "the middle of the day, 12:00. Noon is written 12:00 p.m." },
];

export const G3U12L3_TEACHING = {
  workedExample:
    "The hour hand is halfway between 10 and 11, and the minute hand points at 6. Step 1: Hour hand halfway past 10 - the hour is 10 (it has not reached 11). Step 2: Minute hand at 6 → 6 × 5 = 30 minutes. Step 3: The time is 10:30 - and a digital clock showing the same moment reads exactly 10:30. Say it plainly: analog and digital clocks tell the SAME time. The hour hand's position (just past, halfway, almost at) always agrees with the digital hour, and the minute hand's number × 5 always agrees with the digital minutes. One warning: on a digital clock, 4:07 means 7 minutes past - the minute hand sits just past the 1 (5 minutes), NOT at the 7.",
  selfExplanation: {
    prompt: "A digital clock shows 4:07. Why is the minute hand NOT pointing at the 7?",
    choices: [
      "07 means 7 minutes past, and 7 minutes is just past the 1 (which means 5 minutes) - the hand points at the 7 only for 35 minutes",
      "Digital clocks use a different minute scale",
    ],
    answer: "07 means 7 minutes past, and 7 minutes is just past the 1 (which means 5 minutes) - the hand points at the 7 only for 35 minutes",
  },
  paired: "The hour hand is just past 12 and the minute hand points at 4. Write the time as a digital clock would show it. -> 12:20 (4 × 5 = 20)",
  faded:
    "\"A digital clock shows 9:55. On an analog clock the hour hand is almost at ___ and the minute hand points at ___.\" -> 10; the 11 (11 × 5 = 55)",
  visuals: {
    workedExample: {
      kind: "clock",
      hour: 10, minute: 30,
      caption: "The analog clock reads 10:30: the hour hand is halfway between 10 and 11 — past 10, not yet at 11 — and the minute hand points at 6 (6 × 5 = 30). A digital clock shows this same moment as 10:30.",
    } satisfies VisualSpec,
    paired: {
      kind: "clock",
      hour: 12, minute: 20,
      caption: "The hour hand is just past 12 and the minute hand points at 4: 4 × 5 = 20 minutes. The time is 12:20 — just as a digital clock would write it.",
    } satisfies VisualSpec,
  },
};

export const G3U12L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The hour hand is just past 3 and the minute hand points at 5. Write the time.",
    answer: "3:25",
    visual: {
      kind: "clock",
      hour: 3, minute: 25,
      caption: "The hour hand is just past 3 — the hour is 3. The minute hand points at 5: 5 × 5 = 25 minutes.",
    },
    hints: [
      "Find the minutes first: the hand is at 5, so multiply 5 × 5.",
      "That gives 25 minutes. Now the hour: the hour hand is JUST past 3 - has it reached 4?",
      "Hour 3, minutes 25.",
    ],
    wrongFeedback:
      "Minutes: 5 × 5 = 25. The hour hand just past 3 keeps the hour at 3: 3:25.",
  },
  {
    n: 2, type: "short",
    question: "A digital clock shows 11:40. On an analog clock showing the same time, at which number does the minute hand point?",
    answer: "The 8", accept: ["8", "the 8"],
    visual: {
      kind: "numberLine",
      min: -2, max: 62, step: 5,
      points: [
        { value: 5, label: "1" },
        { value: 10, label: "2" },
        { value: 15, label: "3" },
        { value: 20, label: "4" },
        { value: 25, label: "5" },
        { value: 30, label: "6" },
        { value: 35, label: "7" },
        { value: 40, label: "?", tone: "attention" },
      ],
      caption: "Count by 5s along the minute marks: each landing is one more clock number. The landing at 40 minutes is marked ? — that is the number the minute hand points at for 11:40.",
    },
    hints: [
      "On the analog clock, minutes = number × 5. So which number × 5 makes 40?",
      "Count by 5s: 5, 10, 15, 20, 25, 30, 35, 40 - count how many 5s you said.",
      "You said eight 5s to reach 40, so the hand points at that number.",
    ],
    wrongFeedback:
      "Work backwards: 40 minutes ÷ 5 = the 8th number. The minute hand points at the 8.",
  },
  {
    n: 3, type: "mc",
    question: "The hour hand is almost at 9 and the minute hand points at 10. What time is it?",
    choices: ["9:50", "8:50", "10:50", "8:10"], answer: "8:50",
    visual: {
      kind: "clock",
      hour: 8, minute: 50,
      caption: "The trap is on the face: the hour hand is ALMOST at 9 but has not reached it — the hour is the number already passed, 8. The minute hand points at 10: 10 × 5 = 50 minutes.",
    },
    hints: [
      "The trap is the hour. \"Almost at 9\" - has the hour hand REACHED 9?",
      "No - the hour is the number already passed: 8. Minutes: 10 × 5 = 50.",
      "Hour 8, minutes 50.",
    ],
    wrongFeedback:
      "Almost at 9 means the hour is still 8. Minutes: 10 × 5 = 50. So 8:50 - the hour is named by the number the hand has PASSED, not the one it is near.",
  },
  {
    n: 4, type: "short",
    question: "It is 12:00 and everyone is eating lunch. Is this 12:00 a.m. or 12:00 p.m.?",
    answer: "12:00 p.m.", accept: ["p.m.", "12:00 pm", "12:00p.m."],
    visual: {
      kind: "numberLine",
      min: -2, max: 26, step: 12,
      points: [
        { value: 0, label: "midnight — 12:00 a.m." },
        { value: 12, label: "noon — 12:00 p.m.", tone: "a" },
        { value: 24, label: "midnight — 12:00 a.m." },
      ],
      caption: "One day, two halves: midnight to noon is a.m., noon to midnight is p.m. Lunch at 12:00 is noon — the point where the p.m. half begins.",
    },
    hints: [
      "Eating lunch at 12:00 - is that the middle of the day or the middle of the night?",
      "The middle of the day is noon, and noon STARTS the p.m. half.",
      "So lunch's 12:00 takes the label that begins at noon.",
    ],
    wrongFeedback:
      "12:00 at lunchtime is noon, and noon starts the p.m. half of the day. 12:00 a.m. is midnight, in the middle of the night.",
  },
  {
    n: 5, type: "short",
    question: "Tariq eats breakfast at 7:20 in the morning. Write the full time with a.m. or p.m.",
    answer: "7:20 a.m.", accept: ["7:20 am", "7:20a.m."],
    hints: [
      "Which half of the day is morning - the midnight-to-noon half, or the noon-to-midnight half?",
      "Morning is midnight-to-noon: that is the a.m. half.",
      "The numbers stay 7:20; add the morning label.",
    ],
    wrongFeedback:
      "Morning is the a.m. half of the day (midnight to noon). 7:20 in the morning takes a.m.",
  },
  {
    n: 6, type: "short",
    question: "The hour hand is halfway between 6 and 7, and the minute hand points at 6. Write the time.",
    answer: "6:30",
    visual: {
      kind: "clock",
      hour: 6, minute: 30,
      caption: "The hour hand sits halfway between 6 and 7 — it has passed 6 and not reached 7, so the hour is 6. The minute hand points at 6: 6 × 5 = 30 minutes — 6:30.",
    },
    hints: [
      "\"Halfway between 6 and 7\" - which hour has the hand passed, and which has it not reached?",
      "It passed 6 and has not reached 7, so the hour is 6. Minutes: hand at 6 → 6 × 5.",
      "Hour 6, minutes 30.",
    ],
    wrongFeedback:
      "Halfway between 6 and 7 is still hour 6. Minutes: 6 × 5 = 30. So 6:30.",
  },
  {
    n: 7, type: "mc",
    question: "A hockey game starts at 7:00 in the evening. Which is the correct full time?",
    choices: ["7:00 a.m.", "7:00 p.m.", "12:00 p.m.", "12:00 a.m."], answer: "7:00 p.m.",
    hints: [
      "Evening belongs to which half of the day - a.m. (midnight to noon) or p.m. (noon to midnight)?",
      "Evening is after noon, so it is the p.m. half.",
      "Keep the numbers 7:00 and give them the after-noon label.",
    ],
    wrongFeedback:
      "Evening is in the p.m. half (noon to midnight). The clock numbers stay 7:00 - only the label changes.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia writes the time for afternoon reading at 2:10 as \"2:10 a.m.\" Find Mia's mistake and write the correct full time.",
    answer: "Afternoon is the p.m. half of the day, so 2:10 in the afternoon is 2:10 p.m., not a.m.",
    accept: ["2:10 p.m.", "Afternoon is p.m.: 2:10 p.m."],
    visual: {
      kind: "numberLine",
      min: -2, max: 26, step: 12,
      points: [
        { value: 0, label: "midnight" },
        { value: 12, label: "noon" },
        { value: 14, label: "2:10 — afternoon", tone: "a" },
        { value: 24, label: "midnight" },
      ],
      caption: "2:10 in the afternoon sits past noon, in the second half of the day. Everything after noon takes the p.m. label — Mia's numbers were right, her label was not.",
    },
    hints: [
      "Mia's numbers 2:10 are fine. What is wrong - the numbers, or the label?",
      "Afternoon comes AFTER noon. a.m. covers only midnight to noon; after noon everything is p.m.",
      "So afternoon 2:10 takes the p.m. label.",
    ],
    wrongFeedback:
      "a.m. ends at noon. Anything after noon - all afternoon and evening - is p.m. Mia kept the numbers right but chose the wrong half of the day.",
  },
  {
    n: 9, type: "short",
    question: "The library opens at 9:00 in the morning. Story time is at 3:30 in the afternoon. Write both full times with a.m. or p.m.",
    answer: "9:00 a.m.; 3:30 p.m.", accept: ["9:00 a.m. and 3:30 p.m.", "9:00 am; 3:30 pm"],
    visual: {
      kind: "numberLine",
      min: -2, max: 26,
      points: [
        { value: 9, label: "9:00 — morning", tone: "a" },
        { value: 12, label: "noon" },
        { value: 15.5, label: "3:30 — afternoon", tone: "b" },
      ],
      caption: "9:00 in the morning sits before noon; 3:30 in the afternoon sits after noon. Morning takes one label, afternoon the other.",
    },
    hints: [
      "Sort the two events: which is in the midnight-to-noon half, and which is after noon?",
      "9:00 in the morning is before noon → a.m. 3:30 in the afternoon is after noon → p.m.",
      "Write each time with its half-of-day label.",
    ],
    wrongFeedback:
      "Morning → a.m.; afternoon → p.m. The clock numbers do not change - only the labels do.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "In the evening, the hour hand is almost at 5 and the minute hand points at 11. (a) Write the full time with a.m. or p.m. (b) Say the time as minutes until an hour.",
    answer: "(a) 4:55 p.m. (b) 5 minutes until 5",
    accept: ["4:55 p.m.; 5 minutes until 5", "4:55 pm, 5 minutes until 5", "4:55 p.m. 5 minutes until 5", "4:55 pm; 5 until 5"],
    visual: {
      kind: "clock",
      hour: 4, minute: 55,
      caption: "Evening: the hour hand is almost at 5 — so the hour is 4 — and the minute hand points at 11: 11 × 5 = 55 minutes. The full time is 4:55 p.m. — 5 minutes until 5.",
    },
    hints: [
      "Do (a) in pieces: hour first - \"almost at 5\" means which hour? Then minutes: 11 × 5. Then the label: evening.",
      "(b) Minutes until = 60 − minutes past.",
      "(a) Hour 4, minutes 55, evening label. (b) 60 − 55 minutes until the next hour.",
    ],
    wrongFeedback:
      "(a) Almost at 5 means hour 4; minutes 11 × 5 = 55; evening is p.m. (b) 60 − 55 = 5 minutes until the next hour, 5.",
  },
];

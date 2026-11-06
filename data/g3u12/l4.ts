// Lesson G3U12 L4 - transcribed from curriculum/content/G3U12-telling-time.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U12L4_GOAL =
  "I can express a time of day in one 24-hour cycle: hours count 0 to 23 from midnight, so afternoon and evening times add 12 to the hour - and I can change a 24-hour time back to a.m./p.m.";

export const G3U12L4_VOCAB = [
  { term: "24-hour cycle", def: "counting the hours of one whole day from 0 to 23, starting at midnight, with no a.m. or p.m. needed." },
  { term: "Midnight", def: "the middle of the night, where one day ends and the next begins. In the 24-hour cycle it is hour 0." },
  { term: "Noon", def: "the middle of the day. In the 24-hour cycle it is 12:00, the same number as on a 12-hour clock." },
];

export const G3U12L4_TEACHING = {
  workedExample:
    "Lay out one whole day as a line of hours. Step 1: The day starts at midnight. In the 24-hour cycle, midnight is hour 0, so the middle of the night is written like 0:30 or 2:00. Step 2: The morning hours keep their clock numbers: 7:00 a.m. is 7:00, and 11:00 a.m. is 11:00. Noon is 12:00 - the same in both systems. Step 3: After noon the count keeps going instead of starting over: 1:00 p.m. is 13:00, 6:00 p.m. is 18:00, and the day's last hour starts at 23:00 (11:00 p.m.). Then midnight comes and the new day starts again at 0. Say it plainly: the 24-hour cycle never repeats an hour, so it never needs a.m. or p.m. Every time of day has exactly ONE name in the cycle.",
  selfExplanation: {
    prompt: "Why does the 24-hour cycle not need a.m. and p.m.?",
    choices: [
      "Because every hour of the day has its own number from 0 to 23 - no hour name is used twice",
      "Because a.m. and p.m. are only for analog clocks",
    ],
    answer: "Because every hour of the day has its own number from 0 to 23 - no hour name is used twice",
  },
  paired: "Write 5:00 p.m. in the 24-hour cycle. -> 17:00 (5 + 12 = 17)",
  faded:
    "\"8:00 p.m. = 8 + 12 = ___:00 in the 24-hour cycle.\" -> 20",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: -2, max: 25,
      points: [
        { value: 0, label: "midnight — 0:00" },
        { value: 7, label: "7:00 a.m. = 7:00" },
        { value: 11, label: "11:00 a.m. = 11:00" },
        { value: 12, label: "noon — 12:00" },
        { value: 13, label: "1:00 p.m. = 13:00", tone: "a" },
        { value: 18, label: "6:00 p.m. = 18:00", tone: "a" },
        { value: 23, label: "11:00 p.m. = 23:00", tone: "a" },
      ],
      caption: "One whole day on one line, hours 0 to 23 from midnight. Morning hours keep their clock numbers; after noon the count keeps going — 13, 18, 23 — so no hour name is ever used twice and a.m./p.m. are never needed.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: -2, max: 25,
      points: [
        { value: 12, label: "noon — 12:00" },
        { value: 17, label: "5:00 p.m. = 17:00", tone: "result" },
      ],
      jumps: [{ from: 12, to: 17, label: "keep counting past 12" }],
      caption: "After noon the count does not start over: 5:00 p.m. keeps counting past 12 and lands on 17:00.",
    } satisfies VisualSpec,
  },
};

export const G3U12L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 1:00 p.m. in the 24-hour cycle.",
    answer: "13:00",
    hints: [
      "Is 1:00 p.m. before or after noon on the day line?",
      "After noon, so its hour keeps counting past 12 instead of restarting: add 12 to the hour.",
      "1 + 12 gives the new hour; the :00 minutes stay.",
    ],
    wrongFeedback:
      "Afternoon hours add 12: 1 + 12 = 13. The minutes (:00) do not change.",
  },
  {
    n: 2, type: "short",
    question: "Write 9:00 p.m. in the 24-hour cycle.",
    answer: "21:00",
    hints: [
      "Evening = p.m. Where does p.m. sit on the 0–23 line?",
      "In the second half - add 12 to the hour.",
      "9 + 12 gives the 24-hour hour.",
    ],
    wrongFeedback:
      "Evening is p.m., so add 12 to the hour: 9 + 12 = 21.",
  },
  {
    n: 3, type: "mc",
    question: "6:30 p.m. in the 24-hour cycle is:",
    choices: ["6:30", "16:30", "18:30", "12:30"], answer: "18:30",
    hints: [
      "Change the hour only. What is 6 + 12?",
      "That gives 18 for the hour; the minutes (30) ride along unchanged.",
      "Match hour 18 with minutes 30 among the choices.",
    ],
    wrongFeedback:
      "Add 12 to the hour only: 6 + 12 = 18. The minutes stay 30. (16:30 would be 4:30 p.m.)",
  },
  {
    n: 4, type: "short",
    question: "A ferry board shows 15:00. What time is that in a.m./p.m.?",
    answer: "3:00 p.m.", accept: ["3:00 pm", "3:00p.m."],
    hints: [
      "15:00 is past 12 on the day line. Forward or backward - what do you do to get the clock hour?",
      "Subtract 12: 15 − 12 = 3. Past noon also decides the label: p.m.",
      "Hour 3, after noon.",
    ],
    wrongFeedback:
      "15 is past 12, so subtract 12: 15 − 12 = 3, and it is after noon, so p.m.",
  },
  {
    n: 5, type: "short",
    question: "A train leaves at 7:45 p.m. The station board uses the 24-hour cycle. What does the board show?",
    answer: "19:45",
    hints: [
      "7:45 p.m. - the \"p.m.\" tells you which half of the day line it is on. What happens to p.m. hours?",
      "Add 12 to the hour; leave 45 minutes exactly as they are.",
      "7 + 12 gives the board's hour.",
    ],
    wrongFeedback:
      "Add 12 to the hour: 7 + 12 = 19. The minutes (45) stay the same.",
  },
  {
    n: 6, type: "short",
    question: "Write 11:15 a.m. in the 24-hour cycle.",
    answer: "11:15",
    hints: [
      "Careful - is this time before or after noon?",
      "It is a.m., a morning time. Morning hours keep their numbers in the 24-hour cycle (only 12 a.m. changes, to 0).",
      "So 11:15 a.m. is written with the same numbers.",
    ],
    wrongFeedback:
      "Morning hours do not change in the 24-hour cycle - only 12 a.m. does (it becomes 0). 11:15 a.m. stays 11:15.",
  },
  {
    n: 7, type: "mc",
    question: "0:30 in the 24-hour cycle is which a.m./p.m. time?",
    choices: ["12:30 p.m.", "12:30 a.m.", "1:30 a.m.", "11:30 p.m."], answer: "12:30 a.m.",
    visual: {
      kind: "numberLine",
      min: -2, max: 25,
      points: [
        { value: 0, label: "0:30 — just after midnight", tone: "a" },
        { value: 12, label: "noon — 12:00" },
      ],
      caption: "Hour 0 is the first hour of the day — the hour right after midnight, in the middle of the night. On a 12-hour clock that hour is called 12, with the night label.",
    },
    hints: [
      "Hour 0 on the day line is which part of the day - midday, or the middle of the night?",
      "The cycle starts at midnight, so hour 0 is just after midnight. On a 12-hour clock, that hour is called 12 - with the night label.",
      "0:30 is half past the midnight hour.",
    ],
    wrongFeedback:
      "Hour 0 is the first hour after midnight - the middle of the night. On a 12-hour clock that hour is called 12 a.m.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar changes 4:00 p.m. and writes 4:00 in the 24-hour cycle. He says, \"It is still 4 o'clock.\" Find Omar's mistake and write the correct time.",
    answer: "The count does not restart after noon. In the 24-hour cycle, p.m. hours add 12: 4 + 12 = 16, so 4:00 p.m. is 16:00.",
    accept: ["16:00", "p.m. hours keep counting past 12: 4:00 p.m. = 16:00"],
    visual: {
      kind: "numberLine",
      min: -2, max: 25,
      points: [
        { value: 4, label: "4 — a morning hour", tone: "b" },
        { value: 12, label: "noon — 12:00" },
        { value: 16, label: "?", tone: "attention" },
      ],
      caption: "4:00 p.m. does not sit at the morning's 4 — p.m. times live in the second half of the line, past noon. Its landing there is marked ?. Omar kept the morning's number.",
    },
    hints: [
      "Omar says the hour stays 4. On the 0–23 day line, where does 4:00 p.m. actually sit - in the first 12 hours or the second 12?",
      "p.m. times live in the second half of the line. Their hours are counted on past 12: add 12.",
      "4 + 12 gives the hour Omar missed.",
    ],
    wrongFeedback:
      "Omar kept the 12-hour clock's habit of starting over at 1 after noon. The 24-hour cycle keeps counting: after 12 comes 13, 14, 15, 16.",
  },
  {
    n: 9, type: "short",
    question: "A TV guide uses the 24-hour cycle. A game starts at 20:00. What time is that in a.m./p.m.?",
    answer: "8:00 p.m.", accept: ["8:00 pm", "8:00p.m."],
    hints: [
      "20:00 is past 12 on the day line, so it is an after-noon time. How do you get the clock hour back?",
      "Subtract 12 from the hour.",
      "20 − 12 gives the hour; after noon gives the label.",
    ],
    wrongFeedback:
      "20 is past 12, so subtract 12: 20 − 12 = 8, and after noon means p.m.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Write 3:25 p.m. in the 24-hour cycle. (b) A clock board shows 23:10. Write it in a.m./p.m. (c) Write 12:05 a.m. in the 24-hour cycle.",
    answer: "(a) 15:25 (b) 11:10 p.m. (c) 0:05",
    accept: ["15:25; 11:10 p.m.; 0:05", "15:25, 11:10 pm, 00:05", "15:25; 11:10 p.m.; 00:05", "15:25. 11:10 p.m. 0:05", "15:25; 11:10 pm; 0:05"],
    hints: [
      "Three small conversions. (a) p.m. → add 12. (b) Hour past 12 → subtract 12 and label p.m. (c) 12 a.m. is the special one - which hour starts the cycle?",
      "(a) 3 + 12 for the hour, minutes 25 stay. (b) 23 − 12. (c) Midnight's hour is 0.",
      "(a) Hour 15, minutes 25. (b) Hour 11, p.m. (c) Hour 0, minutes 05.",
    ],
    wrongFeedback:
      "(a) Add 12 to the hour: 3 + 12 = 15; minutes stay 25. (b) 23 − 12 = 11, after noon → p.m. (c) 12 a.m. is the midnight hour, which is hour 0 in the cycle: 0:05.",
  },
];

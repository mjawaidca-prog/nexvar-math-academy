// Lesson G4U11 L2 - transcribed from curriculum/content/G4U11-time-duration.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U11L2_GOAL =
  "I can find how long an event lasts by counting on a timeline from the start time to the end time - jumping to the next hour first, then adding whole hours, then the leftover minutes - and I can give the duration in minutes or in hours and minutes.";

export const G4U11L2_VOCAB = [
  { term: "Duration", def: "how long an event lasts, from its start to its end." },
  { term: "Start time", def: "the time an event begins." },
  { term: "End time", def: "the time an event finishes." },
  { term: "Timeline", def: "a number line for time. We draw the start and end as marks and count the jumps between them." },
];

export const G4U11L2_TEACHING = {
  workedExample:
    "A puzzle club starts at 3:40 and ends at 4:15. How long does it last? Step 1: Draw a timeline. Mark the start, 3:40, and the end, 4:15. Step 2: Jump from 3:40 to the next whole hour, 4:00. That jump is 20 minutes (40 + 20 = 60, the top of the hour). Step 3: Jump from 4:00 to 4:15. That jump is 15 minutes. Step 4: Add the jumps: 20 + 15 = 35 minutes. The club lasts 35 minutes. Clock check: on a clock face, the minute hand travels from the 8 (40 minutes) past the top and on to the 3 (15 minutes) - a bit more than half a turn, which matches 35 of 60 minutes. Say it plainly: never count minute by minute. If the end is in the same hour, subtract inside the hour. If it crosses an hour, jump to the next hour first - that jump is always \"60 minus the start minutes.\"",
  selfExplanation: {
    prompt: "Why is the first jump from 3:40 equal to 20 minutes and not 40?",
    choices: [
      "3:40 is already 40 minutes into the hour, so 20 minutes remain to reach 4:00",
      "Because the jump is a quarter of an hour",
    ],
    answer: "3:40 is already 40 minutes into the hour, so 20 minutes remain to reach 4:00",
  },
  paired: "A drawing class starts at 5:25 and ends at 5:50. How long is it? -> 25 minutes (one jump inside the hour: 50 - 25 = 25)",
  faded:
    "\"A walk starts at 6:45 and ends at 7:10. First jump: 6:45 -> 7:00 = 15 minutes. Second jump: 7:00 -> 7:10 = 10 minutes. Total duration: 15 + 10 = ___ minutes.\" -> 25 minutes",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: -2, max: 80, step: 10, start: 40,
      points: [
        { value: 60, label: "4:00" },
        { value: 75, label: "4:15", tone: "result" },
      ],
      jumps: [
        { from: 40, to: 60, label: "+20 min" },
        { from: 60, to: 75, label: "+15 min" },
      ],
      caption: "Puzzle club, 3:40 to 4:15: jump to the next whole hour first — 3:40 to 4:00 is 20 minutes — then 4:00 to 4:15 is 15 minutes. Total duration: 20 + 15 = 35 minutes.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: -2, max: 62, step: 10, start: 25,
      points: [{ value: 50, label: "5:50", tone: "result" }],
      jumps: [{ from: 25, to: 50, label: "+25 min" }],
      caption: "Drawing class, 5:25 to 5:50, never leaves the hour: one jump of 50 − 25 = 25 minutes.",
    } satisfies VisualSpec,
  },
};

export const G4U11L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A story time starts at 4:05 and ends at 4:40. How long does it last?",
    answer: "35 minutes", accept: ["35 min", "35"],
    visual: {
      kind: "numberLine",
      min: -2, max: 62, step: 10, start: 5,
      points: [{ value: 40, label: "4:40" }],
      bracket: { from: 5, to: 40, label: "? minutes" },
      caption: "Story time, 4:05 to 4:40, stays inside the 4 o'clock hour. The gap between the marks is the duration — bracketed ?.",
    },
    hints: [
      "Are the start and end in the same hour? Then what do you subtract?",
      "On the timeline from 4:05 to 4:40, the minute hand moves only inside the 4 o'clock hour.",
      "The duration is 40 - 5 minutes.",
    ],
    wrongFeedback:
      "Both times are inside the same hour, so subtract the minutes: 40 - 5. Counting on from :05, the minute hand travels 35 minutes to reach :40.",
  },
  {
    n: 2, type: "short",
    question: "A swimming lesson starts at 6:30 and ends at 6:55. How long is the lesson?",
    answer: "25 minutes", accept: ["25 min", "25"],
    hints: [
      "Same hour again - count on from the start minutes to the end minutes.",
      "Mark 6:30 and 6:55 on the timeline; the gap is less than half an hour.",
      "The duration is 55 - 30 minutes.",
    ],
    wrongFeedback:
      "Stay inside the hour: count on from 30 minutes to 55 minutes on the timeline.",
  },
  {
    n: 3, type: "mc",
    question: "A movie starts at 7:15 and ends at 7:50. How long is the movie?",
    choices: ["25 minutes", "35 minutes", "45 minutes", "65 minutes"], answer: "35 minutes",
    hints: [
      "Find the gap between :15 and :50 on a clock face.",
      "The minute hand starts at the 3 and ends at the 10 - count the 5-minute stops: 3->10 is 7 stops.",
      "Seven 5-minute stops make 7 x 5 minutes.",
    ],
    wrongFeedback:
      "From :15 to :50 is 35 minutes of travel for the minute hand. Option D adds the two times instead of finding the difference.",
  },
  {
    n: 4, type: "short",
    question: "Gym class starts at 5:45 and ends at 6:20. How long is gym class?",
    answer: "35 minutes", accept: ["35 min", "35"],
    visual: {
      kind: "numberLine",
      min: -2, max: 82, step: 10, start: 45,
      points: [
        { value: 60, label: "6:00" },
        { value: 80, label: "6:20" },
      ],
      jumps: [{ from: 45, to: 60 }, { from: 60, to: 80 }],
      bracket: { from: 45, to: 80, label: "? minutes" },
      caption: "Gym class, 5:45 to 6:20, crosses the hour. Jump to 6:00 first, then to 6:20, and add the jumps — the whole gap is bracketed ?.",
    },
    hints: [
      "Does this duration cross an hour boundary? Where will your first jump land?",
      "Jump from 5:45 up to 6:00 first - that is 60 - 45 minutes - then jump from 6:00 to 6:20.",
      "Add the two jumps: 15 + 20.",
    ],
    wrongFeedback:
      "This one crosses an hour. Jump 5:45 -> 6:00 first (15 minutes), then 6:00 -> 6:20 (20 minutes), and add the jumps.",
  },
  {
    n: 5, type: "short",
    question: "Reading time starts at 10:10 and ends at 10:47. How many minutes do the students read?",
    answer: "37 minutes", accept: ["37 min", "37"],
    visual: {
      kind: "numberLine",
      min: -2, max: 52, step: 10, start: 10,
      points: [
        { value: 40, label: "10:40" },
        { value: 47, label: "10:47" },
      ],
      bracket: { from: 10, to: 47, label: "? minutes" },
      caption: "Reading time, 10:10 to 10:47: count on in friendly chunks — a big jump to 10:40, then a small jump to 10:47. The whole gap is bracketed ?.",
    },
    hints: [
      "Count on from 10:10 in friendly chunks - where is a good first stop?",
      "Stop at 10:40 first: that jump is 30 minutes. A small jump remains to 10:47.",
      "The small jump is 47 - 40 minutes; add it to 30.",
    ],
    wrongFeedback:
      "Count on from 10:10 on the timeline: 10:10 -> 10:40 is 30 minutes, and there are a few minutes more to reach :47.",
  },
  {
    n: 6, type: "short",
    question: "A chess match starts at 8:15 and ends at 9:30. How long is the match? Give your answer in hours and minutes.",
    answer: "1 hour 15 minutes", accept: ["1 hour and 15 minutes"],
    visual: {
      kind: "numberLine",
      min: 10, max: 92, step: 10, start: 15,
      points: [
        { value: 75, label: "9:15" },
        { value: 90, label: "9:30" },
      ],
      jumps: [{ from: 15, to: 75, label: "1 hour" }],
      bracket: { from: 15, to: 90, label: "? — hours and minutes" },
      caption: "Chess match, 8:15 to 9:30: jump one whole hour first, to 9:15, then count what is left to 9:30. Give the whole gap — bracketed ? — in hours and minutes.",
    },
    hints: [
      "The match lasts more than an hour. What is your first, biggest jump?",
      "Jump 8:15 -> 9:15 for one whole hour, then look at what is left between 9:15 and 9:30.",
      "The leftover is 15 minutes, so the duration is one whole hour plus those 15 minutes.",
    ],
    wrongFeedback:
      "Jump one whole hour first (8:15 -> 9:15), then count the minutes left to 9:30, and write the total as hours and minutes.",
  },
  {
    n: 7, type: "short",
    question: "A car ride starts at 2:35 and ends at 4:10. How long is the ride, in minutes?",
    answer: "95 minutes", accept: ["95 min", "95"],
    visual: {
      kind: "numberLine",
      min: 30, max: 132, step: 10, start: 35,
      points: [
        { value: 95, label: "3:35" },
        { value: 120, label: "4:00" },
        { value: 130, label: "4:10" },
      ],
      bracket: { from: 35, to: 130, label: "? minutes" },
      caption: "Car ride, 2:35 to 4:10: one whole-hour jump, then a jump to the top of the next hour, then the rest. Add all three jumps — the whole gap is bracketed ?.",
    },
    hints: [
      "Plan three jumps: one whole hour, then to the next hour top, then the rest.",
      "2:35 -> 3:35 is 60 minutes; 3:35 -> 4:00 is 25 minutes; 4:00 -> 4:10 is 10 minutes.",
      "Add the three jumps: 60 + 25 + 10.",
    ],
    wrongFeedback:
      "Use three jumps: 2:35 -> 3:35 (one hour), then 3:35 -> 4:00, then 4:00 -> 4:10. Add all three jumps.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya finds the duration from 2:50 to 3:25 by subtracting the times like plain numbers: 325 - 250 = 75. She says the event lasted 75 minutes. Find Maya's mistake and give the correct duration.",
    answer: "35 minutes", accept: ["Times are not plain numbers - an hour holds 60 minutes, not 100, so you cannot borrow 100 across the hour. Counting on: 2:50 -> 3:00 is 10 minutes and 3:00 -> 3:25 is 25 minutes, so the correct duration is 35 minutes.", "35 min"],
    visual: {
      kind: "numberLine",
      min: 40, max: 92, step: 10, start: 50,
      points: [
        { value: 60, label: "3:00" },
        { value: 85, label: "3:25" },
      ],
      bracket: { from: 50, to: 85, label: "the whole gap — ? minutes" },
      caption: "Look at the whole gap from 2:50 to 3:25: it fits INSIDE one hour, so it cannot be 75 minutes. Maya subtracted the times like plain numbers — count on in jumps instead: to 3:00, then to 3:25.",
    },
    hints: [
      "Maya's answer is 75 minutes - longer than an hour. Can an event from 2:50 to 3:25 last longer than an hour?",
      "Put both times on the timeline: the whole gap fits between 2:50 and 3:25, well inside one hour.",
      "Count on: 2:50 -> 3:00 is 10 minutes and 3:00 -> 3:25 is 25 minutes; add them.",
    ],
    wrongFeedback:
      "Ask Maya's method a question: can a duration from 2:50 to 3:25 be longer than one hour, when both times are less than an hour apart on the clock? Count on in jumps instead.",
  },
  {
    n: 9, type: "short",
    question: "A bus leaves the station at 9:05 and arrives at 9:52. How long is the bus ride?",
    answer: "47 minutes", accept: ["47 min", "47"],
    hints: [
      "Same hour - count on from :05 to :52.",
      "Break it at :50: 9:05 -> 9:50 is 45 minutes, and a tiny jump remains.",
      "The tiny jump is 52 - 50 = 2 minutes; add it to 45.",
    ],
    wrongFeedback:
      "Both times are in the 9 o'clock hour. Count on from :05 to :52 on the timeline - it is more than 45 minutes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A craft class starts at 10:48 in the morning and ends at 12:15. How long is the class? Give your answer in hours and minutes AND in minutes.",
    answer: "1 hour 27 minutes = 87 minutes", accept: ["87 minutes = 1 hour 27 minutes", "1 hour 27 minutes; 87 minutes"],
    visual: {
      kind: "numberLine",
      min: 44, max: 137, step: 10, start: 48,
      points: [
        { value: 108, label: "11:48" },
        { value: 120, label: "12:00" },
        { value: 135, label: "12:15" },
      ],
      jumps: [{ from: 48, to: 108, label: "1 hour" }],
      bracket: { from: 48, to: 135, label: "? — hours and minutes" },
      caption: "Craft class, 10:48 to 12:15: jump one whole hour to 11:48, then count on through 12:00 — 12 is just the next hour name — to 12:15. The whole gap is bracketed ?. Give it in hours and minutes AND in minutes.",
    },
    hints: [
      "The class crosses two hour names (11 and 12). What is your first big jump?",
      "Jump 10:48 -> 11:48 for one whole hour; then count on from 11:48 through 12:00 to 12:15 - that is 12 + 15 minutes.",
      "Total = 60 + 27 minutes; write it once as hours and minutes (60 minutes makes the 1 hour) and once as minutes only.",
    ],
    wrongFeedback:
      "The timeline still works past 12 - 12 is just the next hour name. Jump 10:48 -> 11:48 (one whole hour), then count on from 11:48 to 12:15.",
  },
];

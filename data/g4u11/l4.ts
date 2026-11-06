// Lesson G4U11 L4 - transcribed from curriculum/content/G4U11-time-duration.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U11L4_GOAL =
  "I can solve real duration problems in any direction: find the duration from the start and end, find the end time from the start and the duration, find the start time from the end and the duration, add durations together, and compare durations that wear different name tags.";

export const G4U11L4_VOCAB = [
  { term: "Schedule", def: "a plan that lists events with their start times, end times, or durations." },
  { term: "Total duration", def: "durations of two or more events added together into one length of time." },
  { term: "Compare", def: "to say which of two durations is longer, and by how much, after both wear the same unit." },
  { term: "Time left", def: "the duration still remaining until an event ends or begins." },
];

export const G4U11L4_TEACHING = {
  workedExample:
    "A swimming lesson lasts 40 minutes. Part 1 (find the end): the lesson starts at 4:25. Count ON 40 minutes on the timeline: 4:25 -> 5:00 is 35 minutes, then 5 more minutes lands at 5:05. The lesson ends at 5:05. Part 2 (find the start): a different lesson ends at 5:05 and lasts 40 minutes. Count BACK 40 minutes: 5:05 -> 5:00 is 5 minutes back, then 35 more minutes back lands at 4:25. The lesson started at 4:25. Clock check: both answers agree with L2 - from 4:25 to 5:05 the minute hand travels 35 + 5 = 40 minutes. Say it plainly: start, duration and end are three corners of one triangle. Given any two, the timeline finds the third - forward for an end, backward for a start, jumps between for a duration.",
  selfExplanation: {
    prompt: "A show ends at 6:15 and lasts 30 minutes. To find the start time, we count back 30 minutes from 6:15 because...",
    choices: [
      "The start is earlier than the end, so we move backwards on the timeline",
      "Subtraction is always the right operation for time",
    ],
    answer: "The start is earlier than the end, so we move backwards on the timeline",
  },
  paired: "A craft class starts at 2:10 and lasts 35 minutes. What time does it end? -> 2:45 (2:10 -> 2:45 stays inside the hour)",
  faded:
    "\"A movie ends at 8:20 and lasts 50 minutes. Counting back: 8:20 -> 8:00 is 20 minutes back; ___ more minutes back lands at the start, ___ .\" -> 30 more minutes back; start = 7:30",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 20, max: 68, step: 10, start: 25,
      points: [
        { value: 60, label: "5:00" },
        { value: 65, label: "5:05", tone: "result" },
      ],
      jumps: [
        { from: 25, to: 60, label: "+35 min" },
        { from: 60, to: 65, label: "+5 min" },
      ],
      caption: "Swimming lesson, 40 minutes from 4:25: count ON — 35 minutes to 5:00, then 5 more — and it ends at 5:05. Count the same jumps BACK from 5:05 and you land on the start, 4:25. Start, duration and end are three corners of one triangle.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 6, max: 48, step: 10, start: 10,
      points: [{ value: 45, label: "2:45", tone: "result" }],
      jumps: [{ from: 10, to: 45, label: "+35 min" }],
      caption: "Craft class, 35 minutes from 2:10, stays inside the hour: it ends at 2:45.",
    } satisfies VisualSpec,
  },
};

export const G4U11L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A hike starts at 9:20 in the morning and lasts 50 minutes. What time does the hike end?",
    answer: "10:10",
    visual: {
      kind: "numberLine",
      min: 18, max: 72, step: 10, start: 20,
      points: [
        { value: 60, label: "10:00" },
        { value: 70, label: "?", tone: "attention" },
      ],
      jumps: [
        { from: 20, to: 60, label: "+40 min" },
        { from: 60, to: 70 },
      ],
      caption: "Hike, 50 minutes from 9:20: jump to 10:00 first — that uses 40 of the 50 minutes. The landing for the minutes that remain is marked ?.",
    },
    hints: [
      "You know the start and the duration - which corner of the triangle is missing, and which way do you move on the timeline?",
      "From 9:20, jump to 10:00: that uses 40 of the 50 minutes.",
      "Ten minutes of the hike remain after 10:00; land 10 minutes past it.",
    ],
    wrongFeedback:
      "Count ON from 9:20 on the timeline: jump to 10:00 first (40 minutes), then add what is left of the 50.",
  },
  {
    n: 2, type: "short",
    question: "A TV show ends at 5:30 and lasts 45 minutes. What time did it start?",
    answer: "4:45",
    visual: {
      kind: "numberLine",
      min: 40, max: 94, step: 10,
      points: [
        { value: 45, label: "?", tone: "attention" },
        { value: 90, label: "5:30 — the end" },
      ],
      bracket: { from: 45, to: 90, label: "45 minutes — the duration" },
      caption: "The show ends at 5:30 and lasts 45 minutes, so its start is EARLIER — count back from the end. The start landing, 45 minutes before 5:30, is marked ?.",
    },
    hints: [
      "The end and the duration are known - the start must be earlier, so which way do you count?",
      "Count back from 5:30: reaching 5:00 uses 30 of the 45 minutes.",
      "Fifteen minutes remain to count back from 5:00, landing in the 4 o'clock hour at :45.",
    ],
    wrongFeedback:
      "The start is EARLIER than the end, so count back from 5:30: back to 5:00 is 30 minutes, and 15 more minutes of the 45 remain.",
  },
  {
    n: 3, type: "mc",
    question: "Which duration is longer?",
    choices: ["1 hour 15 minutes", "80 minutes", "They are equal"], answer: "80 minutes",
    hints: [
      "Are the two durations wearing the same name tag yet?",
      "Rewrite choice A in minutes only: its hour is worth 60 minutes, plus 15.",
      "Choice A is 75 minutes; compare 75 with 80 and pick the larger.",
    ],
    wrongFeedback:
      "Convert A first: 1 hour 15 minutes = 75 minutes. Then 80 and 75 can be compared fairly.",
  },
  {
    n: 4, type: "short",
    question: "A piano lesson runs from 3:15 to 3:55. Right after it, Sam does 25 minutes of homework. What is the total duration of the lesson and the homework together?",
    answer: "65 minutes = 1 hour 5 minutes", accept: ["1 hour 5 minutes", "65 minutes"],
    hints: [
      "This problem has two steps - what must you find before you can add anything?",
      "First the lesson: 3:15 -> 3:55 on the timeline is 40 minutes. Then stack the 25 homework minutes after it.",
      "Add the two durations: 40 + 25, and rename the total using a group of 60.",
    ],
    wrongFeedback:
      "Two steps: first find the lesson's duration by counting on from 3:15 to 3:55, then add the 25 homework minutes to it.",
  },
  {
    n: 5, type: "short",
    question: "A cake goes into the oven at 11:05 and needs 35 minutes to bake. What time does it come out?",
    answer: "11:40",
    hints: [
      "Start time plus duration - which direction on the timeline?",
      "From 11:05, the minute hand travels 35 minutes without leaving the hour: :05 + 35 = :40.",
      "The hour stays 11 and the minutes become 40.",
    ],
    wrongFeedback:
      "Adding a duration to a start time stays on the timeline: 11:05 + 35 minutes, all inside the 11 o'clock hour.",
  },
  {
    n: 6, type: "short",
    question: "A bus ride lasts from 8:10 to 8:55. A train ride lasts 50 minutes. Which ride is longer, and by how much?",
    answer: "The train ride is longer by 5 minutes", accept: ["The train ride is longer by 5 minutes (bus 45 min, train 50 min)", "Train ride, by 5 minutes"],
    visual: {
      kind: "numberLine",
      min: 8, max: 58, step: 10, start: 10,
      points: [{ value: 55, label: "8:55" }],
      bracket: { from: 10, to: 55, label: "bus ride — ? minutes" },
      caption: "First find the bus ride hidden inside its two clock times: 8:10 to 8:55, bracketed ?. Then compare it fairly with the train's 50 minutes and subtract.",
    },
    hints: [
      "One duration is hidden inside two clock times - find it first.",
      "Bus: 8:10 -> 8:55 is 45 minutes (count on: 8:10 -> 8:50 is 40, plus 5).",
      "Compare 45 with the train's 50 and subtract the smaller from the larger.",
    ],
    wrongFeedback:
      "Find the bus duration first by counting on (8:10 -> 8:55), then compare it with the train's 50 minutes and subtract.",
  },
  {
    n: 7, type: "short",
    question: "An art class starts at 12:40 and ends at 1:25. How long is the class?",
    answer: "45 minutes", accept: ["45 min", "45"],
    visual: {
      kind: "numberLine",
      min: 36, max: 88, step: 10, start: 40,
      points: [
        { value: 60, label: "1:00" },
        { value: 85, label: "1:25" },
      ],
      bracket: { from: 40, to: 85, label: "? minutes" },
      caption: "Art class, 12:40 to 1:25: crossing 12 changes nothing. Jump to 1:00 first, then to 1:25, and add the jumps — the whole gap is bracketed ?.",
    },
    hints: [
      "Does crossing 12 change the method? Where is your first jump?",
      "Jump 12:40 -> 1:00 first: that is 60 - 40 = 20 minutes. Then jump 1:00 -> 1:25.",
      "Add the jumps: 20 + 25.",
    ],
    wrongFeedback:
      "The timeline runs past 12 like any other hour: jump 12:40 -> 1:00 (20 minutes), then 1:00 -> 1:25.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A class starts at 10:55 and ends at 11:35. Jon subtracts like plain numbers: 1135 - 1055 = 80, and says the class lasted 80 minutes. Find Jon's mistake and give the correct duration.",
    answer: "40 minutes", accept: ["Hours hold 60 minutes, not 100, so plain-number subtraction borrows the wrong amount. Counting on: 10:55 -> 11:00 is 5 minutes and 11:00 -> 11:35 is 35 minutes, so the correct duration is 40 minutes.", "40 min"],
    visual: {
      kind: "numberLine",
      min: 50, max: 98, step: 10, start: 55,
      points: [
        { value: 60, label: "11:00" },
        { value: 95, label: "11:35" },
      ],
      bracket: { from: 55, to: 95, label: "the whole gap — ? minutes" },
      caption: "The whole class, 10:55 to 11:35, fits inside one hour — it cannot last 80 minutes. Jon borrowed 100 across the hour; an hour holds only 60. Count on instead: to 11:00, then to 11:35.",
    },
    hints: [
      "Jon's 80 minutes - does it fit between 10:55 and 11:35 on a real clock? What went wrong with his borrowing?",
      "Jon borrowed 100 across the hour; an hour only holds 60. On the timeline the whole event sits between 10:55 and 11:35.",
      "Count on: 10:55 -> 11:00 is 5 minutes, 11:00 -> 11:35 is 35 minutes; add them.",
    ],
    wrongFeedback:
      "Jon's answer (80 minutes) is longer than the whole gap between the two times - the class starts and ends within 40 minutes of each other on the clock. Count on in jumps instead of subtracting.",
  },
  {
    n: 9, type: "short",
    question: "Sara reads from 4:05 to 4:38, takes a 10-minute break, then reads for 22 more minutes. (a) How long was her first reading session? (b) What is her total reading time (not counting the break)?",
    answer: "(a) 33 minutes (b) 55 minutes", accept: ["33 minutes; 55 minutes", "(a) 33 minutes; (b) 55 minutes"],
    hints: [
      "Part (a) is a duration inside one hour. Part (b) adds durations - but which ones?",
      "(a) Count on from :05 to :38. (b) The break is 10 minutes of NOT reading, so only the two reading pieces stack on the timeline.",
      "(a) 38 - 5 = 33. (b) Add 33 + 22.",
    ],
    wrongFeedback:
      "(a) Count on inside the hour from :05 to :38. (b) Add the two READING durations only - the break is not reading time, so leave it out.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A field trip follows this schedule: the bus leaves school at 9:15; the bus ride takes 35 minutes; the museum visit lasts 1 hour 20 minutes; the ride back takes 35 minutes. What time does the class get back to school?",
    answer: "11:45",
    visual: {
      kind: "numberLine",
      min: 10, max: 168, step: 10, start: 15,
      points: [
        { value: 50, label: "?", tone: "attention" },
        { value: 130, label: "?", tone: "attention" },
        { value: 165, label: "?", tone: "attention" },
      ],
      jumps: [
        { from: 15, to: 50, label: "+35 min — bus ride" },
        { from: 50, to: 130, label: "+1 hour 20 min — museum visit" },
        { from: 130, to: 165, label: "+35 min — ride back" },
      ],
      caption: "A schedule is a chain on one timeline: each leg starts where the last one landed. Add the bus ride, then the museum visit, then the ride back — every landing is marked ?, and the last landing is when the class gets back to school.",
    },
    hints: [
      "A schedule is a chain - how many legs are added, and where does each leg start?",
      "Leg 1: 9:15 + 35 minutes lands at 9:50 (arrival). Leg 2: the museum visit adds 1 hour 20 minutes from 9:50, landing at 11:10.",
      "Leg 3: count on 35 minutes from 11:10 - jump to 11:30 first (20 minutes), then add the 15 minutes that remain.",
    ],
    wrongFeedback:
      "Work along the schedule one leg at a time on the timeline: add the first ride to 9:15, then add the museum visit, then add the ride back. Check that each landing time makes sense before adding the next leg.",
  },
];

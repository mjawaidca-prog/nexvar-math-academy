// Lesson USG1U01 L1 - US G1 "telling time to the hour" (CCSS 1.MD.B.3)
import type { PracticeItem } from "../u04";
import type { USG1U01LessonData } from "./index";

export const USG1U01L1_GOAL = "I can tell and write time to the hour on analog and digital clocks: the short hour hand points at the hour, and the long minute hand points at 12 for o'clock.";

export const USG1U01L1_VOCAB = [{"term": "Hour hand", "def": "the short hand on a clock. It points at the hour number."}, {"term": "Minute hand", "def": "the long hand on a clock. At o'clock time it points straight up at 12."}, {"term": "O'clock", "def": "the word for an exact hour, like 4 o'clock. On a digital clock it is written 4:00."}, {"term": "Digital clock", "def": "a clock that shows the time with numbers, like 4:00."}];

export const USG1U01L1_TEACHING: USG1U01LessonData["teaching"] = {
  workedExample: "Read the clock that shows 3 o'clock. Step 1: find the short hour hand - it points at 3, so the hour is 3. Step 2: find the long minute hand - it points straight up at 12, which means 00 minutes. Step 3: say and write the time: 3 o'clock, written 3:00 on a digital clock. Check: at every o'clock time, the minute hand points at 12 and the digital minutes are :00.",
  selfExplanation: { prompt: "At 4 o'clock, the minute hand points at 12 because...", choices: ["The hour hand is shorter", "The minutes are 00", "Every clock in the world always points up at noon"], answer: "The minutes are 00" },
  paired: "A clock has its short hand on 7 and its long hand on 12. What time is it, and how do you write it on a digital clock? -> 7 o'clock, written 7:00 - the hour hand gives the hour (7) and the minute hand on 12 gives :00.",
  faded: "\"A clock with the hour hand on 5 and the minute hand on 12 shows ___ o'clock, written ___\" -> 5; 5:00",
  visuals: { workedExample: { kind: "clock", hour: 3, minute: 0, caption: "The clock shows 3 o'clock: hour hand on 3, minute hand on 12." }, paired: { kind: "clock", hour: 7, minute: 0, caption: "The clock shows 7 o'clock." } }
};

export const USG1U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "mc",
    question: "Look at the clock. What time does it show?",
    choices: ["2:00", "3:00", "12:00"],
    answer: "2:00",
    hints: ["Find the short hour hand first. It points at the hour.", "The hour hand points at 2. The long minute hand points at 12, which means :00.", "Put the hour and :00 together."],
    wrongFeedback: "The short hand points at 2 and the long hand points at 12 for :00, so the clock shows 2:00 - not 3:00 or 12:00.",
    visual: { kind: "clock", hour: 2, minute: 0, caption: "A clock with the hour hand on 2 and the minute hand on 12." },
  },
  {
    n: 2,
    type: "short",
    question: "Look at the clock. Write the time as it would look on a digital clock.",
    answer: "9:00",
    accept: ["9:00", "9 o'clock"],
    hints: ["The short hand tells the hour.", "The short hand points at 9, and the long hand points at 12 for :00.", "Write the hour, a colon, then 00."],
    wrongFeedback: "The hour hand points at 9 and the minute hand points at 12, so the time is 9:00.",
    visual: { kind: "clock", hour: 9, minute: 0, caption: "A clock with the hour hand on 9 and the minute hand on 12." },
  },
  {
    n: 3,
    type: "short",
    question: "A clock has its minute hand pointing at 12 and its hour hand pointing at 6. What time is it? Write it like a digital clock.",
    answer: "6:00",
    accept: ["6:00", "6 o'clock"],
    hints: ["Minute hand at 12 means the minutes are :00.", "The hour is whatever number the short hand points at.", "The short hand points at 6."],
    wrongFeedback: "Minute hand at 12 gives :00, and the hour hand at 6 gives the hour, so the time is 6:00.",
  },
  {
    n: 4,
    type: "mc",
    question: "An analog clock shows 11 o'clock. Which digital time matches it?",
    choices: ["11:00", "11:12", "12:00"],
    answer: "11:00",
    hints: ["O'clock means the minutes are :00.", "The hour stays the same number: 11.", "Look for 11 with :00 after it."],
    wrongFeedback: "11 o'clock keeps the hour 11 and uses :00 for the minutes, so the digital time is 11:00.",
  },
  {
    n: 5,
    type: "short",
    question: "School starts at 8 o'clock. Write that time the digital way.",
    answer: "8:00",
    accept: ["8:00"],
    hints: ["O'clock times end in :00 on a digital clock.", "Keep the hour number the same.", "Write 8, then :00."],
    wrongFeedback: "8 o'clock is written 8:00 - the hour is 8 and o'clock minutes are always :00.",
  },
  {
    n: 6,
    type: "short",
    question: "Leo looks at a clock. The hour hand points at 3 and the minute hand points at 12. Leo says: \"The time is 12:03.\" Find Leo's mistake: what time does the clock really show? Write it the digital way.",
    answer: "3:00",
    accept: ["3:00", "3 o'clock"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Leo swapped the hands. The SHORT hand gives the hour.", "The short hand points at 3, so the hour is 3, not 12.", "The long hand at 12 means :00 minutes."],
    wrongFeedback: "Leo read the hands backwards. The short hand on 3 gives the hour and the long hand on 12 gives :00, so the clock shows 3:00, not 12:03.",
  },
  {
    n: 7,
    type: "mc",
    question: "Which sentence is true about every o'clock time?",
    choices: ["The hour hand points at 12", "The minute hand points at 12", "Both hands point at 6"],
    answer: "The minute hand points at 12",
    hints: ["Think about 2:00, 5:00 and 9:00. What is the same every time?", "In each one, the long minute hand points straight up.", "Straight up on a clock face is the number 12."],
    wrongFeedback: "At every o'clock time the minutes are :00, and the minute hand points straight up at 12. The hour hand is the hand that changes.",
  },
  {
    n: 8,
    type: "short",
    question: "(a) Look at the clock. What time does it show? Write it the digital way. (b) Write 7 o'clock the digital way.",
    answer: "(a) 12:00 (b) 7:00",
    accept: ["12:00; 7:00", "(a) 12:00. (b) 7:00"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): both hands point at 12 - the hour is 12 and the minutes are :00.", "For (b): o'clock always uses :00.", "Write both digital times."],
    wrongFeedback: "Part (a): the hour hand points at 12 and the minute hand points at 12 for :00, so the time is 12:00. Part (b): 7 o'clock is written 7:00.",
    visual: { kind: "clock", hour: 12, minute: 0, caption: "A clock with both hands pointing at 12." },
  },
];

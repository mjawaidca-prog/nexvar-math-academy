// Lesson USG1U01 L2 - US G1 "telling time to the half hour" (CCSS 1.MD.B.3)
import type { PracticeItem } from "../u04";
import type { USG1U01LessonData } from "./index";

export const USG1U01L2_GOAL = "I can tell and write time to the half hour: the minute hand points at 6 for :30, and the hour hand sits halfway between two numbers.";

export const USG1U01L2_VOCAB = [{"term": "Half hour", "def": "30 minutes - half of one whole hour."}, {"term": "Half past", "def": "another way to say :30. Half past 4 is 4:30."}, {"term": "Minute hand", "def": "the long hand. When it points at 6, 30 minutes have passed in the hour."}];

export const USG1U01L2_TEACHING: USG1U01LessonData["teaching"] = {
  workedExample: "Read the clock that shows half past 3. Step 1: the long minute hand points at 6. Counting by 5s around the clock to 6 gives 30 minutes, so the minutes are :30. Step 2: the short hour hand is HALFWAY between 3 and 4 - it has left 3 but has not reached 4 yet, so the hour is still 3. Step 3: say and write the time: half past 3, written 3:30. Remember: minute hand on 6 always means :30.",
  selfExplanation: { prompt: "At half past 4, the minute hand points at 6 because...", choices: ["The hour is 6", "30 minutes have passed", "The short hand always points at the number 6 at half past"], answer: "30 minutes have passed" },
  paired: "A clock has its minute hand on 6 and its hour hand halfway between 7 and 8. What time is it? -> 7:30 - the minute hand on 6 gives :30, and the hour hand has passed 7 but not reached 8, so the hour is 7.",
  faded: "\"Half past 5 is written ___ on a digital clock, and its minute hand points at ___\" -> 5:30; 6",
  visuals: { workedExample: { kind: "clock", hour: 3, minute: 30, caption: "The clock shows 3:30: minute hand on 6, hour hand halfway between 3 and 4." }, paired: { kind: "clock", hour: 7, minute: 30, caption: "The clock shows 7:30." } }
};

export const USG1U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "mc",
    question: "Look at the clock. What time does it show?",
    choices: ["2:30", "2:06", "6:30"],
    answer: "2:30",
    hints: ["Find the long minute hand. It points at 6.", "Minute hand at 6 means :30. Now find the hour: the short hand is halfway between two numbers - use the smaller one it has passed.", "The short hand has passed 2 but not reached 3."],
    wrongFeedback: "The minute hand at 6 gives :30, and the hour hand is halfway past 2, so the time is 2:30.",
    visual: { kind: "clock", hour: 2, minute: 30, caption: "A clock showing half past 2: minute hand on 6, hour hand halfway between 2 and 3." },
  },
  {
    n: 2,
    type: "short",
    question: "Look at the clock. Write the time the digital way.",
    answer: "6:30",
    accept: ["6:30", "half past 6"],
    hints: ["The minute hand points at 6, so the minutes are :30.", "The hour hand is halfway between 6 and 7, so the hour is still 6.", "Write the hour, then :30."],
    wrongFeedback: "Minute hand on 6 means :30, and the hour hand has passed 6 but not 7, so the time is 6:30.",
    visual: { kind: "clock", hour: 6, minute: 30, caption: "A clock showing half past 6." },
  },
  {
    n: 3,
    type: "short",
    question: "Write half past 9 the digital way.",
    answer: "9:30",
    accept: ["9:30"],
    hints: ["Half past means :30.", "Keep the hour number: 9.", "Write 9, then :30."],
    wrongFeedback: "Half past 9 keeps the hour 9 and uses :30 for the half hour, so it is written 9:30.",
  },
  {
    n: 4,
    type: "mc",
    question: "A clock's hour hand is halfway between 5 and 6, and its minute hand points at 6. What time is it?",
    choices: ["6:30", "5:30", "5:06"],
    answer: "5:30",
    hints: ["Minute hand at 6 means :30.", "The hour hand has passed one number but not the next. The hour is the number it has passed.", "It has passed 5 and has not reached 6."],
    wrongFeedback: "The minutes are :30, and the hour hand has passed 5 but not 6, so the hour is still 5: the time is 5:30, not 6:30.",
  },
  {
    n: 5,
    type: "short",
    question: "Lunch is at half past 12. Write that time the digital way.",
    answer: "12:30",
    accept: ["12:30"],
    hints: ["Half past means :30.", "The hour stays 12.", "Write 12, then :30."],
    wrongFeedback: "Half past 12 is written 12:30 - the hour is 12 and the half hour is :30.",
  },
  {
    n: 6,
    type: "short",
    question: "Mia looks at a clock. The minute hand points at 6 and the hour hand is halfway between 8 and 9. Mia says: \"The time is 6:30.\" Find Mia's mistake: what time does the clock really show? Write it the digital way.",
    answer: "8:30",
    accept: ["8:30", "half past 8"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Mia used the minute hand's number as the hour. The hour comes from the SHORT hand.", "The short hand is halfway past 8, so the hour is 8.", "The minute hand at 6 only tells the minutes: :30."],
    wrongFeedback: "Mia read the minute hand as the hour. The hour hand is halfway past 8, so the hour is 8, and the minute hand at 6 gives :30: the time is 8:30.",
  },
  {
    n: 7,
    type: "mc",
    question: "Half past 11 is the same as which digital time?",
    choices: ["11:06", "11:30", "12:30"],
    answer: "11:30",
    hints: ["Half past means 30 minutes into the hour.", "30 minutes is written :30.", "Keep the hour as 11."],
    wrongFeedback: "Half past 11 means 11 hours and 30 minutes, written 11:30.",
  },
  {
    n: 8,
    type: "short",
    question: "(a) Look at the clock. What time does it show? Write it the digital way. (b) Write half past 7 the digital way.",
    answer: "(a) 4:30 (b) 7:30",
    accept: ["4:30; 7:30", "(a) 4:30. (b) 7:30"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): the minute hand at 6 gives :30, and the hour hand is halfway past 4.", "For (b): half past always means :30.", "Write both digital times."],
    wrongFeedback: "Part (a): minute hand on 6 is :30 and the hour hand is halfway past 4, so the time is 4:30. Part (b): half past 7 is written 7:30.",
    visual: { kind: "clock", hour: 4, minute: 30, caption: "A clock showing half past 4." },
  },
];

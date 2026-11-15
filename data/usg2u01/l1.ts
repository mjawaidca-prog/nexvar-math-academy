// Lesson USG2U01 L1 - US G2 "telling time to the nearest five minutes" (CCSS 2.MD.C.7)
import type { PracticeItem } from "../u04";
import type { USG2U01LessonData } from "./index";

export const USG2U01L1_GOAL = "I can tell and write time to the nearest five minutes by counting by 5s around the clock: each number on the clock face stands for 5 minutes.";

export const USG2U01L1_VOCAB = [{"term": "Count by 5s", "def": "to say 5, 10, 15, 20, 25, 30... Each clock number is 5 more minutes."}, {"term": "Minute hand", "def": "the long hand. The number it points at, counted by 5s, gives the minutes."}, {"term": "Hour hand", "def": "the short hand. It moves slowly and sits between two numbers for most of the hour."}];

export const USG2U01L1_TEACHING: USG2U01LessonData["teaching"] = {
  workedExample: "Read the clock that shows 3:15. Step 1: the short hour hand has just passed 3, so the hour is 3. Step 2: the long minute hand points at 3. Count by 5s to that number: 5, 10, 15 - so the minutes are 15. Step 3: write the time: 3:15. Key idea: every number on the clock face is worth 5 minutes - the number 1 means :05, 2 means :10, 3 means :15, 4 means :20, 5 means :25, 6 means :30, 7 means :35, 8 means :40, 9 means :45, 10 means :50, 11 means :55, and 12 means :00.",
  selfExplanation: { prompt: "The minute hand points at 3 at 3:15 because...", choices: ["It is 3 minutes past the hour", "Counting by 5s to 3 gives 15 minutes", "The hour hand and the minute hand always point at the same number"], answer: "Counting by 5s to 3 gives 15 minutes" },
  paired: "A clock has its minute hand on 8 and its hour hand between 5 and 6. What time is it? -> Count by 5s to 8: 5, 10, 15, 20, 25, 30, 35, 40 - the minutes are :40, and the hour is 5, so the time is 5:40.",
  faded: "\"The minute hand points at 9 and the hour hand is between 2 and 3, so the time is ___\" -> 2:45 (count by 5s to 9 gives 45)",
  visuals: { workedExample: { kind: "clock", hour: 3, minute: 15, caption: "The clock shows 3:15: minute hand on 3, which counts by 5s to 15 minutes." }, paired: { kind: "clock", hour: 5, minute: 40, caption: "The clock shows 5:40." } }
};

export const USG2U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "Look at the clock. Write the time the digital way.",
    answer: "4:05",
    accept: ["4:05"],
    hints: ["The hour hand has just passed 4, so the hour is 4.", "The minute hand points at 1. Count by 5s to 1.", "1 on the clock face means :05."],
    wrongFeedback: "The hour is 4, and the minute hand at 1 counts by 5s to 5 minutes: the time is 4:05, not 4:01.",
    visual: { kind: "clock", hour: 4, minute: 5, caption: "A clock showing 4:05: minute hand on 1." },
  },
  {
    n: 2,
    type: "short",
    question: "Look at the clock. Write the time the digital way.",
    answer: "2:20",
    accept: ["2:20"],
    hints: ["The hour hand is between 2 and 3, so the hour is 2.", "The minute hand points at 4. Count by 5s: 5, 10, 15, ...", "Counting by 5s to 4 gives 20 minutes."],
    wrongFeedback: "Hour 2, and minute hand at 4 counts by 5s to 20, so the time is 2:20.",
    visual: { kind: "clock", hour: 2, minute: 20, caption: "A clock showing 2:20: minute hand on 4." },
  },
  {
    n: 3,
    type: "mc",
    question: "Look at the clock. What time does it show?",
    choices: ["8:45", "7:45", "7:09"],
    answer: "7:45",
    hints: ["The hour hand is close to 8 but has not reached it, so the hour is still 7.", "The minute hand points at 9. Count by 5s to 9.", "5, 10, 15, 20, 25, 30, 35, 40, 45."],
    wrongFeedback: "The hour hand has not reached 8, so the hour is 7, and the minute hand at 9 counts to 45 minutes: 7:45 - not 8:45.",
    visual: { kind: "clock", hour: 7, minute: 45, caption: "A clock showing 7:45: minute hand on 9, hour hand close to 8." },
  },
  {
    n: 4,
    type: "short",
    question: "A clock's minute hand points at 9 and its hour hand is between 5 and 6. Write the time the digital way.",
    answer: "5:45",
    accept: ["5:45"],
    hints: ["The hour is the number the short hand has passed: 5.", "Count by 5s to 9 for the minutes.", "Counting by 5s to 9 gives 45."],
    wrongFeedback: "Hour 5, minutes 45 (count by 5s to 9), so the time is 5:45.",
  },
  {
    n: 5,
    type: "short",
    question: "Write the digital time for a clock whose minute hand points at 2 and whose hour hand has just passed 11.",
    answer: "11:10",
    accept: ["11:10"],
    hints: ["The hour is 11 - the short hand just passed it.", "Count by 5s to 2 for the minutes.", "2 on the clock face means :10."],
    wrongFeedback: "Hour 11, and minute hand at 2 counts by 5s to 10 minutes: 11:10.",
  },
  {
    n: 6,
    type: "short",
    question: "Look at the clock. Write the time the digital way.",
    answer: "10:10",
    accept: ["10:10"],
    hints: ["Both hands point near the same number here - be careful which is which.", "The SHORT hand gives the hour: it has passed 10. The LONG hand at 2 gives the minutes.", "Count by 5s to 2: that is 10 minutes."],
    wrongFeedback: "The short hand has passed 10 for the hour, and the long hand at 2 counts to 10 minutes: the time is 10:10.",
    visual: { kind: "clock", hour: 10, minute: 10, caption: "A clock showing 10:10: minute hand on 2." },
  },
  {
    n: 7,
    type: "mc",
    question: "The minute hand points at 7. How many minutes past the hour is it?",
    choices: ["7 minutes", "35 minutes", "25 minutes"],
    answer: "35 minutes",
    hints: ["Count by 5s, once for each number, up to 7.", "5, 10, 15, 20, 25, 30, ...", "The seventh count lands on 35."],
    wrongFeedback: "Counting by 5s to 7 gives 5, 10, 15, 20, 25, 30, 35 - so it is 35 minutes past the hour, not 7 minutes.",
  },
  {
    n: 8,
    type: "short",
    question: "Look at the clock. Leo says: \"The time is 6:05.\" Find Leo's mistake: what time does the clock really show?",
    answer: "6:25",
    accept: ["6:25"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Read the minute hand's number, then count by 5s to it.", "The minute hand points at 5. Count: 5, 10, 15, 20, ...", "Counting by 5s to 5 gives 25 minutes. The hour hand has passed 6."],
    wrongFeedback: "Leo stopped counting too soon. The minute hand at 5 counts by 5s to 25 minutes, and the hour is 6, so the clock shows 6:25, not 6:05.",
    visual: { kind: "clock", hour: 6, minute: 25, caption: "A clock showing 6:25: minute hand on 5." },
  },
  {
    n: 9,
    type: "short",
    question: "Look at the clock. Write the time the digital way.",
    answer: "9:40",
    accept: ["9:40"],
    hints: ["The hour hand is between 9 and 10, so the hour is 9.", "The minute hand points at 8. Count by 5s to 8.", "5, 10, 15, 20, 25, 30, 35, 40."],
    wrongFeedback: "Hour 9, and minute hand at 8 counts by 5s to 40, so the time is 9:40.",
    visual: { kind: "clock", hour: 9, minute: 40, caption: "A clock showing 9:40: minute hand on 8." },
  },
  {
    n: 10,
    type: "short",
    question: "(a) Look at the clock. Write the time the digital way. (b) The minute hand points at 4 on another clock. How many minutes past the hour is that?",
    answer: "(a) 3:35 (b) 20 minutes",
    accept: ["3:35; 20", "(a) 3:35. (b) 20 minutes"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): the hour hand is between 3 and 4; the minute hand at 7 counts by 5s to 35.", "For (b): count by 5s to 4.", "(a) hour 3, minutes 35. (b) 5, 10, 15, 20."],
    wrongFeedback: "Part (a): hour 3, minute hand at 7 counts to 35, so 3:35. Part (b): counting by 5s to 4 gives 20 minutes.",
    visual: { kind: "clock", hour: 3, minute: 35, caption: "A clock showing 3:35: minute hand on 7." },
  },
];

// Lesson USG2U01 L2 - US G2 "a.m. and p.m." (CCSS 2.MD.C.7)
import type { PracticeItem } from "../u04";
import type { USG2U01LessonData } from "./index";

export const USG2U01L2_GOAL = "I can use a.m. and p.m. correctly: a.m. is the half of the day from midnight to noon, and p.m. is the half from noon to midnight.";

export const USG2U01L2_VOCAB = [{"term": "a.m.", "def": "the hours from midnight (12:00 a.m.) up to noon. Breakfast time, 7:00 a.m., is in the morning."}, {"term": "p.m.", "def": "the hours from noon (12:00 p.m.) up to midnight. Dinner time, 6:00 p.m., is in the evening."}, {"term": "Noon", "def": "12:00 in the middle of the day. Noon starts the p.m. hours."}, {"term": "Midnight", "def": "12:00 in the middle of the night. Midnight starts the a.m. hours."}];

export const USG2U01L2_TEACHING: USG2U01LessonData["teaching"] = {
  workedExample: "Sort two times. Breakfast is at 7:00. People eat breakfast in the morning, after midnight and before noon, so breakfast is at 7:00 a.m. Dinner is at 6:00. People eat dinner in the evening, after noon, so dinner is at 6:00 p.m. Memory hook: the day starts at midnight (12:00 a.m.), the sun rises in the a.m. hours, noon (12:00 p.m.) flips the day to p.m., and the p.m. hours run until midnight. The clock numbers repeat twice a day - a.m. and p.m. tell the two copies apart.",
  selfExplanation: { prompt: "Breakfast at 7:00 is written 7:00 a.m. because...", choices: ["All meals are always in the morning hours of the day", "Morning is in the a.m. half", "7 is an odd number and odd numbers are always a.m. times"], answer: "Morning is in the a.m. half" },
  paired: "A student goes to bed at 8:30. Is that 8:30 a.m. or 8:30 p.m.? -> 8:30 p.m. - bedtime is in the evening, after noon, so it belongs to the p.m. half of the day.",
  faded: "\"The sun rises at about 6:00 ___ and sets at about 8:00 ___\" -> a.m.; p.m."
};

export const USG2U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "mc",
    question: "You eat breakfast at 7:00. Which is the right way to write that time?",
    choices: ["7:00 a.m.", "7:00 p.m."],
    answer: "7:00 a.m.",
    hints: ["Breakfast happens in the morning.", "Morning hours, from midnight to noon, use one label.", "That label is a.m."],
    wrongFeedback: "Breakfast is a morning activity, and morning is the a.m. half of the day, so breakfast is at 7:00 a.m.",
  },
  {
    n: 2,
    type: "short",
    question: "Your family eats dinner at 6:30. Write that time with a.m. or p.m.",
    answer: "6:30 p.m.",
    accept: ["6:30 p.m.", "6:30 pm", "p.m."],
    hints: ["Dinner happens in the evening.", "Evening is after noon.", "Hours after noon use p.m."],
    wrongFeedback: "Dinner is in the evening, after noon, so it is 6:30 p.m.",
  },
  {
    n: 3,
    type: "mc",
    question: "Which time is in the middle of the night?",
    choices: ["12:00 p.m.", "12:00 a.m.", "6:00 p.m."],
    answer: "12:00 a.m.",
    hints: ["Midnight is the start of the new day.", "Midnight begins the a.m. hours.", "Noon, the other 12:00, is the middle of the day and is p.m."],
    wrongFeedback: "Midnight is 12:00 a.m. - it starts the a.m. half. Noon is 12:00 p.m., in the middle of the day.",
  },
  {
    n: 4,
    type: "short",
    question: "School starts at 8:15. Write that time with a.m. or p.m.",
    answer: "8:15 a.m.",
    accept: ["8:15 a.m.", "8:15 am", "a.m."],
    hints: ["School starts in the morning.", "Morning is before noon.", "Before-noon hours use a.m."],
    wrongFeedback: "School starts in the morning, before noon, so it is 8:15 a.m.",
  },
  {
    n: 5,
    type: "mc",
    question: "The sun sets at 7:45. Which is the right way to write that time?",
    choices: ["7:45 a.m.", "7:45 p.m."],
    answer: "7:45 p.m.",
    hints: ["Sunset happens in the evening.", "Evening comes after noon.", "After-noon hours use p.m."],
    wrongFeedback: "The sun sets in the evening, after noon, so sunset is at 7:45 p.m.",
  },
  {
    n: 6,
    type: "short",
    question: "You eat lunch at school at 12:15. Write that time with a.m. or p.m.",
    answer: "12:15 p.m.",
    accept: ["12:15 p.m.", "12:15 pm", "p.m."],
    hints: ["Lunch is just after noon.", "Noon itself starts the p.m. hours.", "Times just after noon are p.m."],
    wrongFeedback: "Lunch at 12:15 is just after noon, and noon starts the p.m. hours, so it is 12:15 p.m.",
  },
  {
    n: 7,
    type: "mc",
    question: "You brush your teeth right before bed at 8:00. Which is the right way to write that time?",
    choices: ["8:00 a.m.", "8:00 p.m."],
    answer: "8:00 p.m.",
    hints: ["Bedtime is in the evening or night.", "Evening and night before midnight are after noon.", "After-noon hours use p.m."],
    wrongFeedback: "Bedtime is in the evening, after noon, so it is 8:00 p.m. - 8:00 a.m. would be morning.",
  },
  {
    n: 8,
    type: "short",
    question: "Jake says: \"The sun rises at 6:00 p.m., because 6:00 is dinnertime.\" Find Jake's mistake: is sunrise at 6:00 a.m. or 6:00 p.m.? Answer with the full time.",
    answer: "6:00 a.m.",
    accept: ["6:00 a.m.", "a.m.", "6:00 am"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["The sun rises in the morning, whatever else happens at the same clock numbers.", "Morning is the half of the day before noon.", "Before-noon hours use a.m."],
    wrongFeedback: "The same clock numbers happen twice a day. Sunrise is a morning event, in the a.m. half, so sunrise is at 6:00 a.m. - Jake matched the numbers to dinner instead of matching the event to its half of the day.",
  },
  {
    n: 9,
    type: "short",
    question: "Soccer practice is after school at 4:30. Write that time with a.m. or p.m.",
    answer: "4:30 p.m.",
    accept: ["4:30 p.m.", "4:30 pm", "p.m."],
    hints: ["After school is in the afternoon.", "Afternoon is after noon.", "After-noon hours use p.m."],
    wrongFeedback: "After-school practice is in the afternoon, after noon, so it is 4:30 p.m.",
  },
  {
    n: 10,
    type: "short",
    question: "(a) Is midnight written 12:00 a.m. or 12:00 p.m.? (b) A class picnic starts at noon. Is the picnic in the a.m. hours or the p.m. hours?",
    answer: "(a) 12:00 a.m. (b) p.m.",
    accept: ["a.m.; p.m.", "(a) 12:00 a.m. (b) p.m."],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): midnight STARTS the new day and the a.m. hours.", "For (b): noon STARTS the p.m. hours.", "Midnight = a.m.; noon = p.m."],
    wrongFeedback: "Part (a): midnight starts the a.m. hours, so it is 12:00 a.m. Part (b): noon starts the p.m. hours, so a noon picnic is in the p.m. hours.",
  },
];

// Lesson ONG6U03 L1 - ON G6 D1.1 discrete vs continuous data; D1.2 collecting data and organizing it using intervals
import type { PracticeItem } from "../u04";
import type { ONG6U03LessonData } from "./index";

export const ONG6U03L1_GOAL = "I can tell discrete data from continuous data, and collect and organize data using intervals.";

export const ONG6U03L1_VOCAB = [
  { term: "Discrete data", def: "data you count. The values are separate and usually whole: number of siblings, goals scored." },
  { term: "Continuous data", def: "data you measure. The values can be anything in a range, including decimals: height, mass, time, temperature." },
  { term: "Interval", def: "a range of values used to group data, like 130-139 cm. Intervals in one display are the same width and do not overlap." },
];

export const ONG6U03L1_TEACHING: ONG6U03LessonData["teaching"] = {
  workedExample: "Twelve Grade 6 students had their heights measured, in centimetres: 132, 135, 138, 141, 144, 147, 138, 142, 136, 150, 145, 139. Height is CONTINUOUS data - it is measured, and a height can be 138.4 cm just as easily as 138 cm. (Number of siblings would be discrete - you count it, and nobody has 2.4 siblings.) Twelve separate heights are hard to read, so organize them in intervals of 10: 130-139, 140-149, 150-159. Count each interval: 130-139 holds 132, 135, 138, 138, 136, 139 - that is 6 students. 140-149 holds 141, 144, 147, 142, 145 - 5 students. 150-159 holds 150 - 1 student. Check: 6 + 5 + 1 = 12, matching the number measured. Intervals work because every value falls in exactly one interval, so the grouped counts still describe the whole data set.",
  selfExplanation: {
    prompt: "Why are intervals a good way to organize the height data?",
    choices: ["Because 12 separate measurements are hard to read, and intervals group them into a clear pattern", "Because intervals change the students' heights into brand new numbers that are much easier to add together", "Because continuous data cannot be listed at all"],
    answer: "Because 12 separate measurements are hard to read, and intervals group them into a clear pattern",
  },
  paired: "Is 'number of goals in a game' discrete or continuous data? -> Discrete - goals are counted, and only whole numbers are possible.",
  faded: "The heights 141, 144, 147, 142 and 145 all fall in the interval ___-___. -> 140-149",
};

export const ONG6U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Discrete data is...",
    choices: ["Data you count - separate values, like the number of siblings", "Data you measure with a ruler", "Data that is always a decimal"],
    answer: "Data you count - separate values, like the number of siblings",
    hints: ["Think: counted or measured?", "Siblings are counted: 0, 1, 2, 3 - no in-between values.", "Discrete = counted, separate values."],
    wrongFeedback: "Discrete data is counted, so its values are separate: you can have 2 siblings but not 2.4. Measured data like height is continuous instead.",
  },
  {
    n: 2, type: "mc",
    question: "Which of these is continuous data?",
    choices: ["Mass of a bag of apples", "Number of apples in a bag", "Number of seeds in an apple"],
    answer: "Mass of a bag of apples",
    hints: ["Continuous data is measured and can include decimals.", "Which choice is a measurement, not a count?", "Mass is measured - it can be 2.35 kg."],
    wrongFeedback: "Mass is measured and can take any value in a range (2.3 kg, 2.35 kg), so it is continuous. Numbers of apples or seeds are counted - discrete.",
  },
  {
    n: 3, type: "short",
    question: "Grade 6 heights in centimetres: 132, 135, 138, 141, 144, 147, 138, 142, 136, 150, 145, 139. How many heights fall in the interval 130-139?",
    answer: "6",
    accept: ["6 students", "six"],
    hints: ["Go through the list and mark every value from 130 to 139.", "They are: 132, 135, 138, 138, 136, 139.", "That is 6 heights."],
    wrongFeedback: "The values in 130-139 are 132, 135, 138, 138, 136 and 139 - 6 heights.",
  },
  {
    n: 4, type: "short",
    question: "Grade 6 heights are grouped as 130-139: 6 students, 140-149: 5 students, 150-159: 1 student (from the list 132, 135, 138, 141, 144, 147, 138, 142, 136, 150, 145, 139). Which interval holds only 1 height?",
    answer: "150-159",
    accept: ["150 to 159", "the 150-159 interval"],
    hints: ["Read the three interval counts.", "The counts are 6, 5 and 1.", "The interval with 1 is 150-159."],
    wrongFeedback: "Only the 150-159 interval has a count of 1 (the height 150 cm).",
  },
  {
    n: 5, type: "mc",
    question: "To answer the question 'How tall are Grade 6 students?', the best data to collect is...",
    choices: ["Measure each student's height", "Ask each student their shoe size", "Count how many students there are"],
    answer: "Measure each student's height",
    hints: ["The question is about height - the data must be about height.", "Shoe size and head count do not measure height.", "Measure heights directly."],
    wrongFeedback: "The data must match the question: to describe heights, measure each student's height. Shoe size and the number of students answer different questions.",
  },
  {
    n: 6, type: "short",
    question: "Heights are grouped in intervals with counts 6, 5 and 1. How many students were measured in all?",
    answer: "12",
    accept: ["12 students", "twelve"],
    hints: ["Every measured student falls in exactly one interval.", "Add the three interval counts.", "6 + 5 + 1 = 12."],
    wrongFeedback: "Each student is in exactly one interval, so the total measured is 6 + 5 + 1 = 12 students.",
  },
  {
    n: 7, type: "mc",
    question: "Which of these is discrete data?",
    choices: ["Temperature outside", "Number of books read in a month", "Length of a ribbon"],
    answer: "Number of books read in a month",
    hints: ["Discrete data is counted in whole values.", "Books read: 0, 1, 2, 3 - counted, never 2.5 books.", "Number of books read is discrete."],
    wrongFeedback: "Books read is counted in whole numbers, so it is discrete. Temperature and length are measured, so they are continuous.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A student records 'time to run 100 m' as discrete data. Is the student right?",
    choices: ["No - time is measured and can be any value, so it is continuous", "Yes - race times are always whole seconds", "Yes - running data is always discrete"],
    answer: "No - time is measured and can be any value, so it is continuous",
    hints: ["Ask: is time counted in separate steps, or measured on a scale?", "A run can take 14.2 s or 14.27 s - any value in a range.", "Measured data with any value in a range is continuous."],
    wrongFeedback: "The student is wrong. Time is measured, and a 100 m time can be 14.2 s, 14.27 s or any value in between - that makes it continuous data.",
  },
  {
    n: 9, type: "short",
    question: "Goals per game are grouped: 0-1 goals: 6 games, 2-3 goals: 9 games, 4-5 goals: 5 games. How many games had 2 or more goals?",
    answer: "14",
    accept: ["14 games", "fourteen"],
    hints: ["Games with 2 or more goals are in two intervals.", "Add the 2-3 interval (9) and the 4-5 interval (5).", "9 + 5 = 14."],
    wrongFeedback: "Games with at least 2 goals are 9 + 5 = 14 games.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Is 'number of pets' discrete or continuous data? (b) Using the heights 132, 135, 138, 141, 144, 147, 138, 142, 136, 150, 145, 139, how many fall in the interval 140-149?",
    answer: "(a) Discrete (b) 5",
    accept: ["Discrete; 5", "discrete, 5"],
    hints: ["For (a): pets are counted, not measured. For (b): mark values from 140 to 149.", "In 140-149: 141, 144, 147, 142, 145.", "(a) Discrete. (b) 5."],
    wrongFeedback: "Part (a): pets are counted in whole numbers, so the data is discrete. Part (b): 141, 144, 147, 142 and 145 fall in 140-149 - 5 heights.",
  },
];

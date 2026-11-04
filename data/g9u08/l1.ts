// Lesson G9U08 L1 - transcribed from curriculum/content/G9U08-spread.md
import type { PracticeItem } from "../u04";

export const G9U08L1_GOAL =
  "I can build the five-number summary of a distribution - minimum, Q1, median, Q3, maximum - and use it to describe how spread out the data are.";

export const G9U08L1_VOCAB = [
  { term: "Distribution", def: "a set of data values, thought of as one whole group whose shape and spread can be described." },
  { term: "Five-number summary", def: "five landmarks that summarize a distribution: minimum, Q1, median, Q3, maximum." },
  { term: "Lower quartile (Q1)", def: "the median of the lower half of the ordered data. About one quarter of the values lie at or below it." },
  { term: "Upper quartile (Q3)", def: "the median of the upper half of the ordered data. About three quarters of the values lie at or below it." },
];

export const G9U08L1_TEACHING = {
  workedExample:
    "Quiz scores of 9 students: 62, 71, 68, 75, 80, 66, 71, 90, 58. Step 1: Always order first: 58, 62, 66, 68, 71, 71, 75, 80, 90. Step 2: The median is the middle value, the 5th of 9: median = 71. Step 3: Split at the median. The median itself belongs to NEITHER half. Lower half: 58, 62, 66, 68. Upper half: 71, 75, 80, 90. Step 4: Q1 is the median of the lower half. Four values, so average the middle two: Q1 = (62 + 66) / 2 = 64. Q3 is the median of the upper half: Q3 = (75 + 80) / 2 = 77.5. Step 5: Read off the ends: minimum 58, maximum 90, range = 90 - 58 = 32. Five-number summary: 58, 64, 71, 77.5, 90. Say it plainly: sort, find the middle, then find the middle of each half. The five numbers are a map of the whole distribution.",
  selfExplanation: {
    prompt: "Why is the median 71 NOT included in either half when finding Q1 and Q3?",
    choices: [
      "The median is the dividing point between the halves; each half is the values strictly below it or strictly above it",
      "Because 71 appears twice",
    ],
    answer: "The median is the dividing point between the halves; each half is the values strictly below it or strictly above it",
  },
  paired: "Lap times (seconds) for 7 swimmers: 34, 29, 41, 36, 31, 45, 38. Build the five-number summary. -> Ordered: 29, 31, 34, 36, 38, 41, 45. Median 36. Lower half 29, 31, 34 -> Q1 = 31. Upper half 38, 41, 45 -> Q3 = 41. Summary: 29, 31, 36, 41, 45. Range 16.",
  faded:
    "\"Data: 12, 15, 18, 21, 24, 27, 30, 33, 36 (nine values, already ordered). Median = 24. Lower half: 12, 15, 18, 21, so Q1 = (15 + 18) / 2 = ___. Upper half: 27, 30, 33, 36, so Q3 = ___.\" -> Q1 = 16.5; Q3 = 31.5",
};

export const G9U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the data 7, 12, 9, 15, 11, find the range and the median.",
    answer: "Range 8; median 11", accept: ["Range = 8; median = 11", "8; 11"],
    hints: [
      "What must you do to the list before either number can be read off?",
      "Ordered list: 7, 9, 11, 12, 15. The median is the middle position; the range uses only the two ends.",
      "Count in to the 3rd value for the median; subtract the first value from the last for the range.",
    ],
  },
  {
    n: 2, type: "short",
    question: "For the data 4, 9, 6, 13, 10, 8, 12, find Q1 and Q3.",
    answer: "Q1 = 6; Q3 = 12", accept: ["6; 12"],
    hints: [
      "Seven values: where is the median, and what is left in each half once it is set aside?",
      "Ordered: 4, 6, 8, 9, 10, 12, 13. Cross out the median 9; three values remain on each side.",
      "Take the middle value of the lower three for Q1 and the middle value of the upper three for Q3.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The five-number summary of 3, 8, 5, 10, 7, 12, 6 is:",
    choices: ["3, 6, 7, 8, 12", "3, 5, 7, 10, 12", "3, 5, 7, 10, 15", "5, 3, 7, 10, 12"], answer: "3, 5, 7, 10, 12",
    hints: [
      "Which landmark can you check first to eliminate options - the minimum or the maximum?",
      "Order the data: 3, 5, 6, 7, 8, 10, 12. Option A used the middle values of the whole list in place of the quartiles; option C put the range where the maximum belongs.",
      "Read the five landmarks off the ordered list in order: first value, middle of lower half, middle value, middle of upper half, last value. (Option D fails before it starts: a summary is always written smallest to largest.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "A distribution has five-number summary: minimum 12, Q1 18, median 25, Q3 31, maximum 40. What is its range?",
    answer: "28", accept: ["Range = 28"],
    hints: [
      "Which two of the five numbers does the range use - and which three does it ignore?",
      "The range is end to end: it uses only the minimum and the maximum.",
      "Subtract the minimum from the maximum.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Goals scored by a hockey team in 11 games: 2, 0, 3, 1, 2, 4, 2, 1, 3, 2, 5. Give the five-number summary.",
    answer: "0, 1, 2, 3, 5",
    hints: [
      "Eleven values: which position is the median, and how many values sit in each half?",
      "Ordered: 0, 1, 1, 2, 2, 2, 2, 3, 3, 4, 5. Five values below the median, five above.",
      "Q1 is the middle of the lower five; Q3 is the middle of the upper five; the ends of the whole list give the minimum and maximum.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Build the five-number summary of 20, 26, 22, 30, 24, 28.",
    answer: "20, 22, 25, 28, 30",
    hints: [
      "Six values: is there a single middle value, and how does that change the median step?",
      "Ordered: 20, 22, 24, 26, 28, 30. The median averages the 3rd and 4th values; the split falls between them.",
      "Average the two middle values for the median; take the middle value of each three-value half for the quartiles; the ends are the minimum and maximum.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "The median of 5, 9, 13, 17, 21, 25 is:",
    choices: ["13", "30", "17", "15"], answer: "15",
    hints: [
      "With six values there is no single middle - what replaces it?",
      "The two middle values are 13 and 17. Option A picks the lower one, option C the upper one, option B adds them and stops.",
      "Average the two middle values: add them, then divide by 2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya builds the five-number summary of 6, 10, 14, 18, 22, 26, 30. She writes: minimum 6, Q1 = 12, median 18, Q3 = 24, maximum 30. Find her error and give the correct Q1 and Q3.",
    answer: "Q1 = 10; Q3 = 26", accept: ["Priya included the median 18 in BOTH halves. With an odd count, the median belongs to neither half. Lower half is 6, 10, 14 -> Q1 = 10. Upper half is 22, 26, 30 -> Q3 = 26.", "10; 26"],
    hints: [
      "Priya's halves each have FOUR values, but the data set has only seven. Where did the extra value come from?",
      "She counted the median 18 twice - once at the top of the lower half and once at the bottom of the upper half.",
      "Remove 18 from both halves, leaving three values per side; each quartile is the middle value of its three.",
    ],
    wrongFeedback:
      "The median is the fence between the halves, not a member of either one. With an odd count, set the median aside first - each half is only the values strictly below it or strictly above it.",
  },
  {
    n: 9, type: "short",
    question: "The heights of 8 seedlings (in cm) are 23, 31, 27, 35, 29, 33, 25, 37. Give the five-number summary and the range.",
    answer: "23, 26, 30, 34, 37; range 14", accept: ["Summary 23, 26, 30, 34, 37; range = 14"],
    hints: [
      "Eight values: the split falls between which two positions?",
      "Ordered: 23, 25, 27, 29, 31, 33, 35, 37. Each half has four values, so each quartile averages two middle values.",
      "Average positions 4 and 5 for the median, positions 2 and 3 for Q1, positions 6 and 7 for Q3; subtract the ends for the range.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Exam scores (out of 100) for 10 students: 45, 52, 48, 60, 55, 49, 63, 51, 58, 47. (a) Build the five-number summary. (b) State the range.",
    answer: "(a) 45, 48, 51.5, 58, 63. (b) Range 18", accept: ["45, 48, 51.5, 58, 63; 18", "(a) 45, 48, 51.5, 58, 63 (b) 18"],
    hints: [
      "Ten values, five per half: which values will be single picks and which will be averages?",
      "Ordered: 45, 47, 48, 49, 51 | 52, 55, 58, 60, 63. With five in each half, each quartile is the middle value of its half; only the median is an average.",
      "Take the 3rd value of the lower half for Q1, the 3rd value of the upper half for Q3, average the two values across the split for the median, and subtract the first value from the last for the range.",
    ],
  },
];

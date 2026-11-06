// Lesson G9U08 L1 - transcribed from curriculum/content/G9U08-spread.md
import type { PracticeItem } from "../u04";
import type { G9U08LessonData } from "./index";

export const G9U08L1_GOAL =
  "I can build the five-number summary of a distribution - minimum, Q1, median, Q3, maximum - and use it to describe how spread out the data are.";

export const G9U08L1_VOCAB = [
  { term: "Distribution", def: "a set of data values, thought of as one whole group whose shape and spread can be described." },
  { term: "Five-number summary", def: "five landmarks that summarize a distribution: minimum, Q1, median, Q3, maximum." },
  { term: "Lower quartile (Q1)", def: "the median of the lower half of the ordered data. About one quarter of the values lie at or below it." },
  { term: "Upper quartile (Q3)", def: "the median of the upper half of the ordered data. About three quarters of the values lie at or below it." },
];

export const G9U08L1_TEACHING: G9U08LessonData["teaching"] = {
  workedExample:
    "Quiz scores of 9 students: 62, 71, 68, 75, 80, 66, 71, 90, 58. Step 1: Always order first: 58, 62, 66, 68, 71, 71, 75, 80, 90. Step 2: The median is the middle value, the 5th of 9: median = 71. Step 3: Split at the median. The median itself belongs to NEITHER half. Lower half: 58, 62, 66, 68. Upper half: 71, 75, 80, 90. Step 4: Q1 is the median of the lower half. Four values, so average the middle two: Q1 = (62 + 66) / 2 = 64. Q3 is the median of the upper half: Q3 = (75 + 80) / 2 = 77.5. Step 5: Read off the ends: minimum 58, maximum 90, range = 90 - 58 = 32. Five-number summary: 58, 64, 71, 77.5, 90. Say it plainly: sort, find the middle, then find the middle of each half. The five numbers are a map of the whole distribution.",
  selfExplanation: {
    prompt: "Why is the median 71 NOT included in either half when finding Q1 and Q3?",
    choices: [
      "The median is the dividing point between the halves; each half is the values strictly below it or strictly above it",
      "Because 71 appears twice",
      "Because the median is counted in the lower half only",
    ],
    answer: "The median is the dividing point between the halves; each half is the values strictly below it or strictly above it",
  },
  paired: "Lap times (seconds) for 7 swimmers: 34, 29, 41, 36, 31, 45, 38. Build the five-number summary. -> Ordered: 29, 31, 34, 36, 38, 41, 45. Median 36. Lower half 29, 31, 34 -> Q1 = 31. Upper half 38, 41, 45 -> Q3 = 41. Summary: 29, 31, 36, 41, 45. Range 16.",
  faded:
    "\"Data: 12, 15, 18, 21, 24, 27, 30, 33, 36 (nine values, already ordered). Median = 24. Lower half: 12, 15, 18, 21, so Q1 = (15 + 18) / 2 = ___. Upper half: 27, 30, 33, 36, so Q3 = ___.\" -> Q1 = 16.5; Q3 = 31.5",
  visuals: {
      workedExample: {"kind": "dotPlot", "min": 55, "max": 95, "step": 5, "stacks": [{"value": 58, "count": 1}, {"value": 62, "count": 1}, {"value": 66, "count": 1}, {"value": 68, "count": 1}, {"value": 71, "count": 2}, {"value": 75, "count": 1}, {"value": 80, "count": 1}, {"value": 90, "count": 1}], "axisLabel": "Quiz score", "caption": "The nine quiz scores as a dot plot — one dot per student, in the order the axis reads: 58, 62, 66, 68, 71, 71, 75, 80, 90. Work the recipe on the dots: the middle dot (5th of 9) is the median; the middle of the four dots below it gives Q1; the middle of the four above gives Q3. The worked summary is 58, 64, 71, 77.5, 90, with range 32."},
      paired: {"kind": "dotPlot", "min": 25, "max": 50, "step": 5, "stacks": [{"value": 29, "count": 1}, {"value": 31, "count": 1}, {"value": 34, "count": 1}, {"value": 36, "count": 1}, {"value": 38, "count": 1}, {"value": 41, "count": 1}, {"value": 45, "count": 1}], "axisLabel": "Lap time (seconds)", "caption": "The seven lap times plotted: 29, 31, 34, 36, 38, 41, 45 seconds. Seven dots — the median is the single middle dot, and each half keeps three dots, so each quartile is a single dot too. The paired summary: 29, 31, 36, 41, 45; range 16."},
  },
};

export const G9U08L1_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "dotPlot", "min": 5, "max": 17, "step": 1, "stacks": [{"value": 7, "count": 1}, {"value": 9, "count": 1}, {"value": 11, "count": 1}, {"value": 12, "count": 1}, {"value": 15, "count": 1}], "axisLabel": "Value", "caption": "The five values plotted: 7, 9, 11, 12, 15. Ordering is already done by the axis — what remains is reading position: the median is the middle dot, and the range uses only the two end dots. The plot orders the data; it does not pick the middle for you."},
    n: 1, type: "short",
    question: "For the data 7, 12, 9, 15, 11, find the range and the median.",
    answer: "Range 8; median 11", accept: ["Range = 8; median = 11", "8; 11"],
    hints: [
      "What must you do to the list before either number can be read off?",
      "Ordered list: 7, 9, 11, 12, 15. The median is the middle position; the range uses only the two ends.",
      "Count in to the 3rd value for the median; subtract the first value from the last for the range.",
    ],
    wrongFeedback:
      "Order first: 7, 9, 11, 12, 15. Range = 15 - 7 = 8; the median is the middle value, 11.",
  },
  {
    visual: {"kind": "dotPlot", "min": 2, "max": 15, "step": 1, "stacks": [{"value": 4, "count": 1}, {"value": 6, "count": 1}, {"value": 8, "count": 1}, {"value": 9, "count": 1}, {"value": 10, "count": 1}, {"value": 12, "count": 1}, {"value": 13, "count": 1}], "axisLabel": "Value", "caption": "The seven values plotted: 4, 6, 8, 9, 10, 12, 13. Set the median dot aside first — it belongs to NEITHER half. Q1 is the middle dot of the three below it; Q3 is the middle dot of the three above it."},
    n: 2, type: "short",
    question: "For the data 4, 9, 6, 13, 10, 8, 12, find Q1 and Q3.",
    answer: "Q1 = 6; Q3 = 12", accept: ["6; 12"],
    hints: [
      "Seven values: where is the median, and what is left in each half once it is set aside?",
      "Ordered: 4, 6, 8, 9, 10, 12, 13. Cross out the median 9; three values remain on each side.",
      "Take the middle value of the lower three for Q1 and the middle value of the upper three for Q3.",
    ],
    wrongFeedback:
      "Order: 4, 6, 8, 9, 10, 12, 13. The median 9 is in neither half: lower half 4, 6, 8 gives Q1 = 6; upper half 10, 12, 13 gives Q3 = 12.",
  },
  {
    visual: {"kind": "dotPlot", "min": 2, "max": 14, "step": 1, "stacks": [{"value": 3, "count": 1}, {"value": 5, "count": 1}, {"value": 6, "count": 1}, {"value": 7, "count": 1}, {"value": 8, "count": 1}, {"value": 10, "count": 1}, {"value": 12, "count": 1}], "axisLabel": "Value", "caption": "The data plotted: 3, 5, 6, 7, 8, 10, 12 — every value visible, no summary marked. Check the options against the dots in landmark order: smallest dot, middle of the lower half, middle dot, middle of the upper half, largest dot. One option fails before it starts: a summary is always written smallest to largest."},
    n: 3, type: "mc",
    question: "The five-number summary of 3, 8, 5, 10, 7, 12, 6 is:",
    choices: ["3, 6, 7, 8, 12", "3, 5, 7, 10, 12", "3, 5, 7, 10, 15", "5, 3, 7, 10, 12"], answer: "3, 5, 7, 10, 12",
    hints: [
      "Which landmark can you check first to eliminate options - the minimum or the maximum?",
      "Order the data: 3, 5, 6, 7, 8, 10, 12. Option A used the middle values of the whole list in place of the quartiles; option C put the range where the maximum belongs.",
      "Read the five landmarks off the ordered list in order: first value, middle of lower half, middle value, middle of upper half, last value. (Option D fails before it starts: a summary is always written smallest to largest.)",
    ],
    wrongFeedback:
      "Order the data: 3, 5, 6, 7, 8, 10, 12. Median 7; lower half 3, 5, 6 gives Q1 = 5; upper half 8, 10, 12 gives Q3 = 10. Summary: 3, 5, 7, 10, 12.",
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
    wrongFeedback:
      "Range uses the extremes only: 40 - 12 = 28. The quartiles and median do not enter a range calculation.",
  },
  {
    visual: {"kind": "dotPlot", "min": 0, "max": 6, "step": 1, "stacks": [{"value": 0, "count": 1}, {"value": 1, "count": 2}, {"value": 2, "count": 4}, {"value": 3, "count": 2}, {"value": 4, "count": 1}, {"value": 5, "count": 1}], "axisLabel": "Goals in a game", "caption": "The 11 games plotted (check the stacks: 1 + 2 + 4 + 2 + 1 + 1 = 11). The median is the 6th dot along the axis; five dots sit in each half, so each quartile is the middle dot of its five. Read the five landmarks off the stacks in order."},
    n: 5, type: "short",
    question: "Goals scored by a hockey team in 11 games: 2, 0, 3, 1, 2, 4, 2, 1, 3, 2, 5. Give the five-number summary.",
    answer: "0, 1, 2, 3, 5",
    hints: [
      "Eleven values: which position is the median, and how many values sit in each half?",
      "Ordered: 0, 1, 1, 2, 2, 2, 2, 3, 3, 4, 5. Five values below the median, five above.",
      "Q1 is the middle of the lower five; Q3 is the middle of the upper five; the ends of the whole list give the minimum and maximum.",
    ],
    wrongFeedback:
      "Order: 0, 1, 1, 2, 2, 2, 2, 3, 3, 4, 5. Median 2; Q1 = 1 (median of the lower five); Q3 = 3. Summary: 0, 1, 2, 3, 5.",
  },
  {
    visual: {"kind": "dotPlot", "min": 18, "max": 32, "step": 2, "stacks": [{"value": 20, "count": 1}, {"value": 22, "count": 1}, {"value": 24, "count": 1}, {"value": 26, "count": 1}, {"value": 28, "count": 1}, {"value": 30, "count": 1}], "axisLabel": "Value", "caption": "The six values plotted: 20, 22, 24, 26, 28, 30. Six dots — there is NO single middle dot: the median averages the 3rd and 4th dots, and the split falls between them, leaving three dots per half for the quartiles."},
    n: 6, type: "short",
    question: "Build the five-number summary of 20, 26, 22, 30, 24, 28.",
    answer: "20, 22, 25, 28, 30",
    hints: [
      "Six values: is there a single middle value, and how does that change the median step?",
      "Ordered: 20, 22, 24, 26, 28, 30. The median averages the 3rd and 4th values; the split falls between them.",
      "Average the two middle values for the median; take the middle value of each three-value half for the quartiles; the ends are the minimum and maximum.",
    ],
    wrongFeedback:
      "Order: 20, 22, 24, 26, 28, 30. Even count: the median splits the middle pair, (24 + 26) / 2 = 25; Q1 = 22 and Q3 = 28 come from the two halves of three.",
  },
  {
    visual: {"kind": "dotPlot", "min": 4, "max": 26, "step": 2, "stacks": [{"value": 5, "count": 1}, {"value": 9, "count": 1}, {"value": 13, "count": 1}, {"value": 17, "count": 1}, {"value": 21, "count": 1}, {"value": 25, "count": 1}], "axisLabel": "Value", "caption": "The six values plotted: 5, 9, 13, 17, 21, 25. The two middle dots are 13 and 17 — one option picks the lower one, one picks the upper one, one adds them and stops. The median of an even count is the AVERAGE of the two middle values."},
    n: 7, type: "mc",
    question: "The median of 5, 9, 13, 17, 21, 25 is:",
    choices: ["13", "30", "17", "15"], answer: "15",
    hints: [
      "With six values there is no single middle - what replaces it?",
      "The two middle values are 13 and 17. Option A picks the lower one, option C the upper one, option B adds them and stops.",
      "Average the two middle values: add them, then divide by 2.",
    ],
    wrongFeedback:
      "Six values: the median is the average of the 3rd and 4th values: (13 + 17) / 2 = 15.",
  },
  {
    visual: {"kind": "dotPlot", "min": 4, "max": 32, "step": 2, "stacks": [{"value": 6, "count": 1}, {"value": 10, "count": 1}, {"value": 14, "count": 1}, {"value": 18, "count": 1}, {"value": 22, "count": 1}, {"value": 26, "count": 1}, {"value": 30, "count": 1}], "axisLabel": "Value", "caption": "Priya's data plotted: 6, 10, 14, 18, 22, 26, 30 — seven dots. Count the halves on the plot: if the median dot (18) were counted in BOTH halves, each half would show four dots — but seven dots cannot make two halves of four. Set the median aside; each half has exactly three dots, and each quartile is the middle dot of its three."},
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya builds the five-number summary of 6, 10, 14, 18, 22, 26, 30. She writes: minimum 6, Q1 = 12, median 18, Q3 = 24, maximum 30. Find her error and give the correct Q1 and Q3.",
    answer: "Q1 = 10; Q3 = 26", accept: ["Priya included the median 18 in BOTH halves. With an odd count, the median belongs to neither half. Lower half is 6, 10, 14 -> Q1 = 10. Upper half is 22, 26, 30 -> Q3 = 26."],
    hints: [
      "Priya's halves each have FOUR values, but the data set has only seven. Where did the extra value come from?",
      "She counted the median 18 twice - once at the top of the lower half and once at the bottom of the upper half.",
      "Remove 18 from both halves, leaving three values per side; each quartile is the middle value of its three.",
    ],
    wrongFeedback:
      "The median is the fence between the halves, not a member of either one. With an odd count, set the median aside first - each half is only the values strictly below it or strictly above it.",
  },
  {
    visual: {"kind": "dotPlot", "min": 20, "max": 40, "step": 5, "stacks": [{"value": 23, "count": 1}, {"value": 25, "count": 1}, {"value": 27, "count": 1}, {"value": 29, "count": 1}, {"value": 31, "count": 1}, {"value": 33, "count": 1}, {"value": 35, "count": 1}, {"value": 37, "count": 1}], "axisLabel": "Seedling height (cm)", "caption": "The eight seedling heights plotted: 23, 25, 27, 29, 31, 33, 35, 37 cm. Eight dots, four per half: the median averages the 4th and 5th dots, Q1 averages the 2nd and 3rd, Q3 averages the 6th and 7th. The range subtracts the two end dots."},
    n: 9, type: "short",
    question: "The heights of 8 seedlings (in cm) are 23, 31, 27, 35, 29, 33, 25, 37. Give the five-number summary and the range.",
    answer: "23, 26, 30, 34, 37; range 14", accept: ["Summary 23, 26, 30, 34, 37; range = 14"],
    hints: [
      "Eight values: the split falls between which two positions?",
      "Ordered: 23, 25, 27, 29, 31, 33, 35, 37. Each half has four values, so each quartile averages two middle values.",
      "Average positions 4 and 5 for the median, positions 2 and 3 for Q1, positions 6 and 7 for Q3; subtract the ends for the range.",
    ],
    wrongFeedback:
      "Order: 23, 25, 27, 29, 31, 33, 35, 37. Median (29 + 31) / 2 = 30; Q1 = (25 + 27) / 2 = 26; Q3 = (33 + 35) / 2 = 34; range = 37 - 23 = 14.",
  },
  {
    visual: {"kind": "dotPlot", "min": 40, "max": 65, "step": 5, "stacks": [{"value": 45, "count": 1}, {"value": 47, "count": 1}, {"value": 48, "count": 1}, {"value": 49, "count": 1}, {"value": 51, "count": 1}, {"value": 52, "count": 1}, {"value": 55, "count": 1}, {"value": 58, "count": 1}, {"value": 60, "count": 1}, {"value": 63, "count": 1}], "axisLabel": "Exam score (out of 100)", "caption": "The ten exam scores plotted — five dots in each half of the axis split. With five per half, each quartile is a single middle dot of its half; only the median is an average, of the two dots straddling the split. Part (b) uses only the two end dots."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Exam scores (out of 100) for 10 students: 45, 52, 48, 60, 55, 49, 63, 51, 58, 47. (a) Build the five-number summary. (b) State the range.",
    answer: "Minimum 45; Q1 48; median 51.5; Q3 58; maximum 63; range 18", accept: ["Min 45; Q1 48; median 51.5; Q3 58; max 63; range 18", "Minimum 45; Q1 48; median 51.5; Q3 58; maximum 63. Range 18"],
    hints: [
      "Ten values, five per half: which values will be single picks and which will be averages?",
      "Ordered: 45, 47, 48, 49, 51 | 52, 55, 58, 60, 63. With five in each half, each quartile is the middle value of its half; only the median is an average.",
      "Take the 3rd value of the lower half for Q1, the 3rd value of the upper half for Q3, average the two values across the split for the median, and subtract the first value from the last for the range.",
    ],
    wrongFeedback:
      "Order the ten times: 45, 47, 48, 49, 51, 52, 55, 58, 60, 63. The median splits the two middle values: (51 + 52) / 2 = 51.5. The halves are 45-51 and 52-63, so Q1 = 48 and Q3 = 58. Range = 63 - 45 = 18.",
  },
];

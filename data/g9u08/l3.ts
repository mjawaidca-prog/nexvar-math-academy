// Lesson G9U08 L3 - transcribed from curriculum/content/G9U08-spread.md
import type { PracticeItem } from "../u04";

export const G9U08L3_GOAL =
  "I can build a box plot from a data set - box from Q1 to Q3, line at the median, whiskers to the most extreme non-outlier values, outliers as separate points - and I can read a box plot's five landmarks and say what each part represents.";

export const G9U08L3_VOCAB = [
  { term: "Box plot", def: "a graph of the five-number summary on a number line: a box from Q1 to Q3 with a line at the median, and whiskers reaching out toward the extremes." },
  { term: "Whisker", def: "the line segment from the edge of the box to the smallest (or largest) value that is NOT an outlier." },
  { term: "Outlier point", def: "a value beyond the outlier limits, plotted as a separate dot; the whisker does not reach it." },
];

export const G9U08L3_TEACHING = {
  workedExample:
    "Ages of 12 volunteers: 15, 22, 19, 24, 21, 18, 26, 23, 20, 17, 25, 30. Step 1: Summarize first - a box plot is only ever the five numbers, drawn. Ordered: 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 30. Median = (21 + 22) / 2 = 21.5. Lower half 15, 17, 18, 19, 20, 21 -> Q1 = (18 + 19) / 2 = 18.5. Upper half 22, 23, 24, 25, 26, 30 -> Q3 = (24 + 25) / 2 = 24.5. Step 2: Check for outliers before drawing whiskers: IQR = 6; limits are 18.5 - 9 = 9.5 and 24.5 + 9 = 33.5. No value is outside, so the whiskers will reach the true minimum and maximum. Step 3: Draw the axis from 14 to 31. Draw the box from 18.5 to 24.5. Draw a line inside the box at the median, 21.5. Step 4: Draw the left whisker from 18.5 down to 15, and the right whisker from 24.5 up to 30. No separate points. Describe the finished plot in words: \"Axis 14-31; box from 18.5 to 24.5 with a line at 21.5; whiskers ending at 15 and 30; no outlier points.\" Say it plainly: build the summary, test for outliers, THEN draw - the outlier test decides where the whiskers stop.",
  selfExplanation: {
    prompt: "Why must the outlier test come before the whiskers are drawn?",
    choices: [
      "Because the whiskers end at the most extreme values that are not outliers - you cannot know where they stop until the limits are computed",
      "Because drawing is always the last step in mathematics",
    ],
    answer: "Because the whiskers end at the most extreme values that are not outliers - you cannot know where they stop until the limits are computed",
  },
  paired: "Build the box plot for 8, 11, 13, 16, 18, 20, 22, 25 (already ordered) and describe it in words. -> Median = (16 + 18) / 2 = 17. Q1 = (11 + 13) / 2 = 12. Q3 = (20 + 22) / 2 = 21. IQR = 9; limits -1.5 and 34.5, so no outliers. Description: box from 12 to 21 with a line at 17; whiskers ending at 8 and 25; no outlier points.",
  faded:
    "\"Data: 30, 34, 38, 42, 46, 50 (ordered). Summary: min 30, Q1 34, median 40, Q3 46, max 50; IQR = 12, limits 16 and 64 - no outliers. The box is drawn from ___ to ___, the line inside is at ___, and the whiskers end at ___ and ___.\" -> box 34 to 46; line at 40; whiskers end at 30 and 50",
};

export const G9U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the data 6, 9, 11, 13, 15, 17, 19, 21 (already ordered), describe the complete box plot: where the box starts and ends, where the line inside sits, and where the whiskers end.",
    answer: "Box from 10 to 18; line at 14; whiskers end at 6 and 21; no outlier points", accept: ["Median = (13 + 15) / 2 = 14. Lower half 6, 9, 11, 13 -> Q1 = (9 + 11) / 2 = 10. Upper half 15, 17, 19, 21 -> Q3 = (17 + 19) / 2 = 18. IQR = 8; limits -2 and 30 -> no outliers. Box from 10 to 18; line at 14; whiskers end at 6 and 21."],
    hints: [
      "A box plot is a drawing of which five numbers? Compute them before describing anything.",
      "Eight values: each half has four, so both quartiles are averages of two middle values, and the median is too.",
      "Average the two middle values of the whole list for the median line, of the lower half for the box's left edge, of the upper half for the right edge; test the extremes against the limits, then place the whisker ends.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A box plot is described: \"Axis 0-50. The left whisker ends at 12. The box runs from 20 to 38, with the line inside at 30. The right whisker ends at 46. No separate points.\" State the minimum, Q1, median, Q3, maximum and IQR.",
    answer: "Min 12, Q1 20, median 30, Q3 38, max 46; IQR = 18", accept: ["12, 20, 30, 38, 46; 18"],
    hints: [
      "Match each feature of the description to a landmark: whisker ends, box edges, line.",
      "With no separate points, both whisker ends are true extremes of the data.",
      "Read the five values off in order - left whisker end, box left edge, line, box right edge, right whisker end - then subtract the box edges for the IQR.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The box in a box plot (from Q1 to Q3) contains approximately what percent of the data?",
    choices: ["25%", "50%", "75%", "100%"], answer: "50%",
    hints: [
      "The quartiles cut the data into four groups - how many of those groups lie between Q1 and Q3?",
      "Q1 to median is one quarter; median to Q3 is another quarter.",
      "Add the two quarters that sit inside the box.",
    ],
  },
  {
    n: 4, type: "short",
    question: "For the data 40, 44, 47, 50, 52, 55, 57, 60, 63, 95 (already ordered), describe the complete box plot, including where the whiskers end and any separate points.",
    answer: "Box from 47 to 60; line at 53.5; left whisker ends at 40; right whisker ends at 63; 95 plotted as a separate point", accept: ["Median = (52 + 55) / 2 = 53.5. Lower half 40, 44, 47, 50, 52 -> Q1 = 47. Upper half 55, 57, 60, 63, 95 -> Q3 = 60. IQR = 13; upper limit = 60 + 19.5 = 79.5 -> 95 is an outlier; lower limit = 47 - 19.5 = 27.5 -> no low outlier. The right whisker stops at 63, the largest non-outlier value."],
    hints: [
      "One value sits far from the rest. Before placing the right whisker, what test must it pass?",
      "Five values per half: each quartile is the middle value of its half. Build the IQR and the upper limit next.",
      "Compare 95 with the upper limit: if it is beyond, the whisker stops at the largest value inside the limits and 95 becomes a separate point.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A coach's box plot of practice laps completed is described: \"Minimum 8, Q1 11, median 14, Q3 17, maximum 23; no outlier points.\" (a) Find the IQR. (b) About what fraction of the players completed between 11 and 17 laps?",
    answer: "(a) IQR = 6. (b) About 1/2", accept: ["(a) 6 (b) About half of the players - 11 and 17 are Q1 and Q3, and the box always holds the middle 50% of the data"],
    hints: [
      "The numbers 11 and 17 are not just numbers - which landmarks are they, and what does the region between those landmarks always contain?",
      "They are the two edges of the box.",
      "For (a), subtract the box edges. For (b), recall what share of the data the box represents.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A box plot of exam scores is described: \"Left whisker ends at 42; box from 58 to 79; line inside at 70; right whisker ends at 91; no separate points.\" (a) What is the range of the middle 50% of scores? (b) A student scored 50. In which quarter of the class does that score fall?",
    answer: "(a) 21 points. (b) The bottom quarter", accept: ["(a) 21 (the IQR: 79 - 58). (b) The bottom quarter - 50 lies between the minimum (42) and Q1 (58), so it is among the lowest 25% of scores."],
    hints: [
      "\"Middle 50%\" is the box by another name. For (b), locate 50 among the five landmarks: which two does it sit between?",
      "Landmarks in order: 42, 58, 70, 79, 91. Each gap between neighbouring landmarks holds about a quarter of the class.",
      "For (a), subtract the box edges. For (b), name the quarter by the landmarks on either side of 50.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "In a box plot, a value plotted as a separate point beyond the right whisker means:",
    choices: ["It is the maximum, and the whisker was drawn too short by mistake", "It is an outlier by the 1.5 x IQR rule, and the whisker stops at the largest value that is not an outlier", "It is equal to Q3", "The plot is invalid and must be redrawn without it"], answer: "It is an outlier by the 1.5 x IQR rule, and the whisker stops at the largest value that is not an outlier",
    hints: [
      "Separate points are a deliberate part of the graph's grammar - what rule decides whether a value becomes one?",
      "Whiskers reach only to values inside the outlier limits; anything beyond a limit gets its own point.",
      "Connect the separate point to the outlier rule from L2 and to where the whisker therefore ends.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mateo draws a box plot for the data 10, 12, 14, 15, 16, 18, 20, 44 (already ordered). He draws the box from 13 to 19, a line at 15.5, and the right whisker all the way out to 44, saying \"44 is the maximum, so the whisker has to reach it.\" Find his error and describe the correct right side of the plot.",
    answer: "44 is an outlier (upper limit 28); the right whisker must stop at 20 and 44 is a separate point", accept: ["Mateo's box and line are correct (Q1 = 13, median = 15.5, Q3 = 19), but 44 is an outlier: IQR = 6, so the upper limit is 19 + 1.5 x 6 = 28, and 44 > 28. The right whisker must stop at 20 - the largest value that is not an outlier - and 44 must be plotted as a separate point. A whisker reaches the maximum only when the maximum is not an outlier."],
    hints: [
      "Mateo's error is not in the box. Test his claim with the L2 rule: what is the upper limit for this data?",
      "IQR = Q3 - Q1 = 19 - 13 = 6. The rule allows 1.5 x 6 beyond Q3.",
      "Build the upper limit, compare 44 with it, then name the largest in-limit value - that is where the whisker ends - and state how 44 is plotted instead.",
    ],
    wrongFeedback:
      "Whiskers end at the most extreme values that are NOT outliers. Run the 1.5 x IQR test first - if an extreme value fails it, the whisker stops short and the value becomes its own point.",
  },
  {
    n: 9, type: "short",
    question: "Snowfall (in cm) from 11 storms: 4, 6, 5, 8, 7, 9, 6, 10, 7, 6, 12. Describe the complete box plot.",
    answer: "Box from 6 to 9; line at 7; whiskers end at 4 and 12; no outlier points", accept: ["Ordered: 4, 5, 6, 6, 6, 7, 7, 8, 9, 10, 12. Median 7. Lower half 4, 5, 6, 6, 6 -> Q1 = 6. Upper half 7, 8, 9, 10, 12 -> Q3 = 9. IQR = 3; limits 6 - 4.5 = 1.5 and 9 + 4.5 = 13.5 -> no outliers."],
    hints: [
      "Eleven values: the median is a single value to set aside. What is left in each half?",
      "Ordered: 4, 5, 6, 6, 6, 7, 7, 8, 9, 10, 12 - five values per half, so each quartile is a middle value, not an average.",
      "Read Q1 and Q3 from the halves, build the limits from the IQR, test the two extreme values, then describe box, line, whisker ends and points.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A box plot of daily screen time (hours) for a class is described: \"Axis 0-10. The left whisker ends at 1. The box runs from 3 to 5, with the line inside at 4. The right whisker ends at 8. A single point is plotted at 9.5.\" (a) State Q1, the median, Q3 and the IQR. (b) About what percent of the students had screen time of 5 hours or less? (c) Verify, using the 1.5 x IQR rule, that the point at 9.5 really is an outlier - and explain why the whisker stops at 8.",
    answer: "(a) Q1 = 3, median = 4, Q3 = 5, IQR = 2. (b) About 75%. (c) Upper limit = 8; 9.5 > 8, so it is an outlier; the whisker stops at 8, the largest non-outlier value", accept: ["(a) Q1 = 3, median = 4, Q3 = 5, IQR = 2. (b) About 75% - 5 is Q3, and about three quarters of the data lie at or below Q3. (c) Upper limit = Q3 + 1.5 x IQR = 5 + 3 = 8. Since 9.5 > 8, it is an outlier and is plotted separately; the whisker stops at 8, the largest value that is not an outlier (the lower limit is 3 - 3 = 0, so the left whisker legitimately reaches 1)."],
    hints: [
      "Parts (a) and (b) are pure reading: box edges, line, and the quarter-shares of a plot. Part (c) asks you to audit the plot with the L2 rule.",
      "The IQR is the width of the box: 5 - 3. The rule stretches 1.5 x IQR above Q3.",
      "For (c): compute the upper limit from Q3 and the IQR, compare it with 9.5, and state what the whisker end must therefore be.",
    ],
  },
];

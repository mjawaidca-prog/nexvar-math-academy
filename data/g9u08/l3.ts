// Lesson G9U08 L3 - transcribed from curriculum/content/G9U08-spread.md
import type { PracticeItem } from "../u04";
import type { G9U08LessonData } from "./index";

export const G9U08L3_GOAL =
  "I can build a box plot from a data set - box from Q1 to Q3, line at the median, whiskers to the most extreme non-outlier values, outliers as separate points - and I can read a box plot's five landmarks and say what each part represents.";

export const G9U08L3_VOCAB = [
  { term: "Box plot", def: "a graph of the five-number summary on a number line: a box from Q1 to Q3 with a line at the median, and whiskers reaching out toward the extremes." },
  { term: "Whisker", def: "the line segment from the edge of the box to the smallest (or largest) value that is NOT an outlier." },
  { term: "Outlier point", def: "a value beyond the outlier limits, plotted as a separate dot; the whisker does not reach it." },
];

export const G9U08L3_TEACHING: G9U08LessonData["teaching"] = {
  workedExample:
    "Ages of 12 volunteers: 15, 22, 19, 24, 21, 18, 26, 23, 20, 17, 25, 30. Step 1: Summarize first - a box plot is only ever the five numbers, drawn. Ordered: 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 30. Median = (21 + 22) / 2 = 21.5. Lower half 15, 17, 18, 19, 20, 21 -> Q1 = (18 + 19) / 2 = 18.5. Upper half 22, 23, 24, 25, 26, 30 -> Q3 = (24 + 25) / 2 = 24.5. Step 2: Check for outliers before drawing whiskers: IQR = 6; limits are 18.5 - 9 = 9.5 and 24.5 + 9 = 33.5. No value is outside, so the whiskers will reach the true minimum and maximum. Step 3: Draw the axis from 14 to 31. Draw the box from 18.5 to 24.5. Draw a line inside the box at the median, 21.5. Step 4: Draw the left whisker from 18.5 down to 15, and the right whisker from 24.5 up to 30. No separate points. Describe the finished plot in words: \"Axis 14-31; box from 18.5 to 24.5 with a line at 21.5; whiskers ending at 15 and 30; no outlier points.\" Say it plainly: build the summary, test for outliers, THEN draw - the outlier test decides where the whiskers stop.",
  selfExplanation: {
    prompt: "Why must the outlier test come before the whiskers are drawn?",
    choices: [
      "Because whiskers end at the most extreme non-outlier values - you cannot know those until the limits are computed",
      "Because drawing is always the last step in mathematics",
      "Because outliers are always drawn at the end of the right whisker only",
    ],
    answer: "Because whiskers end at the most extreme non-outlier values - you cannot know those until the limits are computed",
  },
  paired: "Build the box plot for 8, 11, 13, 16, 18, 20, 22, 25 (already ordered) and describe it in words. -> Median = (16 + 18) / 2 = 17. Q1 = (11 + 13) / 2 = 12. Q3 = (20 + 22) / 2 = 21. IQR = 9; limits -1.5 and 34.5, so no outliers. Description: box from 12 to 21 with a line at 17; whiskers ending at 8 and 25; no outlier points.",
  faded:
    "\"Data: 30, 34, 38, 42, 46, 50 (ordered). Summary: min 30, Q1 34, median 40, Q3 46, max 50; IQR = 12, limits 16 and 64 - no outliers. The box is drawn from ___ to ___, the line inside is at ___, and the whiskers end at ___ and ___.\" -> box 34 to 46; line at 40; whiskers end at 30 and 50",
  visuals: {
      workedExample: {"kind": "boxPlot", "min": 15, "q1": 18.5, "median": 21.5, "q3": 24.5, "max": 30, "caption": "The finished box plot for the 12 volunteers' ages: box from Q1 = 18.5 to Q3 = 24.5 with the median line at 21.5, whiskers reaching 15 and 30. The outlier test came first — IQR = 6, limits 9.5 and 33.5 — so no value is plotted as a separate point and the whiskers reach the true extremes.", "axisMin": 14, "axisMax": 31, "step": 1, "axisLabel": "Age (years)"},
      paired: {"kind": "boxPlot", "min": 8, "q1": 12, "median": 17, "q3": 21, "max": 25, "caption": "The paired box plot, built and drawn: box from 12 to 21, median line at 17, whiskers ending at 8 and 25. The limits (−1.5 and 34.5) caught no outliers, so both whiskers reach the extremes."},
  },
};

export const G9U08L3_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "dotPlot", "min": 5, "max": 22, "step": 1, "stacks": [{"value": 6, "count": 1}, {"value": 9, "count": 1}, {"value": 11, "count": 1}, {"value": 13, "count": 1}, {"value": 15, "count": 1}, {"value": 17, "count": 1}, {"value": 19, "count": 1}, {"value": 21, "count": 1}], "axisLabel": "Value", "caption": "The data plotted as dots — the raw material of the box plot you must describe. A dot plot is NOT a box plot (the box plot itself is drawn from the five-number summary): no box, line or whisker is drawn here. Compute the five landmarks from the dots — median first, then the middle of each half — test the end dots against the outlier fences, and only then describe where the box starts and ends, where its line sits, and where the whiskers stop."},
    n: 1, type: "short",
    question: "For the data 6, 9, 11, 13, 15, 17, 19, 21 (already ordered), describe the complete box plot: where the box starts and ends, where the line inside sits, and where the whiskers end.",
    answer: "Box from 10 to 18; line at 14; whiskers end at 6 and 21; no outlier points", accept: ["Median = (13 + 15) / 2 = 14. Lower half 6, 9, 11, 13 -> Q1 = (9 + 11) / 2 = 10. Upper half 15, 17, 19, 21 -> Q3 = (17 + 19) / 2 = 18. IQR = 8; limits -2 and 30 -> no outliers. Box from 10 to 18; line at 14; whiskers end at 6 and 21."],
    hints: [
      "A box plot is a drawing of which five numbers? Compute them before describing anything.",
      "Eight values: each half has four, so both quartiles are averages of two middle values, and the median is too.",
      "Average the two middle values of the whole list for the median line, of the lower half for the box's left edge, of the upper half for the right edge; test the extremes against the limits, then place the whisker ends.",
    ],
    wrongFeedback:
      "Halves of four: Q1 = (9 + 11) / 2 = 10, median 14, Q3 = (17 + 19) / 2 = 18. The limits (-2 and 30) catch no outliers, so the whiskers run to the extremes: box 10 to 18, line at 14, whiskers ending at 6 and 21.",
  },
  {
    visual: {"kind": "boxPlot", "min": 12, "q1": 20, "median": 30, "q3": 38, "max": 46, "caption": "The described box plot, drawn: left whisker ending at 12, box from 20 to 38 with its line at 30, right whisker ending at 46, and no separate points. Match each feature to its landmark — whisker end, box edge, line, box edge, whisker end — then subtract the box edges for the IQR.", "axisMin": 0, "axisMax": 50, "step": 5},
    n: 2, type: "short",
    question: "A box plot is described: \"Axis 0-50. The left whisker ends at 12. The box runs from 20 to 38, with the line inside at 30. The right whisker ends at 46. No separate points.\" State the minimum, Q1, median, Q3, maximum and IQR.",
    answer: "Min 12, Q1 20, median 30, Q3 38, max 46; IQR = 18", accept: ["12, 20, 30, 38, 46; 18"],
    hints: [
      "Match each feature of the description to a landmark: whisker ends, box edges, line.",
      "With no separate points, both whisker ends are true extremes of the data.",
      "Read the five values off in order - left whisker end, box left edge, line, box right edge, right whisker end - then subtract the box edges for the IQR.",
    ],
    wrongFeedback:
      "Read the five features off the description in order: whisker end 12 = minimum, box edges 20 and 38 = Q1 and Q3, line 30 = median, far whisker 46 = maximum. IQR = 38 - 20 = 18.",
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
    wrongFeedback:
      "The box spans Q1 to Q3 - the middle half of the data: about 50%.",
  },
  {
    visual: {"kind": "dotPlot", "min": 38, "max": 97, "step": 5, "stacks": [{"value": 40, "count": 1}, {"value": 44, "count": 1}, {"value": 47, "count": 1}, {"value": 50, "count": 1}, {"value": 52, "count": 1}, {"value": 55, "count": 1}, {"value": 57, "count": 1}, {"value": 60, "count": 1}, {"value": 63, "count": 1}, {"value": 95, "count": 1}], "axisLabel": "Value", "caption": "The ten values as dots — nine in a steady climb, one (95) far beyond them. The box plot you describe (drawn from the five-number summary) is decided by the fence test: build Q1 and Q3 from the halves (five dots each — single middle dots), stretch 1.5 × IQR above Q3, and let that limit decide whether the right whisker reaches 95 or stops short and leaves 95 as a separate point."},
    n: 4, type: "short",
    question: "For the data 40, 44, 47, 50, 52, 55, 57, 60, 63, 95 (already ordered), describe the complete box plot, including where the whiskers end and any separate points.",
    answer: "Box from 47 to 60; line at 53.5; left whisker ends at 40; right whisker ends at 63; 95 plotted as a separate point", accept: ["Median = (52 + 55) / 2 = 53.5. Lower half 40, 44, 47, 50, 52 -> Q1 = 47. Upper half 55, 57, 60, 63, 95 -> Q3 = 60. IQR = 13; upper limit = 60 + 19.5 = 79.5 -> 95 is an outlier; lower limit = 47 - 19.5 = 27.5 -> no low outlier. The right whisker stops at 63, the largest non-outlier value."],
    hints: [
      "One value sits far from the rest. Before placing the right whisker, what test must it pass?",
      "Five values per half: each quartile is the middle value of its half. Build the IQR and the upper limit next.",
      "Compare 95 with the upper limit: if it is beyond, the whisker stops at the largest value inside the limits and 95 becomes a separate point.",
    ],
    wrongFeedback:
      "Q1 = 47, Q3 = 60, IQR = 13. Upper limit = 60 + 1.5 x 13 = 79.5, so 95 is an outlier plotted separately; the right whisker stops at 63, the largest non-outlier. Box 47 to 60, line at 53.5.",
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
    wrongFeedback:
      "IQR = Q3 - Q1 = 17 - 11 = 6. The box (Q1 to Q3) always holds about half the data - about 1/2 of the practices fall inside it.",
  },
  {
    visual: {"kind": "boxPlot", "min": 42, "q1": 58, "median": 70, "q3": 79, "max": 91, "caption": "The described exam-score box plot, drawn: whiskers ending at 42 and 91, box from 58 to 79, line at 70, no separate points. Part (a) is the box's width. For part (b), locate 50 among the five landmarks — which two does it sit between?"},
    n: 6, type: "short",
    question: "A box plot of exam scores is described: \"Left whisker ends at 42; box from 58 to 79; line inside at 70; right whisker ends at 91; no separate points.\" (a) What is the range of the middle 50% of scores? (b) A student scored 50. In which quarter of the class does that score fall?",
    answer: "(a) 21 points. (b) The bottom quarter", accept: ["(a) 21 (the IQR: 79 - 58). (b) The bottom quarter - 50 lies between the minimum (42) and Q1 (58), so it is among the lowest 25% of scores."],
    hints: [
      "\"Middle 50%\" is the box by another name. For (b), locate 50 among the five landmarks: which two does it sit between?",
      "Landmarks in order: 42, 58, 70, 79, 91. Each gap between neighbouring landmarks holds about a quarter of the class.",
      "For (a), subtract the box edges. For (b), name the quarter by the landmarks on either side of 50.",
    ],
    wrongFeedback:
      "The box width is Q3 - Q1 = 79 - 58 = 21 points. Everything below Q1 (58) is the bottom quarter of the class.",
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
    wrongFeedback:
      "A separate point means the value failed the 1.5 x IQR test - it is an outlier, and the whisker stops at the largest value that is NOT an outlier.",
  },
  {
    visual: {"kind": "dotPlot", "min": 9, "max": 45, "step": 3, "stacks": [{"value": 10, "count": 1}, {"value": 12, "count": 1}, {"value": 14, "count": 1}, {"value": 15, "count": 1}, {"value": 16, "count": 1}, {"value": 18, "count": 1}, {"value": 20, "count": 1}, {"value": 44, "count": 1}], "axisLabel": "Value", "caption": "Mateo's data as dots. His box and line are correct — the dispute is only about the far-right dot, 44. '44 is the maximum, so the whisker has to reach it' is the claim under test: build the upper fence from Q1 and Q3 (his own box edges), compare 44 with it, and describe the correct right side — where the whisker must stop, and how 44 is plotted instead. The finished box plot is drawn from the five-number summary; the fence arithmetic is yours."},
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mateo draws a box plot for the data 10, 12, 14, 15, 16, 18, 20, 44 (already ordered). He draws the box from 13 to 19, a line at 15.5, and the right whisker all the way out to 44, saying \"44 is the maximum, so the whisker has to reach it.\" Find his error and describe the correct right side of the plot.",
    answer: "Yes - 44 is an outlier (upper limit 28)", accept: ["Yes; 44 is an outlier; upper limit 28", "Yes - the check is not done: Q1 = 13, median 15.5, Q3 = 19, so IQR = 6 and the upper limit is 19 + 1.5 x 6 = 28. 44 > 28 is an outlier, so no data point can be drawn at 44; the whisker stops at 20, the largest non-outlier value"],
    hints: [
      "Mateo's error is not in the box. Test his claim with the L2 rule: what is the upper limit for this data?",
      "IQR = Q3 - Q1 = 19 - 13 = 6. The rule allows 1.5 x 6 beyond Q3.",
      "Build the upper limit, compare 44 with it, then name the largest in-limit value - that is where the whisker ends - and state how 44 is plotted instead.",
    ],
    wrongFeedback:
      "Whiskers end at the most extreme values that are NOT outliers. Run the 1.5 x IQR test first - if an extreme value fails it, the whisker stops short and the value becomes its own point.",
  },
  {
    visual: {"kind": "dotPlot", "min": 3, "max": 13, "step": 1, "stacks": [{"value": 4, "count": 1}, {"value": 5, "count": 1}, {"value": 6, "count": 3}, {"value": 7, "count": 2}, {"value": 8, "count": 1}, {"value": 9, "count": 1}, {"value": 10, "count": 1}, {"value": 12, "count": 1}], "axisLabel": "Snowfall (cm)", "caption": "The 11 storms plotted (stacks check: 1 + 1 + 3 + 2 + 1 + 1 + 1 + 1 = 11). The median dot is a single value to set aside, leaving five dots per half — so each quartile is a middle dot, not an average. Build the fences from the IQR, test the two end storms (4 cm and 12 cm), then describe the complete box plot in words: box, line, whisker ends, and any separate points (the drawing itself comes from the five-number summary)."},
    n: 9, type: "short",
    question: "Snowfall (in cm) from 11 storms: 4, 6, 5, 8, 7, 9, 6, 10, 7, 6, 12. Describe the complete box plot.",
    answer: "Box from 6 to 9; line at 7; whiskers end at 4 and 12; no outlier points", accept: ["Ordered: 4, 5, 6, 6, 6, 7, 7, 8, 9, 10, 12. Median 7. Lower half 4, 5, 6, 6, 6 -> Q1 = 6. Upper half 7, 8, 9, 10, 12 -> Q3 = 9. IQR = 3; limits 6 - 4.5 = 1.5 and 9 + 4.5 = 13.5 -> no outliers."],
    hints: [
      "Eleven values: the median is a single value to set aside. What is left in each half?",
      "Ordered: 4, 5, 6, 6, 6, 7, 7, 8, 9, 10, 12 - five values per half, so each quartile is a middle value, not an average.",
      "Read Q1 and Q3 from the halves, build the limits from the IQR, test the two extreme values, then describe box, line, whisker ends and points.",
    ],
    wrongFeedback:
      "Order: 4, 5, 6, 6, 6, 7, 7, 8, 9, 10, 12. Median 7, Q1 = 6, Q3 = 9, IQR = 3; the limits 1.5 and 13.5 catch nothing, so the whiskers reach 4 and 12 with no separate points.",
  },
  {
    visual: {"kind": "boxPlot", "min": 1, "q1": 3, "median": 4, "q3": 5, "max": 8, "caption": "The described screen-time box plot, drawn: box from 3 to 5 with the line at 4, whiskers ending at 1 and 8 — plus one separate point at 9.5, beyond the right whisker (this plot kind draws the whiskers; the separate point is carried in these words). Parts (a) and (b) read off the landmarks. Part (c) is your audit: build the upper limit from Q3 and the IQR, test 9.5 against it, and explain why the whisker stops at 8.", "axisMin": 0, "axisMax": 10, "step": 1, "axisLabel": "Screen time (hours)"},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A box plot of daily screen time (hours) for a class is described: \"Axis 0-10. The left whisker ends at 1. The box runs from 3 to 5, with the line inside at 4. The right whisker ends at 8. A single point is plotted at 9.5.\" (a) State Q1, the median, Q3 and the IQR. (b) About what percent of the students had screen time of 5 hours or less? (c) Verify, using the 1.5 x IQR rule, that the point at 9.5 really is an outlier - and explain why the whisker stops at 8.",
    answer: "(a) Q1 = 3, median = 4, Q3 = 5, IQR = 2. (b) About 75%. (c) Upper limit = 8; 9.5 > 8, so it is an outlier; the whisker stops at 8, the largest non-outlier value", accept: ["(a) Q1 = 3, median = 4, Q3 = 5, IQR = 2. (b) About 75% - 5 is Q3, and about three quarters of the data lie at or below Q3. (c) Upper limit = Q3 + 1.5 x IQR = 5 + 3 = 8. Since 9.5 > 8, it is an outlier and is plotted separately; the whisker stops at 8, the largest value that is not an outlier (the lower limit is 3 - 3 = 0, so the left whisker legitimately reaches 1)."],
    hints: [
      "Parts (a) and (b) are pure reading: box edges, line, and the quarter-shares of a plot. Part (c) asks you to audit the plot with the L2 rule.",
      "The IQR is the width of the box: 5 - 3. The rule stretches 1.5 x IQR above Q3.",
      "For (c): compute the upper limit from Q3 and the IQR, compare it with 9.5, and state what the whisker end must therefore be.",
    ],
    wrongFeedback:
      "Read the plot: box edges are Q1 = 3 and Q3 = 5, the line is the median 4, so IQR = 2. Q3 is the three-quarter mark, so about 75% of students had 5 hours or less. Audit with the rule: upper limit = 5 + 1.5 x 2 = 8; 9.5 > 8 confirms the outlier, and the whisker stops at 8 - the largest value that is not an outlier.",
  },
];

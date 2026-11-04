// Lesson G9U08 L2 - transcribed from curriculum/content/G9U08-spread.md
import type { PracticeItem } from "../u04";

export const G9U08L2_GOAL =
  "I can find the interquartile range of a distribution, and I can use the 1.5 x IQR rule to decide - and justify - whether a value is an outlier.";

export const G9U08L2_VOCAB = [
  { term: "Interquartile range (IQR)", def: "the spread of the middle 50% of the data: IQR = Q3 - Q1." },
  { term: "Outlier", def: "a value that lies more than 1.5 x IQR below Q1 or more than 1.5 x IQR above Q3." },
  { term: "Lower outlier limit", def: "Q1 - 1.5 x IQR. Any value below it is an outlier." },
  { term: "Upper outlier limit", def: "Q3 + 1.5 x IQR. Any value above it is an outlier." },
];

export const G9U08L2_TEACHING = {
  workedExample:
    "Quiz scores: 12, 15, 14, 18, 16, 20, 13, 17, 19, 42. Step 1: Order and summarize: 12, 13, 14, 15, 16, 17, 18, 19, 20, 42. Median = (16 + 17) / 2 = 16.5. Lower half 12, 13, 14, 15, 16 -> Q1 = 14. Upper half 17, 18, 19, 20, 42 -> Q3 = 19. Step 2: IQR = Q3 - Q1 = 19 - 14 = 5. The middle half of the class is packed within 5 points. Step 3: The rule allows 1.5 x IQR = 1.5 x 5 = 7.5 points of slack beyond each quartile. Upper limit = 19 + 7.5 = 26.5. Lower limit = 14 - 7.5 = 6.5. Step 4: Test the suspects: 42 > 26.5, so 42 is an outlier. No value is below 6.5, so there is no low outlier. Say it plainly: the limits are built from the middle of the data, so one wild value cannot move them much - that is the whole point of the rule.",
  selfExplanation: {
    prompt: "Why is the outlier test built from Q1, Q3 and the IQR instead of from the minimum and maximum?",
    choices: [
      "The quartiles describe the middle of the data, so a single extreme value barely changes the limits it is tested against",
      "Because the minimum and maximum are always wrong",
    ],
    answer: "The quartiles describe the middle of the data, so a single extreme value barely changes the limits it is tested against",
  },
  paired: "Test the value 55 in the data 30, 33, 36, 39, 42, 45, 48, 51, 55 (already ordered). -> Median 42; lower half 30, 33, 36, 39 -> Q1 = (33 + 36) / 2 = 34.5; upper half 45, 48, 51, 55 -> Q3 = (48 + 51) / 2 = 49.5; IQR = 15; upper limit = 49.5 + 22.5 = 72. 55 < 72, so 55 is NOT an outlier - it is just the maximum.",
  faded:
    "\"A data set has Q1 = 20 and Q3 = 28. IQR = 8, so 1.5 x IQR = 12. The lower limit is 20 - 12 = ___ and the upper limit is ___.\" -> lower limit 8; upper limit 40",
};

export const G9U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A distribution has five-number summary: minimum 10, Q1 14, median 19, Q3 24, maximum 30. Find its IQR and its range.",
    answer: "IQR = 10; range = 20", accept: ["10; 20"],
    hints: [
      "The IQR uses the two quartiles; the range uses the two ends. Which pairs are those?",
      "Middle 50%: from 14 to 24. End to end: from 10 to 30.",
      "Subtract Q1 from Q3 for the IQR; subtract the minimum from the maximum for the range.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the IQR of 5, 8, 11, 9, 12, 10, 14, 13.",
    answer: "IQR = 4", accept: ["4"],
    hints: [
      "The IQR is one subtraction - but which two numbers do you need first, and how do you get them?",
      "Ordered: 5, 8, 9, 10, 11, 12, 13, 14. Each half has four values, so each quartile averages the middle two of its half.",
      "Average positions 2-3 of the lower half for Q1 and positions 2-3 of the upper half for Q3, then subtract.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A data set has Q1 = 20 and Q3 = 32. Its upper outlier limit is:",
    choices: ["38", "44", "50", "35"], answer: "50",
    hints: [
      "The limit needs the IQR first, then a multiple of it. Which multiple does the rule use?",
      "IQR = 32 - 20 = 12. Option B adds the IQR itself (32 + 12); option A adds half of it.",
      "Multiply the IQR by 1.5 and add the result to Q3.",
    ],
  },
  {
    n: 4, type: "short",
    question: "For the data 30, 34, 31, 36, 33, 35, 32, 90, determine whether 90 is an outlier. Show the limit you test it against.",
    answer: "Yes - 90 is an outlier; the upper limit is 41.5", accept: ["Yes; upper limit 41.5", "90 is an outlier (upper limit = 41.5)"],
    hints: [
      "Which limit does a large suspect value get tested against, and what do you need before you can build it?",
      "Q1 = 31.5 and Q3 = 35.5 come from the halves of the ordered list 30, 31, 32, 33 | 34, 35, 36, 90.",
      "Subtract the quartiles for the IQR, multiply by 1.5, add to Q3 - then compare 90 with the limit you built.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A bakery records muffins sold per day over 9 days: 24, 28, 26, 30, 27, 25, 29, 26, 58. (The 58 was a catering-order day.) Identify any outliers, showing your limits.",
    answer: "58 is an outlier; no low outlier", accept: ["58 is an outlier (upper limit 35.5); no low outlier (lower limit 19.5)"],
    hints: [
      "Nine values: after ordering, where is the median and what remains in each half?",
      "Ordered: 24, 25, 26, 26, 27, 28, 29, 30, 58. The median 27 is set aside; each half has four values.",
      "Build both quartiles, subtract for the IQR, stretch 1.5 x IQR beyond each quartile, and test 58 (and the smallest value) against the limits.",
    ],
  },
  {
    n: 6, type: "short",
    question: "For the data 2, 15, 18, 16, 20, 17, 19, 21, 18, identify any outliers.",
    answer: "2 is an outlier (low); no high outlier", accept: ["2 is an outlier; no high outlier", "Only 2 (lower limit 9.5)"],
    hints: [
      "The suspicious value here is at the LOW end - which limit matters, and does the upper limit still need checking?",
      "Ordered: 2, 15, 16, 17, 18, 18, 19, 20, 21, with the median 18 set aside.",
      "Build Q1 from the lower four values, stretch 1.5 x IQR below it, and compare the smallest value with that limit; repeat the test at the top end to be sure.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "A data set has Q1 = 50, Q3 = 66 and IQR = 16. Which value is an outlier?",
    choices: ["28", "30", "88", "92"], answer: "92",
    hints: [
      "One IQR is not the allowance - how much slack does the rule give beyond each quartile?",
      "1.5 x 16 = 24. Count 24 down from Q1 and 24 up from Q3 before judging any option.",
      "A value is an outlier only if it falls below the lower limit or above the upper limit; test all four options against both.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Devon computes the outlier limits for a data set with Q1 = 10 and Q3 = 22. He writes: \"IQR = 12, so the limits are 10 - 12 = -2 and 22 + 12 = 34.\" Find his error and give the correct limits.",
    answer: "Lower limit -8; upper limit 40", accept: ["Devon stretched the limits by 1 x IQR instead of 1.5 x IQR. 1.5 x 12 = 18, so the correct limits are 10 - 18 = -8 and 22 + 18 = 40.", "-8 and 40"],
    hints: [
      "Devon's IQR is right. Compare his limit arithmetic with the rule as stated in the vocabulary: what number should multiply the IQR?",
      "The rule is Q1 - 1.5 x IQR and Q3 + 1.5 x IQR. Devon used 12 where 18 belongs.",
      "Recompute 1.5 x 12, then subtract it from Q1 and add it to Q3.",
    ],
    wrongFeedback:
      "The rule is exactly 1.5 x IQR beyond each quartile - no more, no less. Restate the rule, then recompute the limits.",
  },
  {
    n: 9, type: "short",
    question: "Sprint times (seconds) for 10 runners: 11.2, 11.5, 11.8, 12.0, 11.6, 11.9, 12.1, 11.7, 11.4, 15.9. (a) Identify any outliers. (b) State the range of the times.",
    answer: "(a) 15.9 s is an outlier. (b) Range = 4.7 s", accept: ["15.9 is an outlier (upper limit 12.75); range 4.7", "(a) 15.9 (b) 4.7"],
    hints: [
      "Small IQR values make tight limits - with decimals, keep every tenth and hundredth in place as you build the quartiles.",
      "Ordered: 11.2, 11.4, 11.5, 11.6, 11.7 | 11.8, 11.9, 12.0, 12.1, 15.9. Five per half, so each quartile is a single middle value.",
      "Subtract the quartiles for the IQR, multiply by 1.5, add to Q3, and compare the slowest time with that limit; the range is the slowest time minus the fastest.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A science class measures the masses of 9 seedlings (in grams): 3.1, 3.4, 3.2, 3.5, 3.3, 3.6, 3.2, 3.4, 6.8. The 6.8 g seedling was later found to have been weighed together with its wet paper towel. (a) Show, using the 1.5 x IQR rule, that 6.8 is an outlier. (b) Should the 6.8 g value be included in the class data set? Justify your answer.",
    answer: "(a) 6.8 is an outlier (upper limit 4.075). (b) Exclude it - it is a measurement error", accept: ["(a) Q1 = 3.2, Q3 = 3.55, IQR = 0.35, upper limit = 4.075; 6.8 > 4.075, so it is an outlier. (b) Exclude it: the value is a measurement error, not a seedling mass - the extra mass was the towel.", "6.8 is an outlier; exclude it"],
    hints: [
      "Part (a) is the full L2 routine with decimals; part (b) is not a calculation - what question about the value decides it?",
      "For (a): nine values, median set aside, four per half; watch the upper half - its two middle values are 3.5 and 3.6. For (b): ask \"is this number a genuine measurement of what we were measuring?\"",
      "For (a): build Q1 and Q3, subtract for the IQR, stretch 1.5 x IQR above Q3, and compare 6.8 with the limit. For (b): state the cause of the extreme value and what including it would do to the summary.",
    ],
  },
];

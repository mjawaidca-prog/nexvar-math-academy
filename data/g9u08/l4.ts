// Lesson G9U08 L4 - transcribed from curriculum/content/G9U08-spread.md
import type { PracticeItem } from "../u04";

export const G9U08L4_GOAL =
  "I can compare the spread of two distributions - two samples of the same population, or the same data with and without an outlier - using range and IQR, and I can explain which measure of spread an outlier damages and which one resists it.";

export const G9U08L4_VOCAB = [
  { term: "Sample", def: "a part of a population that is actually measured; two samples of the same population can be compared fairly." },
  { term: "Consistent", def: "describing data with small spread: values close together are consistent; values stretched far apart are not. (Smaller IQR/range = more consistent.)" },
];

export const G9U08L4_TEACHING = {
  workedExample:
    "Two classes write the same quiz (out of 20). Their box plots, on the same axis, are described: Class A: minimum 8, Q1 11, median 13, Q3 15, maximum 18. Class B: minimum 2, Q1 8, median 13, Q3 18, maximum 20. Step 1: Compare centres first: the medians are identical (13). As typical scores, the classes match. Step 2: Compare the middles: IQR of A = 15 - 11 = 4; IQR of B = 18 - 8 = 10. B's middle half is spread over 10 points; A's over only 4. Step 3: Compare end to end: range of A = 10; range of B = 18. B stretches further at both ends too. Conclusion: same typical score, but Class A's results are far more consistent. In Class B, a score of 13 is the median, yet half the class is scattered from 8 to 18 - the median \"typifies\" B's scores much less well. Spread is what tells you how much trust a centre deserves. Say it plainly: compare in a fixed order - centre, then IQR, then range - and never judge spread by the median.",
  selfExplanation: {
    prompt: "Two samples have the same median. What extra information do you need before saying one is more consistent?",
    choices: [
      "Their spreads - the IQR (and range): consistency is about how close the values are to each other, not about where the centre sits",
      "Their means",
    ],
    answer: "Their spreads - the IQR (and range): consistency is about how close the values are to each other, not about where the centre sits",
  },
  paired: "Two groups time a commute (minutes). Group 1 summary: 18, 24, 29, 33, 40. Group 2 summary: 15, 26, 30, 34, 44. Compare the spreads. -> Medians 29 and 30 (nearly equal). IQRs: Group 1 = 33 - 24 = 9; Group 2 = 34 - 26 = 8 - Group 2's middle half is slightly tighter. Ranges: Group 1 = 22; Group 2 = 29 - Group 2 stretches further overall. Verdict: middles about equal (Group 2 marginally tighter); overall, Group 1 is less spread because its extremes stay closer in.",
  faded:
    "\"Samples X and Y have IQRs 7 and 7 and ranges 15 and 26. Their medians are equal. X and Y have equally spread middle halves, but overall ___ is more spread out, because ___.\" -> Y; its range is larger - its extreme values stretch further from the centre",
};

export const G9U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two samples of plant heights (cm) have five-number summaries. Sample 1: 22, 27, 30, 34, 39. Sample 2: 18, 26, 31, 35, 44. Compare their ranges and IQRs, and state which sample is more spread out.",
    answer: "Sample 1: range 17, IQR 7. Sample 2: range 26, IQR 9. Sample 2 is more spread out", accept: ["Sample 2 is more spread out by both measures (ranges: 39 - 22 = 17 and 44 - 18 = 26; IQRs: 34 - 27 = 7 and 35 - 26 = 9)"],
    hints: [
      "Two measures per sample - which landmarks feed each one?",
      "Range uses the two ends of each summary; IQR uses the two quartiles inside it.",
      "Subtract ends for both ranges, subtract quartiles for both IQRs, then compare the two pairs of results.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "Two box plots have the same median. Sample X has IQR 4; Sample Y has IQR 11. Which statement is true?",
    choices: ["Y's middle 50% is more spread out than X's", "All of X's values are larger than Y's", "Y has more data values than X", "The two medians must actually be different"], answer: "Y's middle 50% is more spread out than X's",
    hints: [
      "What does the IQR measure - and what does it NOT measure?",
      "IQR is a width: Q3 - Q1. It says nothing about how many values there are or where the data sit.",
      "Match the definition: the sample with the larger IQR has its middle half stretched wider.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Two groups practise free throws (out of 30). Their box plots are described: Morning group - whiskers end at 12 and 27; box from 17 to 23; line at 20. Evening group - whiskers end at 15 and 25; box from 18 to 22; line at 20. Which group's middle 50% is more consistent, and by how much do the two IQRs differ?",
    answer: "Evening group is more consistent: IQR 4 vs 6; the IQRs differ by 2", accept: ["The evening group's middle 50% is more consistent: its IQR is 4 (22 - 18) against the morning group's 6 (23 - 17) - a difference of 2. Both medians are 20, so the centres tie."],
    hints: [
      "\"Middle 50%\" and \"consistent\" both point at one number per group. Which feature of the description gives it?",
      "The IQR is the width of each box: read the box edges for both groups.",
      "Subtract the edges of each box, compare the two widths, and subtract them for the difference.",
    ],
  },
  {
    n: 4, type: "short",
    question: "For the data set 9, 11, 12, 13, 12, 14, 60, find (a) the range and (b) the IQR.",
    answer: "(a) Range 51. (b) IQR 3", accept: ["Ordered: 9, 11, 12, 12, 13, 14, 60. Median 12. Lower half 9, 11, 12 -> Q1 = 11. Upper half 13, 14, 60 -> Q3 = 14. IQR = 14 - 11 = 3. Range = 60 - 9 = 51."],
    hints: [
      "Same ordered list feeds both answers - but the two measures look at very different parts of it.",
      "Ordered: 9, 11, 12, 12, 13, 14, 60, with the median set aside; the halves have three values each.",
      "For the range, subtract the ends. For the IQR, take the middle value of each half and subtract those.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Two delivery companies are sampled over the same city. Company A's delivery times (minutes) have five-number summary 25, 32, 38, 44, 55. Company B's are 20, 35, 39, 43, 70. A customer says: \"B is better - its fastest delivery (20 minutes) beats A's fastest (25).\" Evaluate the claim using the medians and spreads.",
    answer: "The claim is weak: medians are essentially tied (A 38, B 39); B's middle is tighter (IQR 8 vs 12) but B's range is far worse (50 vs 30)", accept: ["Medians: A 38, B 39 - a typical delivery is essentially tied (A marginally faster). IQRs: A = 44 - 32 = 12; B = 43 - 35 = 8 - B's middle half is actually tighter. Ranges: A = 30; B = 50 - B's worst case (70 minutes) is far worse than A's (55). The customer's argument rests on a single fastest delivery, which says nothing about a typical one; on typical performance the companies are even, B is steadier in the middle, and A is safer at the extremes."],
    hints: [
      "A single minimum is one delivery out of many. Which landmarks describe a TYPICAL delivery, and which describe the extremes?",
      "Typical = median. Extremes = range. Middle consistency = IQR. Compute all three comparisons before judging.",
      "Compare the medians, subtract the quartiles of each summary for the IQRs, subtract the ends for the ranges, and weigh the customer's one-number argument against all three.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Data set D: 3, 5, 6, 7, 8, 9, 10, 38 (already ordered). (a) Find the IQR and the range. (b) Show that 38 is an outlier, then state the IQR and range with 38 removed. (c) Which measure changed, and which did not?",
    answer: "(a) IQR 4; range 35. (b) 38 is an outlier (upper limit 15.5); without it: IQR 4; range 7. (c) The range changed (35 to 7); the IQR did not change", accept: ["With 38: median = (7 + 8) / 2 = 7.5; lower half 3, 5, 6, 7 -> Q1 = (5 + 6) / 2 = 5.5; upper half 8, 9, 10, 38 -> Q3 = (9 + 10) / 2 = 9.5; IQR = 4. Upper limit = 9.5 + 1.5 x 4 = 15.5, and 38 > 15.5. Without: 3, 5, 6, 7, 8, 9, 10; median 7; Q1 = 5; Q3 = 9; IQR = 4; range = 7."],
    hints: [
      "This item runs the L2 routine twice - once on eight values, once on seven. What changes about the halves when the count drops from even to odd?",
      "With 38: four values per half, quartiles are averages. Without: median set aside, three per half, quartiles are single values.",
      "Run both computations in parallel columns, test 38 against the first column's upper limit, then line up the two IQRs and the two ranges and compare.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which measure of spread is changed the LEAST by a single extreme value?",
    choices: ["Range", "Interquartile range", "Maximum", "Minimum"], answer: "Interquartile range",
    hints: [
      "Ask of each option: is it computed FROM the extreme values, or from the middle of the data?",
      "Range = max - min uses both extremes; maximum and minimum ARE extremes. One option uses neither.",
      "Pick the measure whose ingredients (Q1, Q3) sit in the middle half of the ordered list.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Two box plots show samples P and Q of the same population. P: minimum 10, Q1 14, median 17, Q3 20, maximum 24. Q: minimum 4, Q1 15, median 17, Q3 19, maximum 31. Amara says: \"The two samples have the same spread, because their medians are equal.\" Find her error and give a correct comparison of the spreads.",
    answer: "The median measures centre, not spread. IQRs: P 6, Q 4 (Q's middle is tighter); ranges: P 14, Q 27 (Q is wider overall)", accept: ["Amara compared a measure of CENTRE, not of spread - equal medians say nothing about spread. Correct comparison: IQR of P = 20 - 14 = 6; IQR of Q = 19 - 15 = 4, so Q's middle 50% is slightly TIGHTER. Ranges: P = 14; Q = 27, so Q's OVERALL spread is much WIDER - its extreme values stretch further. The samples differ in spread in two different ways; neither matches Amara's claim."],
    hints: [
      "The median answers \"where is the centre?\" Which numbers answer \"how spread out?\" - compute them for both samples.",
      "Spread has two measures in this unit: the width of the box and the end-to-end distance. Q wins one comparison and loses the other.",
      "Subtract the quartiles of each summary for the IQRs and the ends for the ranges, then write the two-part verdict.",
    ],
    wrongFeedback:
      "The median tells you where the centre is, not how spread out anything is. Two distributions can share a centre and have completely different spreads - compare IQR and range.",
  },
  {
    n: 9, type: "short",
    question: "Two factories sample the battery life (hours) of their batteries. Factory 1's box plot: whiskers end at 28 and 40; box from 32 to 37; line at 35. Factory 2's box plot: whiskers end at 30 and 38; box from 33 to 36; line at 34. Which factory's batteries are more consistent? Support your answer with both spread measures.",
    answer: "Factory 2: IQR 3 vs 5; range 8 vs 12", accept: ["Factory 2. Its IQR is 3 (36 - 33) against Factory 1's 5 (37 - 32), and its range is 8 (38 - 30) against Factory 1's 12 (40 - 28). Factory 2 wins on both measures - its batteries' lives cluster tighter in the middle AND stretch less at the extremes. (The medians, 34 and 35, are close, so the consistency difference is not a centre difference.)"],
    hints: [
      "Consistency is judged by spread alone. Extract both spread measures for both factories from the descriptions.",
      "Box widths give the IQRs; whisker ends give the ranges. Line positions (the medians) are a distractor here.",
      "Compute the two IQRs and the two ranges, and name the factory that is smaller on both.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Waiting times (minutes) at two clinics, 10 patients each. Clinic A: 6, 9, 10, 11, 12, 13, 14, 15, 16, 18. Clinic B: 4, 8, 10, 12, 13, 14, 15, 16, 17, 40. (Both lists are ordered.) (a) Build the five-number summary of each clinic. (b) Compare the spreads. (c) Is Clinic B's 40 an outlier? What does it do to B's range, and what would B's range be without it?",
    answer: "(a) A: 6, 10, 12.5, 15, 18. B: 4, 10, 13.5, 16, 40. (b) IQRs: A 5, B 6; ranges: A 12, B 36. (c) Yes - upper limit 25; without 40, B's range is 13", accept: ["(a) A: 6, 10, 12.5, 15, 18 (median = (12 + 13) / 2 = 12.5; Q1 = 10; Q3 = 15). B: 4, 10, 13.5, 16, 40 (median = (13 + 14) / 2 = 13.5; Q1 = 10; Q3 = 16). (b) IQRs: A = 5, B = 6 - the middle halves are similarly spread, B's slightly wider. Ranges: A = 12, B = 36 - B looks three times as spread out end to end, but that is entirely the work of one value. (c) Yes: B's upper limit is 16 + 1.5 x 6 = 25, and 40 > 25. Without the 40, B's range would be 17 - 4 = 13 - nearly identical to A's 12."],
    hints: [
      "Ten values per clinic: five per half, so quartiles are single middle values; only the medians are averages.",
      "Work the two clinics in parallel columns - summary first, then IQR and range for each, then B's outlier test.",
      "For (c): stretch 1.5 x IQR above B's Q3, compare 40 with the limit, then recompute B's end-to-end distance with 40 removed and set it beside A's range.",
    ],
  },
];

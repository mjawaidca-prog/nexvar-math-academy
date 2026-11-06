// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G8U11-distribution-shape.md (outcomes AB-G8-8ST1.1/8ST1.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U11_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A histogram uses equal intervals with these frequencies: 0-4: 6; 5-9: 4; 10-14: 2; 15-19: 1; 20-24: 1. Describe the shape of the distribution.",
    answer: "Skewed right", accept: ["Skewed right - the frequencies shrink toward the higher intervals (6, 4, 2, 1, 1), with the tail at 15-24", "skewed right"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "In a perfectly SYMMETRIC distribution, the mean and the median are:",
    choices: ["the mean is always larger", "the median is always larger", "equal", "impossible to compare"], answer: "equal",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "One student's histogram, drawn with intervals of width 20, shows a uniform shape. Their partner's histogram of the SAME data, drawn with intervals of width 5, shows two peaks. Explain how both can be honest pictures of one data set.",
    answer: "The width-20 intervals merge the two clusters (and the valley between them) into single flat-looking bars; the width-5 intervals keep the clusters separate, so both peaks show", accept: ["The width-20 intervals merge the two clusters (and the valley between them) into single flat-looking bars; the width-5 intervals keep the clusters separate, so both peaks show. Grouping changed, data didn't.", "Wide intervals merge the two clusters"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Quiz scores out of 100 for 6 students: 82, 85, 85, 88, 90, 40. Give the typical value that best represents the class, name the statistic you used, and say why in one sentence.",
    answer: "Median = 85", accept: ["Median = 85. The mean (470 / 6 ≈ 78.3) is pulled DOWN by the single score of 40; with the tail on the low side, the median typifies the class."],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A category is 15% of a circle graph. What is its central angle?",
    answer: "54°", accept: ["54"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "In a survey of 60 students, 21 chose band as their favourite activity. What percent of the students chose band?",
    answer: "35%", accept: ["35"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Class A's circle graph represents 20 students, and Class B's represents 60 students. Both graphs show a \"Bus\" sector of 30%. How many bus riders does the sector stand for in each class?",
    answer: "Class A: 6 bus riders; Class B: 18 bus riders", accept: ["Class A: 6 bus riders (30% of 20). Class B: 18 bus riders (30% of 60). Same percent, different wholes, different counts."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A histogram's bars are tall at the LOW end and shrink toward the HIGH end, with one thin bar far out at the high end. Jonah says: \"It's skewed left, because the tall bars are on the left.\" Find Jonah's mistake and name the shape correctly.",
    answer: "Skewed right", accept: ["Jonah named the skew for the PILE (where the tall bars are). Skew is named for the TAIL: the tail trails to the high values, so the distribution is skewed RIGHT.", "Skewed RIGHT"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A school has 240 students. A circle graph of how they get to school shows: Walk 50%, Bus 25%, Car 15%, Bike 10%. Find each category's central angle and the number of students in each category.",
    answer: "Angles: Walk 180°, Bus 90°, Car 54°, Bike 36°. Counts: Walk 120, Bus 60, Car 36, Bike 24", accept: ["Angles: Walk 180°, Bus 90°, Car 54°, Bike 36° (sum 360°). Counts: Walk 120, Bus 60, Car 36, Bike 24 (sum 240).", "180°, 90°, 54°, 36°; 120, 60, 36, 24"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A sector of a circle graph has a central angle of 162°. The graph represents 400 students. What percent of the students does the sector stand for, and how many students is that?",
    answer: "45%; 180 students", accept: ["45% and 180 students", "45%; 180"],
    hints: ["", "", ""],
  },
];

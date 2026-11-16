// Lesson ONG6U03 L2 - ON G6 D1.3 choosing and justifying graphs including histograms and broken-line graphs; D1.5 range and measures of central tendency used to compare data sets
import type { PracticeItem } from "../u04";
import type { ONG6U03LessonData } from "./index";

export const ONG6U03L2_GOAL = "I can choose between a histogram and a broken-line graph for a data set, and use range, mean, median and mode to compare two data sets.";

export const ONG6U03L2_VOCAB = [
  { term: "Histogram", def: "a bar graph for continuous data grouped in intervals. The bars touch, and each bar shows how many values fall in its interval." },
  { term: "Broken-line graph", def: "a graph that joins points with line segments to show how a value changes over time." },
  { term: "Range", def: "the spread of a data set: the largest value minus the smallest value." },
  { term: "Spread", def: "how far apart the values in a data set are. A bigger range means a bigger spread." },
];

export const ONG6U03L2_TEACHING: ONG6U03LessonData["teaching"] = {
  workedExample: "Two classes scored on a quiz out of 10. Class A: 6, 7, 7, 8, 7. Class B: 3, 6, 8, 9, 9. Compare them. MEAN: Class A sum = 35, mean = 35 / 5 = 7. Class B sum = 35, mean = 7. The means are EQUAL. MEDIAN: A sorted is 6, 7, 7, 7, 8, median 7. B sorted is 3, 6, 8, 9, 9, median 8. MODE: A is 7; B is 9. RANGE: A: 8 - 6 = 2. B: 9 - 3 = 6. Conclusion: the classes average the same, but Class B is far more spread out - it has both the lowest score (3) and the highest (9). One measure alone can mislead; centre plus range gives the full picture. For displaying data: heights grouped in intervals belong on a HISTOGRAM (continuous data, touching bars), while a plant's height measured each day belongs on a BROKEN-LINE graph (change over time).",
  selfExplanation: {
    prompt: "Why does comparing only the two means mislead here?",
    choices: ["Because means are never useful", "Because Class B has more students in it than Class A does, so its mean counts for more", "Because the means are equal while the spreads are very different"],
    answer: "Because the means are equal while the spreads are very different",
  },
  paired: "Find Class B's range from its scores 3, 6, 8, 9, 9. -> Range = largest - smallest = 9 - 3 = 6.",
  faded: "A histogram is the best graph for continuous data grouped in ___. -> intervals",
};

export const ONG6U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A histogram is best used to...",
    choices: ["Show continuous data grouped in intervals", "Show how a value changes over time", "Compare two categories only"],
    answer: "Show continuous data grouped in intervals",
    hints: ["Histograms have touching bars, one per interval.", "Think of the height intervals 130-139, 140-149.", "Histograms display data grouped in intervals."],
    wrongFeedback: "A histogram displays continuous data grouped in intervals, with touching bars - one bar per interval.",
  },
  {
    n: 2, type: "mc",
    question: "A broken-line graph is best used to...",
    choices: ["Show how something changes over time", "Show data in intervals", "Show parts of a whole"],
    answer: "Show how something changes over time",
    hints: ["The joined points trace a change, like temperature day by day.", "Time usually runs along the bottom axis.", "Broken-line graphs show change over time."],
    wrongFeedback: "A broken-line graph joins points in order to show how a value changes over time - for example, temperature across a week.",
  },
  {
    n: 3, type: "short",
    question: "Class A scores: 6, 7, 7, 8, 7. Find the range.",
    answer: "2",
    accept: ["2 points", "two"],
    hints: ["Range = largest - smallest.", "Largest is 8, smallest is 6.", "8 - 6 = 2."],
    wrongFeedback: "Range = 8 - 6 = 2.",
  },
  {
    n: 4, type: "short",
    question: "Class B scores: 3, 6, 8, 9, 9. Find the mean.",
    answer: "7",
    accept: ["7 points", "seven"],
    hints: ["Add the five scores first.", "3 + 6 + 8 + 9 + 9 = 35.", "35 / 5 = 7."],
    wrongFeedback: "Sum = 35, so the mean is 35 / 5 = 7.",
  },
  {
    n: 5, type: "mc",
    question: "Class A has range 2 and Class B has range 6. Which class's scores are more spread out?",
    choices: ["Class A", "Class B", "They are equally spread out"],
    answer: "Class B",
    hints: ["A bigger range means a bigger spread.", "Compare 2 and 6.", "Class B, with range 6, is more spread out."],
    wrongFeedback: "Spread is measured by the range: Class B's range of 6 beats Class A's 2, so Class B's scores are more spread out.",
  },
  {
    n: 6, type: "short",
    question: "Find the median of Class B's scores: 3, 6, 8, 9, 9.",
    answer: "8",
    accept: ["8 points", "eight"],
    hints: ["The data is already in order.", "The median is the middle of the five values.", "The third value is 8."],
    wrongFeedback: "In order, the middle (third) value is 8, so the median is 8.",
  },
  {
    n: 7, type: "mc",
    question: "You record the temperature every day for a month. Which graph is best?",
    choices: ["Broken-line graph", "Histogram", "Venn diagram"],
    answer: "Broken-line graph",
    hints: ["The data shows a change over time.", "Joined points trace the temperature's ups and downs.", "Change over time = broken-line graph."],
    wrongFeedback: "Temperature over a month is change over time, so a broken-line graph - which traces how the value rises and falls - is best.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data set X: 5, 9, 9, 10, 12. (a) Find the mean. (b) Find the range.",
    answer: "(a) 9 (b) 7",
    accept: ["9; 7", "(a) 9 (b) 7"],
    hints: ["For (a): sum = 5 + 9 + 9 + 10 + 12 = 45; divide by 5. For (b): largest minus smallest.", "45 / 5 = 9. Range = 12 - 5.", "(a) 9. (b) 7."],
    wrongFeedback: "Part (a): sum = 45, mean = 45 / 5 = 9. Part (b): range = 12 - 5 = 7.",
  },
  {
    n: 9, type: "mc",
    question: "Classes A and B have the same mean (7), but B's range is much bigger. What is the best conclusion?",
    choices: ["The two classes are identical", "Class B's scores vary more - some are much lower and some higher than Class A's", "Class A is better at everything"],
    answer: "Class B's scores vary more - some are much lower and some higher than Class A's",
    hints: ["Same centre, different spread - what does the range tell you?", "B ranges from 3 to 9 while A stays from 6 to 8.", "Equal means do not mean equal data: B varies more."],
    wrongFeedback: "Equal means only say the averages match. Class B's bigger range means its scores vary more - from 3 up to 9 - while Class A stays tightly between 6 and 8.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "(a) Heights grouped in the intervals 130-139, 140-149 and 150-159 are best shown on a histogram or a broken-line graph? (b) Find the range of data set Y: 4, 4, 6, 10, 11.",
    answer: "(a) Histogram (b) 7",
    accept: ["Histogram; 7", "histogram, 7"],
    hints: ["For (a): interval data with touching bars is a histogram. For (b): largest minus smallest.", "Y's largest is 11 and smallest is 4.", "(a) Histogram. (b) 11 - 4 = 7."],
    wrongFeedback: "Part (a): data grouped in intervals is shown on a histogram. Part (b): range = 11 - 4 = 7.",
  },
];

// Lesson ONG8U02 L3 - ON G8 D1.3 (select/display graphs incl. scatter
// plots, with titles, labels, scales; justify choice) and D1.5 (describe
// relationships: strong, weak, none, positive, negative, with outliers)
import type { PracticeItem } from "../u04";
import type { ONG8U02LessonData } from "./index";

export const ONG8U02L3_GOAL =
  "I can choose a scatter plot for paired data, display it with a title, labels and a sensible scale, and describe the relationship as strong, weak or none, and positive or negative.";

export const ONG8U02L3_VOCAB = [
  { term: "Scatter plot", def: "a graph that plots each pair of two-variable data as a single point, so a pattern between the variables can be seen." },
  { term: "Positive relationship", def: "as one variable increases, the other tends to increase too; the points trend up to the right." },
  { term: "Negative relationship", def: "as one variable increases, the other tends to decrease; the points trend down to the right." },
  { term: "Outlier", def: "a point that sits far away from the pattern of the other points." },
];

export const ONG8U02L3_TEACHING: ONG8U02LessonData["teaching"] = {
  workedExample:
    "Data - hours studied and quiz score for 6 students: (1, 52), (2, 60), (3, 68), (4, 75), (5, 83), (6, 90). First, choose the graph: the data are PAIRED measurements, and the question is whether the two variables move together, so a scatter plot is the right choice - a bar graph compares categories and cannot show a trend between two measurements. Plot each pair as one point, with the title 'Quiz Score vs Hours Studied', the x-axis labelled 'Hours studied' and the y-axis labelled 'Quiz score', using an even scale. Reading the plot: the points rise steadily to the right and hug a straight path closely, so the relationship is a STRONG POSITIVE relationship - more study goes with higher scores, and the link is tight. Naming both the direction (positive) and the strength (strong) is what makes the description complete.",
  selfExplanation: {
    prompt: "Why is a scatter plot the right graph for the study-hours data, instead of a bar graph?",
    choices: [
      "Because the data are paired measurements and the question is about a trend between them",
      "Because bar graphs cannot show numbers above 50, so any score higher than that would have to be left out",
      "Because scatter plots use nicer colours than bar graphs, which makes the pattern easier for everyone to see",
    ],
    answer: "Because the data are paired measurements and the question is about a trend between them",
  },
  paired:
    "Data - outside temperature and hot chocolate sales at a rink canteen: (-10, 180), (0, 140), (10, 100), (20, 60), temperature in degrees first, cups sold second. Describe the relationship. -> Strong negative: as temperature rises by equal steps, sales fall by a steady 40 cups each time, so the points drop in a tight straight line.",
  faded:
    "Data - shoe size and quiz score: (7, 80), (8, 55), (9, 82), (10, 58), (11, 79). The scores bounce up and down with no trend as shoe size grows, so the relationship is ___ correlation. -> no (none)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [40, 100],
      xStep: 1,
      yStep: 10,
      axisLabels: { x: "Hours studied", y: "Quiz score" },
      points: [
        { at: [1, 52], label: "(1, 52)" },
        { at: [2, 60], label: "(2, 60)" },
        { at: [3, 68], label: "(3, 68)" },
        { at: [4, 75], label: "(4, 75)" },
        { at: [5, 83], label: "(5, 83)" },
        { at: [6, 90], label: "(6, 90)" },
      ],
      caption: "Scatter plot of quiz score against hours studied. The points climb steadily and stay close to one rising path: a strong positive relationship.",
    },
  },
};

export const ONG8U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which graph is best for showing whether taller students tend to have larger shoe sizes, using paired height and shoe size data?",
    choices: ["A bar graph", "A scatter plot", "A pictograph"],
    answer: "A scatter plot",
    hints: [
      "The question is about a trend between two measurements.",
      "Paired measurements plotted as points show a trend.",
      "Paired data + a trend question = scatter plot.",
    ],
    wrongFeedback:
      "Paired measurements and a 'tend to' question call for a scatter plot: each student becomes one point, and the cloud of points reveals the trend. Bar graphs and pictographs compare categories or counts, not paired measurements.",
  },
  {
    n: 2, type: "mc",
    question: "Data - temperature and heating cost for 4 homes in Kingston: (-10, 180), (0, 140), (10, 100), (20, 60), temperature in degrees first, cost in dollars second. Which description fits?",
    choices: ["Strong positive", "Strong negative", "No relationship"],
    answer: "Strong negative",
    hints: [
      "As temperature goes up, what happens to cost?",
      "Cost falls steadily: 180, 140, 100, 60 - down 40 each step.",
      "A tight, steady fall is a strong negative relationship.",
    ],
    wrongFeedback:
      "Each 10-degree rise in temperature comes with a steady 40-dollar fall in cost, so the points form a tight downward line: a strong negative relationship.",
  },
  {
    n: 3, type: "mc",
    question: "Data - shoe size and quiz score: (7, 80), (8, 55), (9, 82), (10, 58), (11, 79). Which description fits?",
    choices: ["Strong positive", "Weak negative", "No relationship"],
    answer: "No relationship",
    hints: [
      "Watch the scores as shoe size grows: 80, 55, 82, 58, 79.",
      "The scores jump up and down with no steady trend.",
      "No trend in either direction = no relationship.",
    ],
    wrongFeedback:
      "As shoe size increases the scores bounce - 80, 55, 82, 58, 79 - with no upward or downward trend. That is no relationship (no correlation) between shoe size and quiz score.",
  },
  {
    n: 4, type: "mc",
    question: "Data - daily screen time in hours and sleep quiz score out of 100 (a made-up wellness quiz): (1, 62), (2, 58), (3, 70), (4, 66), (5, 74). The scores generally rise but with ups and downs. Which description fits best?",
    choices: ["Strong positive", "Weak positive", "Strong negative"],
    answer: "Weak positive",
    hints: [
      "Overall direction first: do scores tend to rise or fall?",
      "They rise overall - 62 up to 74 - but not steadily.",
      "Rising but scattered = weak positive.",
    ],
    wrongFeedback:
      "The scores trend upward overall (from 62 to 74) but bounce on the way (58 and 66 dip), so the points only loosely follow a rising path: a weak positive relationship.",
  },
  {
    n: 5, type: "short",
    question: "Data - practice hours and free throws made out of 20: (2, 10), (4, 11), (6, 12), (8, 13), (10, 19). One point sits far above the pattern of the others. Give that outlier as a pair in the form (hours, throws).",
    answer: "(10, 19)", accept: ["10, 19", "(10,19)", "10 hours, 19 throws"],
    hints: [
      "The first four points rise by 1 throw per 2 hours, very steadily.",
      "Following that pattern, 10 hours should give about 14 throws.",
      "The point (10, 19) jumps far above the pattern - it is the outlier.",
    ],
    wrongFeedback:
      "The first four points rise by exactly 1 throw for each extra 2 hours, so at 10 hours you would expect about 14 throws. The point (10, 19) sits far above that pattern and is the outlier.",
  },
  {
    n: 6, type: "mc",
    question: "A scatter plot is missing its axis labels. Why is that a serious problem?",
    choices: [
      "It is not a problem - the points speak for themselves",
      "Without labels, readers cannot tell which variable is which or what the numbers mean",
      "The plot will use too much ink",
    ],
    answer: "Without labels, readers cannot tell which variable is which or what the numbers mean",
    hints: [
      "A point like (4, 75) is meaningless until you know what 4 and 75 measure.",
      "Labels carry the variables and their units.",
      "Unlabelled axes make the data unreadable.",
    ],
    wrongFeedback:
      "Points on a scatter plot are just pairs of numbers until the axes are labelled with the variables (and units). A proper display needs a title, labelled axes and an even, appropriate scale.",
  },
  {
    n: 7, type: "short",
    question: "On a scatter plot of hours studied (x) against quiz score (y), a student plots the pair (3, 68). How many hours did this student study?",
    answer: "3", accept: ["3 hours", "three hours"],
    hints: [
      "In a pair (x, y), the first number is the x-variable.",
      "Here x is hours studied.",
      "The first value, 3, is the hours studied.",
    ],
    wrongFeedback:
      "In the pair (3, 68), the first value is the x-variable - hours studied - so the student studied 3 hours. The 68 is the quiz score.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - correlation verdict",
    question: "Data - age of a used bike in years and its selling price in dollars: (1, 320), (3, 260), (5, 205), (7, 150), (9, 95). Which description is correct?",
    choices: ["Weak positive", "Strong negative", "No relationship"],
    answer: "Strong negative",
    hints: [
      "As age rises, price falls at every step: 320, 260, 205, 150, 95.",
      "The falls are steady, about 55 to 60 dollars each step.",
      "A steady, tight fall = strong negative.",
    ],
    wrongFeedback:
      "Price falls at every step as age increases, and the drops are nearly equal (60, 55, 55, 55), so the points hug a downward line: a strong negative relationship.",
  },
  {
    n: 9, type: "mc",
    question: "Which scatter plot description matches 'as one variable increases, the other tends to decrease, and the points are widely scattered around the downward trend'?",
    choices: ["Strong positive", "Weak negative", "No relationship"],
    answer: "Weak negative",
    hints: [
      "'Tends to decrease' gives the direction. 'Widely scattered' gives the strength.",
      "Direction: negative. Strength: weak.",
      "Downward but loose = weak negative.",
    ],
    wrongFeedback:
      "Decreasing gives a negative direction, and points widely scattered around the trend make it weak rather than strong. Together: a weak negative relationship.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A class plots plant height against days of growth and gets points that rise steeply and stay very close to a straight rising line, with no outliers. (a) Give the direction: positive or negative. (b) Give the strength: strong, weak or none.",
    answer: "(a) Positive (b) Strong",
    accept: ["positive; strong", "Positive and strong", "(a) positive (b) strong"],
    hints: [
      "Rising to the right means the second variable grows with the first.",
      "Points very close to a straight line means the link is tight.",
      "(a) Positive. (b) Strong.",
    ],
    wrongFeedback:
      "Points rising steeply show a positive direction, and points staying very close to a straight line show a tight link - a strong relationship. (a) Positive (b) Strong.",
  },
];

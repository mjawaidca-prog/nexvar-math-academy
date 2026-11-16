// Lesson ONG8U02 L4 - ON G8 D1.4 "create an infographic about a data set,
// representing the data in appropriate ways, including in tables and
// scatter plots" and D1.5 (correlation language, with outliers)
import type { PracticeItem } from "../u04";
import type { ONG8U02LessonData } from "./index";

export const ONG8U02L4_GOAL =
  "I can plan an infographic that tells a story about two-variable data, using a table and a scatter plot, honest scales, a clear title and a stated source.";

export const ONG8U02L4_VOCAB = [
  { term: "Infographic", def: "a visual display that combines graphs, short text and key numbers to tell the story of a data set at a glance." },
  { term: "Source", def: "a note saying where the data came from, so readers can judge whether to trust it." },
  { term: "Headline claim", def: "the one main message of the infographic, which the graphs in it must actually support." },
];

export const ONG8U02L4_TEACHING: ONG8U02LessonData["teaching"] = {
  workedExample:
    "Story: 'Ottawa park visits climb as the days get longer.' Data - hours of daylight and park visits per day (in hundreds): (8, 120), (10, 180), (12, 260), (14, 340), (16, 410). A good infographic carries: (1) a headline that the data support - 'Longer days, busier parks'; (2) the table of values, so readers can check the numbers; (3) a scatter plot titled 'Park Visits vs Hours of Daylight' with labelled axes and an even scale starting at 0; (4) one sentence of correlation language - 'a strong positive relationship: visits rise steadily as daylight increases'; (5) the source - 'City park counters, 2026'. Every part earns its place: the headline tells the story, the table and plot prove it, and the source lets readers trust it. An infographic that hides the source or stretches a scale to exaggerate is misleading, even if every number in it is real.",
  selfExplanation: {
    prompt: "Why does a good infographic include BOTH the scatter plot and the table of values?",
    choices: [
      "To fill up the empty space on the page so the infographic looks balanced and professionally designed",
      "Because two displays always use exactly the same numbers twice, which is the rule for every infographic",
      "The plot shows the pattern at a glance while the table lets readers check the exact numbers",
    ],
    answer: "The plot shows the pattern at a glance while the table lets readers check the exact numbers",
  },
  paired:
    "An infographic about library visits claims 'Rainy days bring more readers' but shows no source and no table. Name the two missing parts. -> The source (where the data came from) and the table of values (the numbers readers can check).",
  faded:
    "A scatter plot in an infographic has a y-axis that starts at 100 instead of 0, making a small increase look huge. This is misleading because the ___ is not honest. -> scale",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 18],
      yRange: [0, 450],
      xStep: 2,
      yStep: 50,
      axisLabels: { x: "Hours of daylight", y: "Park visits (hundreds)" },
      points: [
        { at: [8, 120], label: "(8, 120)" },
        { at: [10, 180], label: "(10, 180)" },
        { at: [12, 260], label: "(12, 260)" },
        { at: [14, 340], label: "(14, 340)" },
        { at: [16, 410], label: "(16, 410)" },
      ],
      caption: "The infographic's scatter plot: park visits against hours of daylight, axes labelled and the scale starting at 0. The points rise steadily - a strong positive relationship.",
    },
  },
};

export const ONG8U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which headline is honestly supported by this data - hours of daylight and park visits (hundreds): (8, 120), (10, 180), (12, 260), (14, 340), (16, 410)?",
    choices: [
      "Longer days, busier parks: visits climb steadily",
      "Daylight has no effect on park visits",
      "Parks are busiest on the shortest days",
    ],
    answer: "Longer days, busier parks: visits climb steadily",
    hints: [
      "Read the trend: visits go 120, 180, 260, 340, 410 as daylight grows.",
      "The trend is upward at every step.",
      "Only the first headline matches an upward trend.",
    ],
    wrongFeedback:
      "Visits rise at every step as daylight increases - 120 up to 410 - so only 'Longer days, busier parks' is supported. The other headlines claim the opposite of the data, or no trend where a clear one exists.",
  },
  {
    n: 2, type: "short",
    question: "Use the park data: (8, 120), (10, 180), (12, 260), (14, 340), (16, 410), visits in hundreds. On the day with 12 hours of daylight, how many park visits were recorded? Give the number in hundreds as shown in the data.",
    answer: "260", accept: ["260 hundred", "260 (in hundreds)"],
    hints: [
      "Find the pair whose first value is 12.",
      "The pair (12, 260) holds the answer.",
      "At 12 hours of daylight, visits were 260 hundred.",
    ],
    wrongFeedback:
      "The pair (12, 260) pairs 12 hours of daylight with 260 (hundred) visits. Reading the pair together is how an infographic's table supports its headline.",
  },
  {
    n: 3, type: "mc",
    question: "An infographic shows a scatter plot and a striking headline, but nowhere says where the data came from. What is missing?",
    choices: ["The source", "The title", "The colour scheme"],
    answer: "The source",
    hints: [
      "Readers need a way to judge whether the data can be trusted.",
      "That information is called the source.",
      "No source = readers cannot check where the data came from.",
    ],
    wrongFeedback:
      "The missing part is the source - where the data came from. Without it, readers cannot judge the data's trustworthiness, however eye-catching the headline is.",
  },
  {
    n: 4, type: "mc",
    question: "Which correlation sentence belongs in the park-visits infographic, for data (8, 120), (10, 180), (12, 260), (14, 340), (16, 410)?",
    choices: [
      "There is no relationship between daylight and park visits",
      "There is a strong positive relationship between daylight and park visits",
      "There is a weak negative relationship between daylight and park visits",
    ],
    answer: "There is a strong positive relationship between daylight and park visits",
    hints: [
      "Visits rise at every step and by large, steady amounts.",
      "Rising = positive. Steady and tight = strong.",
      "Strong positive fits the steady climb.",
    ],
    wrongFeedback:
      "Visits increase at every step, by 60, 80, 80 and 70 hundred - a steady, tight climb. That is a strong positive relationship, and the infographic should say so in those words.",
  },
  {
    n: 5, type: "short",
    question: "A second park records: (8, 115), (10, 175), (12, 250), (14, 335), (16, 900), visits in hundreds, the last day being a festival day. Which pair is the outlier? Give it in the form (daylight, visits).",
    answer: "(16, 900)", accept: ["16, 900", "(16,900)", "16 hours, 900"],
    hints: [
      "The first four points rise steadily by about 60 to 85 each step.",
      "Following the pattern, the last point should be near 410, not far above it.",
      "(16, 900) leaps far above the pattern - the festival explains it.",
    ],
    wrongFeedback:
      "The first four points climb steadily, so the pattern predicts roughly 410 hundred visits at 16 hours. The recorded (16, 900) sits far above the pattern - an outlier the infographic should flag and explain (the festival), not hide.",
  },
  {
    n: 6, type: "mc",
    question: "An infographic's scatter plot uses a y-axis starting at 400 to make visits growth from 410 to 450 look enormous. Why is this misleading?",
    choices: [
      "It is not misleading - all the numbers are real",
      "A scale that does not start at 0 exaggerates differences and distorts the story",
      "Scatter plots should never have a y-axis",
    ],
    answer: "A scale that does not start at 0 exaggerates differences and distorts the story",
    hints: [
      "Real numbers can still be displayed dishonestly.",
      "Cutting the axis stretches the visual gap between points.",
      "An honest infographic uses a scale that does not exaggerate.",
    ],
    wrongFeedback:
      "Even with real numbers, starting the scale at 400 stretches the gap between 410 and 450 until a modest rise looks dramatic. Honest infographics use scales that show differences at their true size.",
  },
  {
    n: 7, type: "mc",
    question: "Which set of parts makes a complete infographic about two-variable data?",
    choices: [
      "A headline, a table of values, a labelled scatter plot, a correlation sentence and a source",
      "A headline and a bright background image only",
      "A long paragraph with no graphs at all",
    ],
    answer: "A headline, a table of values, a labelled scatter plot, a correlation sentence and a source",
    hints: [
      "A complete infographic both tells the story and lets readers check it.",
      "Checking needs the table and the source; seeing the pattern needs the plot.",
      "Headline + table + plot + correlation sentence + source.",
    ],
    wrongFeedback:
      "A complete infographic tells the story (headline), shows the pattern (labelled scatter plot), states the relationship in words (correlation sentence), and lets readers verify (table of values and source). Decoration alone proves nothing.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - claim verdict",
    question: "An infographic headline claims: 'More daylight CAUSES more park visits - daylight is the only reason visits rise.' The data show a strong positive relationship between daylight and visits. Is the headline fully justified?",
    choices: [
      "Yes - a strong relationship proves daylight is the only cause",
      "No - a relationship shows the two move together, but other causes (warmth, holidays) may also be at work",
      "Yes - infographics are allowed to claim causes",
    ],
    answer: "No - a relationship shows the two move together, but other causes (warmth, holidays) may also be at work",
    hints: [
      "Correlation language describes moving together. Does it prove one thing causes the other?",
      "Longer days are also warmer days - another possible cause is tangled in.",
      "Moving together is not proof of a single cause.",
    ],
    wrongFeedback:
      "A strong positive relationship only shows that daylight and visits move together. Warmer weather and holidays rise along with daylight and could be part of the cause, so claiming daylight is the ONLY reason goes beyond the data.",
  },
  {
    n: 9, type: "short",
    question: "Use the park data: (8, 120), (10, 180), (12, 260), (14, 340), (16, 410), visits in hundreds. By how many hundred visits did the busiest day beat the quietest day?",
    answer: "290", accept: ["290 hundred", "290 (in hundreds)"],
    hints: [
      "Busiest is the largest visits value, quietest the smallest.",
      "410 - 120.",
      "410 - 120 = 290 hundred visits.",
    ],
    wrongFeedback:
      "The largest value is 410 and the smallest is 120, so the busiest day beat the quietest by 410 - 120 = 290 (hundred) visits - a good key number for the infographic.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "You are finishing an infographic whose scatter plot shows a weak negative relationship with one clear outlier. Which closing sentence is correct and complete?",
    choices: [
      "The two variables are strongly linked and every point fits the pattern",
      "As one variable increases the other tends to decrease slightly, and one unusual point sits far from the pattern and is explained below",
      "There is no relationship between the variables at all",
    ],
    answer: "As one variable increases the other tends to decrease slightly, and one unusual point sits far from the pattern and is explained below",
    hints: [
      "Match all three facts: weak, negative, one outlier.",
      "'Tends to decrease slightly' covers weak negative. The outlier must be mentioned, not hidden.",
      "Only one sentence covers direction, strength AND the outlier.",
    ],
    wrongFeedback:
      "The plot shows a weak (slight, loose) negative (decreasing) trend plus an outlier. Only the second sentence states all three facts honestly - the first claims the opposite strength, and the third denies a trend that is there.",
  },
];

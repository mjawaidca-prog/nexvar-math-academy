// Lesson G7U09 L2 - transcribed from curriculum/content/G7U09-L2-choosing-the-measure.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U09L2_GOAL =
  "I can choose between the mean, median and mode for a situation.";

export const G7U09L2_VOCAB = [
  { term: "Central tendency", def: "a single value that describes the centre or \"typical\" part of a data set: mean, median or mode." },
  { term: "Typical value", def: "the value that honestly represents most of the data." },
  { term: "Category data", def: "data in named groups: favourite colour, type of pet. Shoe sizes are numbers in an order, so the mean and median CAN be calculated for them - but for stocking shelves the mode is the most useful measure." },
  { term: "Extreme value", def: "one value that is far above or far below the rest of the data." },
];

export const G7U09L2_TEACHING = {
  workedExample:
    "A shoe store recorded the sizes it sold one day: 7, 8, 8, 9, 8, 10, 8. Step 1: The store's question is \"which size should we stock the most of?\" That is a most-often question. Step 2: Mode = 8 (sold 4 times). The mean is 58 / 7, about 8.3 - the store cannot stock a size \"8.3,\" and 8.3 is not even the size that sold most. Step 3: Shoe sizes are ordered numbers, so the mean and median CAN be worked out - but neither answers the store's question. The mode does: stock size 8. (For pure categories - favourite colour, kind of pet - there is nothing to add or order, and the mode is the only measure that works.) Say it plainly: match the measure to the question. \"Most common?\" -> mode. Worked Example 2 - a store where the median wins: weekly hours for 6 part-time staff: 10, 12, 11, 13, 12, 38. Mean: total = 96, shared among 6: 16 hours. Median: ordered 10, 11, 12, 12, 13, 38 - the middle pair is 12 and 12, so the median is 12 hours. The manager asks: \"What is a typical week for my staff?\" The mean (16) sits above five of the six real weeks - the one 38-hour week dragged it up. The median (12) describes a typical week honestly.",
  selfExplanation: {
    prompt: "Why is the mode the best measure for the shoe store?",
    choices: [
      "It tells the store which size sells most often, so it knows what to stock",
      "It is the largest value in the data",
    ],
    answer: "It tells the store which size sells most often, so it knows what to stock",
  },
  paired:
    "A class voted for favourite fruit: apple 9 votes, banana 4, orange 6, grape 4. Which measure describes the class's favourite, and what is it? -> Mode: apple (9 votes). The data is categories, so mean and median do not apply.",
  faded:
    "\"A pet survey found: dogs 12, cats 10, fish 3, birds 2. The most appropriate measure is the ___ , which is ___.\" -> mode; dogs",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 5],
      axisLabels: { y: "pairs sold" },
      bars: [
        { label: "size 7", value: 1, tone: "neutral" },
        { label: "size 8", value: 4, tone: "a" },
        { label: "size 9", value: 1, tone: "neutral" },
        { label: "size 10", value: 1, tone: "neutral" },
      ],
      caption: "Size 8 towers over the rest — it sold 4 times. 'Which size to stock?' is a mode question, and the mode is the tall bar.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 10],
      bars: [
        { label: "apple", value: 9, tone: "a" },
        { label: "banana", value: 4, tone: "neutral" },
        { label: "orange", value: 6, tone: "neutral" },
        { label: "grape", value: 4, tone: "neutral" },
      ],
      caption: "Categories cannot be averaged — the favourite is the tallest bar: apple, the mode.",
    } satisfies VisualSpec,
  },
};

export const G7U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A clothing store sold jackets in these sizes: small 3, medium 12, large 8, extra-large 2. The manager wants to know which size to order the most of. Which measure should she use?",
    choices: ["Mean", "Median", "Mode", "Range"], answer: "Mode",
    hints: [
      "Is this measure question about amounts, or about \"most often\"?",
      "Look at the tally: the manager needs the most-sold size.",
      "\"Most often\" questions are answered by the mode. (The mean and median cannot even be calculated for size names.)",
    ],
    wrongFeedback:
      "You cannot add or order categories like \"red\" and \"blue,\" so the mean and median have nothing to work on. For category data, count the votes - the mode is the measure.",
  },
  {
    n: 2, type: "short",
    question: "A player's points in 6 games: 12, 14, 15, 13, 16, 90. The mean is about 26.7 and the median is 14.5. Which measure better describes a typical game for this player?",
    answer: "The median (14.5)", accept: ["Median", "14.5", "The median - 14.5"],
    hints: [
      "Look at the six scores: is one of them far from the others?",
      "Five games are 12-16 points; the 90 sits far away on the number line and pulls the mean toward it.",
      "The median, 14.5, sits with the five ordinary games, so it describes a typical game; the mean, 26.7, does not.",
    ],
    wrongFeedback:
      "The 90-point game drags the mean up to 26.7 - far above five of the six real scores. The median, 14.5, sits with the ordinary games (12-16), so the median describes a typical game.",
  },
  {
    n: 3, type: "short",
    question: "For the data 5, 6, 6, 7, 8, find the mean and the mode.",
    answer: "Mean 6.4, mode 6", accept: ["6.4, 6", "Mean = 6.4, mode = 6"],
    hints: [
      "Two different jobs: the mean needs the total, the mode needs a tally.",
      "Total: 5 + 6 + 6 + 7 + 8 = 32, shared among 5 values. Tally: 6 appears twice.",
      "Mean = 32 / 5 = 6.4; mode = 6.",
    ],
    wrongFeedback:
      "Two jobs, two methods: the mean needs the total - 32 shared among 5 values is 6.4; the mode needs a tally - 6 appears twice, so the mode is 6.",
  },
  {
    n: 4, type: "short",
    question: "A coach reports: \"Our team's typical score is the mean.\" The team's scores in 5 games were 20, 22, 21, 19, 23. Find the mean.",
    answer: "Mean 21 - yes, it is appropriate", accept: ["21", "21, and yes - the scores are close together with no extreme value", "Mean = 21, yes"],
    hints: [
      "First do the calculation, then judge it: is any score far from the rest?",
      "Total = 20 + 22 + 21 + 19 + 23 = 105. All five scores sit between 19 and 23 - no extreme value.",
      "Mean = 105 / 5 = 21, and since nothing drags it away, the mean is appropriate.",
    ],
    wrongFeedback:
      "Total = 105 over 5 games, so the mean is 21 - and with all five scores between 19 and 23, no extreme value drags it away from the pack. Here the mean IS an honest typical score.",
  },
  {
    n: 5, type: "short",
    question: "Yearly pay at a small company (in thousands of dollars): 40, 42, 38, 45, 250. Find the mean and the median, and state which one the company should report as typical pay.",
    answer: "Mean 83, median 42 - report the median", accept: ["Mean 83 thousand, median 42 thousand; report the median", "83, 42, median"],
    hints: [
      "One measure needs the total; the other needs the ordered list.",
      "Total = 40 + 42 + 38 + 45 + 250 = 415. Ordered: 38, 40, 42, 45, 250.",
      "Mean = 415 / 5 = 83; median = 42. The median describes typical pay; the mean is dragged up by the one extreme pay.",
    ],
    wrongFeedback:
      "The mean uses every value, so the extreme value dragged it away from where most of the data sits. Check the ordered list: the median is the typical value here.",
  },
  {
    n: 6, type: "mc",
    question: "When is the median usually the most appropriate measure of central tendency?",
    choices: [
      "When the data contains an extreme value that would pull the mean away from most of the data",
      "When the data is made of categories",
      "Always - the median is always best",
      "When every value in the data set is the same",
    ], answer: "When the data contains an extreme value that would pull the mean away from most of the data",
    hints: [
      "Think about what can go wrong with the mean.",
      "The mean uses every value, so one extreme value drags it; the median only cares about the middle position.",
      "Extreme value present -> median is the safer typical value. (Categories are the mode's job - option B.)",
    ],
    wrongFeedback:
      "No measure is always best. With values that are fairly even and no extreme value, the mean is a good choice because it uses every value. Match the measure to the data and the question.",
  },
  {
    n: 7, type: "short",
    question: "The shoe sizes of 8 soccer players are 8, 9, 8, 10, 8, 9, 11, 8. The team manager will order extra pairs in the most common size. Which measure should she use, and which size will she order?",
    answer: "The mode: size 8", accept: ["Mode - size 8", "Size 8 (mode)", "8"],
    hints: [
      "\"Most common\" is the signal phrase - which measure counts appearances?",
      "Tally the sizes: 8 -> 4, 9 -> 2, 10 -> 1, 11 -> 1.",
      "The most frequent size is 8, so the mode is the measure and size 8 is the order.",
    ],
    wrongFeedback:
      "Shoe sizes are not pure categories - they are ordered numbers, so the manager COULD compute a mean or median size. But neither answers her question: the order needs the size that sells MOST OFTEN. Tally: 8 appears 4 times. The measure is the mode, and the order is size 8.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A real estate ad says: \"The typical house price in this neighbourhood is $406,000 - that's the mean!\" The five recent sale prices (in thousands) were 280, 300, 290, 850, 310. Find the error in the ad and give the more appropriate measure and value.",
    answer: "The median: $300,000", accept: ["$300,000", "Median, $300,000", "300", "Median = 300 thousand"],
    hints: [
      "Check the ad's number against the actual prices: do most houses sell near $406,000?",
      "Ordered: 280, 290, 300, 310, 850. The 850 sits far from the rest on the number line; the middle value is 300.",
      "The ad used the mean, which the $850,000 sale pulled upward. Median = $300,000 is the honest typical price.",
    ],
    wrongFeedback:
      "Check the ad's number against the actual prices: four of the five sales sit between $280,000 and $310,000 - none is near $406,000. The one $850,000 sale dragged the mean upward. Ordered, the middle price is $300,000: the median is the honest 'typical' price here.",
  },
  {
    n: 9, type: "short",
    question:
      "A class survey asked \"How many pets do you have?\" The answers from 10 students were: 0, 1, 1, 2, 1, 0, 3, 1, 2, 1. The school newsletter wants ONE number for \"the typical number of pets per student.\" Find the mode and the mean.",
    answer: "Mode 1 pet; mean 1.2 pets", accept: ["Mode = 1, mean = 1.2", "1 (mode)", "Mode: 1"],
    hints: [
      "This question asks for a typical count - compute both candidates first.",
      "Total = 0 + 1 + 1 + 2 + 1 + 0 + 3 + 1 + 2 + 1 = 12, so the mean is 12 / 10 = 1.2. Tally: the value 1 appears 5 times, more than any other.",
      "Mode = 1, mean = 1.2.",
    ],
    wrongFeedback:
      "Compute both candidates: the mode needs a tally (the value 1 appears 5 times, more than any other), and the mean needs the total (12 pets over 10 students, so 12 / 10 = 1.2).",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - choosing and defending a measure",
    question:
      "For the pets survey (0, 1, 1, 2, 1, 0, 3, 1, 2, 1), the mode is 1 pet and the mean is 1.2 pets. Which number should the newsletter print as 'the typical number of pets per student', and why?",
    choices: [
      "1 - it is the most common answer, and it is a real count of pets",
      "1.2 - it uses every student's answer",
      "1.2 - a typical student has 1.2 pets",
    ],
    answer: "1 - it is the most common answer, and it is a real count of pets",
    hints: [
      "Compute both candidates first - one needs a tally, the other a total.",
      "Tally: the value 1 appears 5 times, more than any other value. Total = 12 pets over 10 students, so the mean is 1.2.",
      "A 'typical student' must be describable by a real count: no student has 1.2 pets. The mode, 1, is the most common real answer.",
    ],
    wrongFeedback:
      "The mean, 1.2, fairly shares the total - but no student actually has 1.2 pets. 'Typical' asks for the count a real student most likely has: the mode, 1 pet, the most common answer given.",
  },
];

// Lesson G7U09 L2 - transcribed from curriculum/content/G7U09-L2-choosing-the-measure.md
import type { PracticeItem } from "../u04";

export const G7U09L2_GOAL =
  "I can choose the most appropriate measure of central tendency for a situation - mode for categories and most-common values, median when an extreme value would drag the mean, and mean when the values are fairly even - and I can say why.";

export const G7U09L2_VOCAB = [
  { term: "Central tendency", def: "a single value that describes the centre or \"typical\" part of a data set: mean, median or mode." },
  { term: "Typical value", def: "the value that honestly represents most of the data." },
  { term: "Category data", def: "data that names kinds, not amounts: favourite colour, shoe size sold, type of pet. You cannot add categories, so the mean and median do not work for them." },
  { term: "Extreme value", def: "one value that is far above or far below the rest of the data." },
];

export const G7U09L2_TEACHING = {
  workedExample:
    "A shoe store recorded the sizes it sold one day: 7, 8, 8, 9, 8, 10, 8. Step 1: The store's question is \"which size should we stock the most of?\" That is a most-often question. Step 2: Mode = 8 (sold 4 times). The mean is 58 / 7, about 8.3 - the store cannot stock a size \"8.3,\" and 8.3 is not even the size that sold most. Step 3: For category data - favourite colour, kind of pet, size to stock - the mode is the most appropriate measure, often the only one that makes sense. Model both ways: a tally chart of the sizes sold, AND the mode card held up beside the mean card so the two summaries can be compared directly. Say it plainly: match the measure to the question. \"Most common?\" -> mode.",
  selfExplanation: {
    prompt: "Why is the mode the best measure for the shoe store?",
    choices: [
      "It tells the store which size sells most often, so it knows what to stock",
      "It is the largest number in the data",
    ],
    answer: "It tells the store which size sells most often, so it knows what to stock",
  },
  paired:
    "A class voted for favourite fruit: apple 9 votes, banana 4, orange 6, grape 4. Which measure describes the class's favourite, and what is it? -> Mode: apple (9 votes). The data is categories, so mean and median do not apply.",
  faded:
    "\"A pet survey found: dogs 12, cats 10, fish 3, birds 2. The most appropriate measure is the ___ , which is ___.\" -> mode; dogs",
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
    question: "A player's points in 6 games: 12, 14, 15, 13, 16, 90. The mean is about 26.7 and the median is 14.5. Which measure better describes a typical game for this player? Explain in one sentence.",
    answer: "The median (14.5)", accept: ["Median", "14.5", "The median - 14.5"],
    hints: [
      "Look at the six scores: is one of them far from the others?",
      "Five games are 12-16 points; the 90 sits far away on the number line and pulls the mean toward it.",
      "The median, 14.5, sits with the five ordinary games, so it describes a typical game; the mean, 26.7, does not.",
    ],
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
  },
  {
    n: 4, type: "mc",
    question: "Which data set is best summarized by the mode?",
    choices: ["Heights of the students in a class", "Favourite sport of each student in a class", "Test scores on a quiz", "High temperature each day for a week"], answer: "Favourite sport of each student in a class",
    hints: [
      "The mode is the only measure that works for data made of names, not numbers.",
      "Heights, scores and temperatures are amounts; favourite sport is categories.",
      "Category data -> mode.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A coach reports: \"Our team's typical score is the mean.\" The team's scores in 5 games were 20, 22, 21, 19, 23. Find the mean, and say whether the mean is an appropriate choice here.",
    answer: "Mean 21 - yes, it is appropriate", accept: ["21", "21, and yes - the scores are close together with no extreme value", "Mean = 21, yes"],
    hints: [
      "First do the calculation, then judge it: is any score far from the rest?",
      "Total = 20 + 22 + 21 + 19 + 23 = 105. All five scores sit between 19 and 23 - no extreme value.",
      "Mean = 105 / 5 = 21, and since nothing drags it away, the mean is appropriate.",
    ],
  },
  {
    n: 6, type: "short",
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
    n: 7, type: "mc",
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
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A real estate ad says: \"The typical house price in this neighbourhood is $406,000 - that's the mean!\" The five recent sale prices (in thousands) were 280, 300, 290, 850, 310. Find the error in the ad and give the more appropriate measure and value.",
    answer: "The median: $300,000", accept: ["$300,000", "Median, $300,000", "300", "Median = 300 thousand"],
    hints: [
      "Check the ad's number against the actual prices: do most houses sell near $406,000?",
      "Ordered: 280, 290, 300, 310, 850. The 850 sits far from the rest on the number line; the middle value is 300.",
      "The ad used the mean, which the $850,000 sale pulled upward. Median = $300,000 is the honest typical price.",
    ],
  },
  {
    n: 9, type: "short",
    question: "The shoe sizes of 8 soccer players are 8, 9, 8, 10, 8, 9, 11, 8. The team manager will order extra pairs in the most common size. Which measure should she use, and which size will she order?",
    answer: "The mode: size 8", accept: ["Mode - size 8", "Size 8 (mode)", "8"],
    hints: [
      "\"Most common\" is the signal phrase - which measure counts appearances?",
      "Tally the sizes: 8 -> 4, 9 -> 2, 10 -> 1, 11 -> 1.",
      "The most frequent size is 8, so the mode is the measure and size 8 is the order.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - choosing and defending a measure",
    question:
      "A class survey asked \"How many pets do you have?\" The answers from 10 students were: 0, 1, 1, 2, 1, 0, 3, 1, 2, 1. The school newsletter wants ONE number for \"the typical number of pets per student.\" Find the mode and the mean, and state which is the most appropriate choice and why.",
    answer: "Mode 1 pet; mean 1.2 pets - the mode is the most appropriate", accept: ["Mode = 1, mean = 1.2; choose the mode", "1 (mode)", "Mode: 1"],
    hints: [
      "This question asks for a typical count - compute both candidates first.",
      "Total = 0 + 1 + 1 + 2 + 1 + 0 + 3 + 1 + 2 + 1 = 12, so the mean is 12 / 10 = 1.2. Tally: the value 1 appears 5 times, more than any other.",
      "Mode = 1, mean = 1.2. Choose the mode: it is a real answer students actually gave, and it is the most frequent one.",
    ],
    wrongFeedback:
      "Compute the candidates first, then judge. A choice of measure is a claim - it needs the numbers behind it.",
  },
];

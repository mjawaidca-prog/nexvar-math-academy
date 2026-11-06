// Lesson G5U13 L4 - transcribed from curriculum/content/G5U13-frequency-mode.md
import type { PracticeItem } from "../u04";

export const G5U13L4_GOAL =
  "I can read a stem-and-leaf plot using its key, list every value it shows, build one from raw data, and find the mode - and I can prove no data point is missing by counting the leaves.";

export const G5U13L4_VOCAB = [
  { term: "Stem", def: "the first part of each value in a stem-and-leaf plot. For the two-digit values in this lesson, the stem is the tens digit." },
  { term: "Leaf", def: "the last digit of each value. In this lesson, the leaf is the ones digit. Each leaf is one data point." },
  { term: "Key", def: "the example that explains how to read the plot, such as \"2|3 means 23.\" Always read the key first." },
  { term: "Stem-and-leaf plot", def: "a representation that splits each value into a stem and a leaf, so the data is organized and every original value can still be read back." },
];

export const G5U13L4_TEACHING = {
  workedExample:
    "Eleven students recorded how many pages they read in one evening. The stem-and-leaf plot is: Stem 1 | leaves 2 5 5 8; Stem 2 | leaves 0 3 3 7; Stem 3 | leaves 1 4; Stem 4 | leaf 0. Key: 2|3 means 23 pages. Step 1: Read the KEY first: 2|3 means 23 - the stem is the tens digit, the leaf is the ones digit. Step 2: Read each row. Row 1 (stem 1): 12, 15, 15, 18. Row 2 (stem 2): 20, 23, 23, 27. Row 3 (stem 3): 31, 34. Row 4 (stem 4): 40. Step 3: The full ordered list is: 12, 15, 15, 18, 20, 23, 23, 27, 31, 34, 40. Step 4: CHECK by counting leaves: 4 + 4 + 2 + 1 = 11 leaves, and 11 students were surveyed. The number of leaves always equals the number of data points. Say it plainly: a leaf is not a value by itself. Stem and leaf together make the number - 2|3 is twenty-three, never \"two and three.\"",
  selfExplanation: {
    prompt: "In 2|3, why does the 2 stand for twenty and not for two?",
    choices: [
      "The stem holds the tens place and the leaf holds the ones place, so together they make 23",
      "Because the 2 is written first",
      "Because the stem is always the bigger number",
    ],
    answer: "The stem holds the tens place and the leaf holds the ones place, so together they make 23",
  },
  paired: "The ages of 7 cousins are shown in this plot: Stem 0 | leaves 5 7 9; Stem 1 | leaves 0 2 2 6. Key: 1|2 means 12 years old. List all the ages. How many cousins are there? What is the mode age? -> Ages: 5, 7, 9, 10, 12, 12, 16. There are 7 cousins (7 leaves). Mode: 12 (two leaves in the stem-1 row)",
  faded:
    "\"Seedling heights (cm) are plotted below. One leaf is missing. Stem 2 | leaves 1 4 4 __; Stem 3 | leaves 0 3. Key: 2|4 means 24 cm. The missing height is 29 cm, so the missing leaf is ___. The values in the first row are 21, 24, 24, ___. When the leaf is filled in, the plot will show ___ values in all.\" -> 9; 29; 6",
};

export const G5U13L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Books read over the summer, by 10 students: 0 | 3 3 6 8 / 1 | 1 4 4 9 / 2 | 0 5 - Key: 1|4 means 14 books. List all the values in order. How many students are shown?",
    answer: "3, 3, 6, 8, 11, 14, 14, 19, 20, 25; 10 students", accept: ["3, 3, 6, 8, 11, 14, 14, 19, 20, 25 (10 students)"],
    hints: [
      "What does the key tell you about how a stem and a leaf join?",
      "Read row by row: write the stem-0 values first (each leaf joins stem 0), then stem 1, then stem 2.",
      "Your list should have one value per leaf - count your values and compare with the total number of leaves in the plot, 4 + 4 + 2.",
    ],
    wrongFeedback:
      "You have swapped a stem and a leaf. Read the key again: the stem comes first and holds the tens. 1|4 is fourteen - stem 1, leaf 4.",
  },
  {
    n: 2, type: "short",
    question: "Using the same plot as Q1, what is the mode - or modes - of the books read?",
    answer: "Two modes: 3 and 14", accept: ["3 and 14 (each appears twice)", "3 and 14"],
    hints: [
      "In a stem-and-leaf plot, how does a repeated value show itself?",
      "Use your Q1 list: tally how many times each different value appears.",
      "Two values tie for the highest tally of 2 - a tie at the top means both belong in your answer.",
    ],
    wrongFeedback:
      "Count every value. Two different values each appear twice, and no value appears three times - so both are modes. A tie at the top counts in a stem-and-leaf plot too.",
  },
  {
    n: 3, type: "mc",
    question: "In a plot with the key \"4|2 means 42,\" what does 2|8 mean?",
    choices: ["82", "28", "2.8", "10"], answer: "28",
    hints: [
      "Which side of the bar is the stem, and which place does it hold?",
      "The key's example joins stem 4 and leaf 2 into forty-two - apply the same join to stem 2 and leaf 8.",
      "Two tens and eight ones make the value in choice B's neighbourhood; choices that swap the digits or split them apart are reading the pair wrong.",
    ],
    wrongFeedback:
      "The stem is written first and holds the tens place; the leaf holds the ones place. 2|8 is two tens and eight ones. Choice A reads the pair backwards.",
  },
  {
    n: 4, type: "short",
    question: "Using the same plot as Q1, how many students read more than 15 books?",
    answer: "3", accept: ["3 (19, 20, 25)"],
    hints: [
      "What must you produce before \"more than 15\" can be counted?",
      "Take your ordered list from Q1 and draw a line after the last value that is 15 or less (that is 14).",
      "Count the values to the right of your line - there are fewer than you might guess; each one is a leaf in the stem-1 row's end or the stem-2 row.",
    ],
    wrongFeedback:
      "List the values in order first: 3, 3, 6, 8, 11, 14, 14, 19, 20, 25. \"More than 15\" starts after 14 - count only the values strictly greater than 15.",
  },
  {
    n: 5, type: "short",
    question: "Plant heights are plotted: 1 | 0 5 / 2 | 2 2 7 / 3 | 0 5 5 - Key: 2|2 means 22 cm. A plant that is 30 cm or taller is called \"tall.\" How many tall plants are there?",
    answer: "3", accept: ["3 (30, 35, 35)"],
    hints: [
      "Which rows of the plot can contain a \"tall\" plant?",
      "Only the stem-3 row can hold values of 30 or more. Read that row's pairs one at a time: 3|0, 3|5, 3|5.",
      "Count how many of those pairs make 30 or more - remember repeated leaves are repeated plants.",
    ],
    wrongFeedback:
      "Read the stem-3 row carefully: 3|0 is 30, and 3|5 is 35 - and there are TWO leaves of 5 in that row. Values of 30 or more: 30, 35, 35.",
  },
  {
    n: 6, type: "mc",
    question: "Which list matches this plot? 3 | 1 4 4 / 4 | 0 2 - Key: 3|1 means 31.",
    choices: ["13, 43, 44, 40, 42", "31, 34, 34, 40, 42", "31, 34, 44, 40, 42", "3, 1, 4, 4, 4, 0, 2"], answer: "31, 34, 34, 40, 42",
    hints: [
      "Before looking at the choices, read the plot aloud pair by pair.",
      "Your reading gives five values starting 31, 34, 34, ... - find the choice that starts the same way.",
      "Check the last two values of that choice against the stem-4 row (4|0 and 4|2) to confirm the whole list.",
    ],
    wrongFeedback:
      "Read pair by pair: 3|1 = 31, 3|4 = 34 (twice), 4|0 = 40, 4|2 = 42. Choice A reads every pair backwards; choice C changes one leaf; choice D reads the digits as separate numbers - but each leaf must join its stem.",
  },
  {
    n: 7, type: "short",
    question: "Laps swum by 8 students: 14, 22, 14, 30, 18, 22, 14, 26. Build the stem-and-leaf plot (include a key) and state the mode.",
    answer: "1 | 4 4 4 8 / 2 | 2 2 6 / 3 | 0 - Key: 1|4 means 14 laps. Mode 14", accept: ["Mode 14 - plot: stem 1 leaves 4 4 4 8; stem 2 leaves 2 2 6; stem 3 leaf 0", "1 | 4 4 4 8 / 2 | 2 2 6 / 3 | 0 - Key: 1|4 means 14 laps. Mode 14"],
    hints: [
      "What is the first step in building any stem-and-leaf plot?",
      "Sort the laps: 14, 14, 14, 18, 22, 22, 26, 30. Now split each into stem and leaf and group by stem.",
      "Write three rows (stems 1, 2, 3) with leaves ordered; then the value whose pair repeats most often in your rows is the mode - count the leaves carefully in the stem-1 row.",
    ],
    wrongFeedback:
      "Count the pairs. The stem-1 row holds three leaves of 4 - that is the value 14 three times. The value 22 appears only twice. The most-built pair is the mode.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A plot shows: 4 | 6 6 / 5 | 2 8 - Key: 4|6 means 46. Sam says, \"The biggest value in the plot is 85.\" Find Sam's mistake and write the correct biggest value.",
    answer: "58", accept: ["The biggest value is 58 - Sam read 5|8 backwards; stem 5 with leaf 8 is 58", "58 (Sam read the pair backwards)"],
    hints: [
      "Sam's number, 85, does not appear in the plot as written - where could an 8 and a 5 come from?",
      "Find the row containing leaf 8 and read its pair in the correct order: stem first, leaf second.",
      "List all four values in the plot in order; the last one you write is the correct biggest value.",
    ],
    wrongFeedback:
      "Sam flipped the pair: he put the leaf first. The stem always comes first - 5|8 means five tens and eight ones. Check every value: 46, 46, 52, 58. The biggest is 58.",
  },
  {
    n: 9, type: "short",
    question: "A coach's plot of practice minutes: 2 | 0 5 5 / 3 | 0 0 5 / 4 | 5 - Key: 3|0 means 30 minutes. How many athletes practised for 30 minutes or more?",
    answer: "4", accept: ["4 (30, 30, 35, 45)"],
    hints: [
      "What does \"30 minutes or more\" include - is 30 itself in or out?",
      "Read out all seven values from the plot in order, then mark each one that is 30 or above.",
      "Count your marks - pay attention to the stem-3 row, where one value shows up on two separate leaves.",
    ],
    wrongFeedback:
      "Read out every value: 20, 25, 25, 30, 30, 35, 45. The value 30 appears TWICE (two leaves of 0 in the stem-3 row), and \"30 or more\" includes both of them, plus 35 and 45.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Heights of 9 tomato plants (cm): 23, 31, 23, 28, 35, 31, 23, 40, 28. Build the stem-and-leaf plot with a key. State the mode. Then explain how the leaf count proves no plant is missing.",
    answer: "2 | 3 3 3 8 8 / 3 | 1 1 5 / 4 | 0 - Key: 2|3 means 23 cm. Mode 23. Leaf count: 5 + 3 + 1 = 9 leaves = 9 plants, so no plant is missing", accept: ["2 | 3 3 3 8 8 / 3 | 1 1 5 / 4 | 0 - Key: 2|3 means 23 cm. Mode 23; 9 leaves = 9 plants", "Mode 23; plot 2 | 3 3 3 8 8 / 3 | 1 1 5 / 4 | 0 with key; 9 leaves = 9 plants, so no plant is missing"],
    hints: [
      "What are the two things a finished plot must include besides the rows? (A key, and leaves in order.)",
      "Sort the heights first: 23, 23, 23, 28, 28, 31, 31, 35, 40. Stems will be 2, 3 and 4.",
      "Build the rows from your sorted list; the mode is the pair that appears most often in the stem-2 row's leaves, and your proof is the leaf total - it must match the 9 plants you started with.",
    ],
    wrongFeedback:
      "Count pairs, not rows. The pair 2|3 can be built three times - more than any other pair. Then count your leaves: if they do not total 9, a plant was dropped or duplicated while sorting.",
  },
];

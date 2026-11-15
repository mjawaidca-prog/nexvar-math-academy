// Lesson SKG5U01 L1 - SK G5 SP5.2 "Construct and interpret double bar graphs
// to draw conclusions." (interpretation)
import type { PracticeItem } from "../u04";
import type { SKG5U01LessonData } from "./index";

export const SKG5U01L1_GOAL =
  "I can read a double bar graph - using its title, legend and scale - and compare the two data sets bar pair by bar pair.";

export const SKG5U01L1_VOCAB = [
  { term: "Double bar graph", def: "a bar graph that shows two sets of data side by side for each category, so the two sets can be compared." },
  { term: "Legend (key)", def: "the part of the graph that tells what each colour of bar stands for." },
  { term: "Scale", def: "the numbers up the side of the graph. Each step is worth the same amount all the way up." },
  { term: "Category", def: "one of the groups being counted, shown along the bottom of the graph." },
];

export const SKG5U01L1_TEACHING: SKG5U01LessonData["teaching"] = {
  workedExample:
    "A double bar graph titled 'Books Borrowed from the School Library' compares September and October. The legend says the first bar of each pair is September and the second bar is October. Read the Fiction pair: September's bar reaches 24 and October's bar reaches 30. So October borrowed more fiction books: 30 - 24 = 6 more. The full data: Fiction 24 / 30, Non-fiction 18 / 15, Comics 27 / 21, Poetry 9 / 14 (September / October). Every pair is read the same way: find the category, read both bars against the scale, then compare.",
  selfExplanation: {
    prompt: "Why does a double bar graph need a legend?",
    choices: [
      "To fill the empty corner of the graph with something colourful to look at",
      "To tell which colour of bar stands for which data set",
      "To count the books for you",
    ],
    answer: "To tell which colour of bar stands for which data set",
  },
  paired:
    "Use the library data: Comics - September 27, October 21. Which month borrowed more comics, and by how much? -> September, by 6: 27 - 21 = 6.",
  faded:
    "In the Poetry pair, the taller bar is ___ with ___ books. -> October; 14",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 30],
      yStep: 5,
      axisLabels: { y: "books" },
      bars: [
        { label: "Fiction", value: 24 },
        { label: "Non-fiction", value: 18 },
        { label: "Comics", value: 27, tone: "a" },
        { label: "Poetry", value: 9 },
      ],
      caption: "September's bars from the library graph (Comics singled out). In the full double bar graph, an October bar stands beside each September bar - that pairing is what makes the two months easy to compare.",
    },
  },
};

export const SKG5U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the legend of a double bar graph tell you?",
    choices: [
      "What each colour of bar stands for",
      "How tall the tallest bar is",
      "The title of the graph",
    ],
    answer: "What each colour of bar stands for",
    hints: [
      "The legend is the key of the graph.",
      "With two colours of bars, you need to know which colour means which data set.",
      "The legend matches each colour to its data set.",
    ],
    wrongFeedback:
      "The legend (key) tells you what each colour stands for - for example, first colour September, second colour October. Without it, the pairs of bars would be meaningless.",
  },
  {
    n: 2, type: "short",
    question: "On the library double bar graph, the Fiction pair shows September 24 and October 30. How many more fiction books were borrowed in October than in September?",
    answer: "6", accept: ["6 books", "six"],
    hints: [
      "Subtract the smaller bar from the bigger bar.",
      "October 30, September 24.",
      "30 - 24 = 6.",
    ],
    wrongFeedback:
      "Compare the pair: October's bar is 30 and September's is 24, so October borrowed 30 - 24 = 6 more fiction books.",
  },
  {
    n: 3, type: "short",
    question: "The Non-fiction pair shows September 18 and October 15. Which month borrowed more non-fiction books, and by how many?",
    answer: "September by 3", accept: ["September, by 3", "September by 3 books", "september 3"],
    hints: [
      "Compare 18 and 15 first - which month has the bigger bar?",
      "18 is September's bar, and 18 > 15.",
      "September, by 18 - 15 = 3.",
    ],
    wrongFeedback:
      "September's non-fiction bar is 18 and October's is 15. September is bigger, by 18 - 15 = 3 books.",
  },
  {
    n: 4, type: "mc",
    question: "The Comics pair shows September 27 and October 21. Which statement is true?",
    choices: [
      "October borrowed more comics than September",
      "September borrowed more comics than October",
      "The two months borrowed exactly the same number of comics",
    ],
    answer: "September borrowed more comics than October",
    hints: [
      "Read the pair: 27 and 21. Which is bigger?",
      "27 belongs to September.",
      "September's bar (27) is taller than October's (21).",
    ],
    wrongFeedback:
      "September's comics bar reaches 27 and October's reaches 21, so September borrowed more comics - 6 more, in fact.",
  },
  {
    n: 5, type: "short",
    question: "The Poetry pair shows September 9 and October 14. How many poetry books were borrowed in the two months together?",
    answer: "23", accept: ["23 books", "twenty-three"],
    hints: [
      "Together means add the pair.",
      "9 + 14.",
      "9 + 14 = 23.",
    ],
    wrongFeedback:
      "Add the pair: 9 + 14 = 23 poetry books across the two months.",
  },
  {
    n: 6, type: "short",
    question: "Use all four pairs (September / October): Fiction 24 / 30, Non-fiction 18 / 15, Comics 27 / 21, Poetry 9 / 14. In which category did October improve over September by the MOST?",
    answer: "Fiction", accept: ["fiction", "Fiction books"],
    hints: [
      "Only two categories went up in October. Find both increases.",
      "Fiction: 30 - 24 = 6 more. Poetry: 14 - 9 = 5 more. Non-fiction and Comics went down.",
      "Compare 6 and 5 - Fiction improved the most.",
    ],
    wrongFeedback:
      "Work out each increase: Fiction rose by 30 - 24 = 6 and Poetry rose by 14 - 9 = 5, while Non-fiction and Comics fell. The biggest improvement is Fiction, up 6.",
  },
  {
    n: 7, type: "mc",
    question: "A double bar graph is a better choice than a single bar graph when you want to...",
    choices: [
      "Compare two sets of data in the same categories",
      "Show only one set of data",
      "Make every bar look taller",
    ],
    answer: "Compare two sets of data in the same categories",
    hints: [
      "What can paired bars do that single bars cannot?",
      "The pairs put two data sets side by side in each category.",
      "Double bar graphs exist for comparing two data sets.",
    ],
    wrongFeedback:
      "The whole point of the second bar in each pair is comparison: two data sets, same categories, side by side. One data set needs only a single bar graph.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dev looks at the library graph and says: 'October was better than September for EVERY kind of book.' The data: Fiction 24 / 30, Non-fiction 18 / 15, Comics 27 / 21, Poetry 9 / 14. (a) Is Dev right? Answer yes or no. (b) Name one category that proves your answer.",
    answer: "(a) No (b) Non-fiction",
    accept: ["No; Comics", "no, non-fiction", "No - Comics fell from 27 to 21", "No; Non-fiction fell from 18 to 15"],
    hints: [
      "Check EVERY pair, not just the ones that went up.",
      "Fiction and Poetry rose. What happened to Non-fiction (18 to 15) and Comics (27 to 21)?",
      "(a) No. (b) Non-fiction or Comics - both went DOWN in October.",
    ],
    wrongFeedback:
      "Dev is wrong: October rose for Fiction and Poetry, but Non-fiction fell from 18 to 15 and Comics fell from 27 to 21. A claim about EVERY category fails if even one category goes the other way.",
  },
  {
    n: 9, type: "short",
    question: "Add the four September values from the library graph: 24, 18, 27, and 9. How many books were borrowed in September in all?",
    answer: "78", accept: ["78 books", "seventy-eight"],
    hints: [
      "Add in pairs: 24 + 18 first, then 27 + 9, then add the two results.",
      "24 + 18 = 42 and 27 + 9 = 36.",
      "42 + 36 = 78.",
    ],
    wrongFeedback:
      "Add all four September bars: 24 + 18 + 27 + 9 = 78 books.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "September's total on the library graph is 78 books. October's four values are 30, 15, 21, and 14. (a) Which month borrowed more books in total? (b) By how many?",
    answer: "(a) October (b) 2",
    accept: ["October; 2", "october by 2", "(a) October (b) 2 books"],
    hints: [
      "First find October's total: 30 + 15 + 21 + 14.",
      "October's total is 80. Compare it with September's 78.",
      "(a) October. (b) 80 - 78 = 2.",
    ],
    wrongFeedback:
      "October's total is 30 + 15 + 21 + 14 = 80, which beats September's 78 - so October borrowed more, by 80 - 78 = 2 books.",
  },
];

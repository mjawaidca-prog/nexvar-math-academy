// Lesson G2U11 L3 - transcribed from curriculum/content/G2U11-data-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U11L3_GOAL =
  "I can build a pictograph with one picture for each item.";

export const G2U11L3_VOCAB = [
  { term: "Pictograph", def: "a graph that uses pictures to show data. Each picture stands for one item." },
  { term: "Bar graph", def: "a graph that uses bars to show data. Longer bars mean bigger counts." },
  { term: "Dot plot", def: "a graph with dots above labels on a line. Each dot stands for one item." },
  { term: "Stands for", def: "what one picture or dot means. Here, one picture stands for one student." },
];

export const G2U11L3_TEACHING = {
  workedExample:
    "Build a pictograph for books read. Title: \"Books Read This Week.\" One star stands for one book. Step 1: Mia read 4 books - draw 4 stars beside Mia. Step 2: Sam read 6 books - draw 6 stars beside Sam. Step 3: Count the stars in each row to check against the table: 4 and 6. Say it plainly: one picture for one item, every time - that is what makes the graph true.",
  selfExplanation: {
    prompt: "Why does each picture stand for exactly one book?",
    choices: [
      "So counting the pictures gives the true count",
      "Because big pictures would count for more",
      "Pictures can stand for any number of books",
    ],
    answer: "So counting the pictures gives the true count",
  },
  paired: "Leo read 5 books. In the pictograph, Leo's row has ___ stars. -> 5. Same data, a bar graph: the bar for Mia climbs to 4, and the bar for Sam climbs to 6. The taller bar matches the bigger count.",
  faded:
    "\"A bar graph shows 7 votes. The bar must climb up to ___.\" -> 7",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rowCounts: [4, 6],
      rowLabels: ["Mia", "Sam"],
      caption: "The pictograph \"Books Read This Week\": one picture for one book. Mia's row has 4, Sam's row has 6 \u2014 count them against the table.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rowCounts: [5],
      rowLabels: ["Leo"],
      caption: "Leo read 5 books, so Leo's row gets 5 pictures.",
    } satisfies VisualSpec,
  },
};

export const G2U11L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "One star stands for one book. Zoe read 5 books. How many stars go beside Zoe's name?",
    answer: "5 stars", accept: ["5"],
    hints: [
      "What does one star stand for?",
      "One star = one book. Zoe's count in the data box is 5 books.",
      "So Zoe's row needs ___ stars - the same number as her books.",
    ],
    wrongFeedback:
      "One star for each book: the number of stars must equal the number of books.",
  },
  {
    n: 2, type: "short",
    question: "The bar for Kim's books climbs to 8. How many books did Kim read?",
    answer: "8 books", accept: ["8"],
    hints: [
      "How do bars count in our graphs?",
      "Bars count by 1s, so the number where the bar stops is the count.",
      "The bar stops at 8, so Kim read ___ books.",
    ],
    wrongFeedback:
      "Bars count by 1s, so where the bar stops is the count.",
  },
  {
    n: 3, type: "mc",
    question: "Which graph uses pictures to show data?",
    choices: ["Bar graph", "Pictograph", "Dot plot"], answer: "Pictograph",
    hints: [
      "Say what each graph is made of: bars, pictures, or dots.",
      "The bar graph is made of bars and the dot plot is made of dots.",
      "The graph made of pictures is the ___.",
    ],
    wrongFeedback:
      "A pictograph is the graph built from pictures. Bars and dots belong to the other two graphs.",
  },
  {
    n: 4, type: "short",
    question: "A dot plot shows 4 dots above \"2 books.\" How many students read 2 books?",
    answer: "4 students", accept: ["4"],
    hints: [
      "What does one dot stand for?",
      "One dot = one student. Count the dots above \"2 books\": there are 4.",
      "So ___ students read 2 books.",
    ],
    wrongFeedback:
      "Each dot is one student. Count the dots above the label, not the label number.",
  },
  {
    n: 5, type: "short",
    question: "Recess votes: tag 8, swings 5, soccer 7, reading 2. In a bar graph, how high does the bar for soccer climb?",
    answer: "To 7", accept: ["7"],
    hints: [
      "Find soccer's count in the data box.",
      "Soccer has 7 votes. A bar climbs by 1s to the count.",
      "The bar for soccer climbs to ___.",
    ],
    wrongFeedback:
      "The bar climbs by 1s up to the count in the table. Soccer's count is 7.",
  },
  {
    n: 6, type: "short",
    question: "A pictograph row for Ana shows 3 suns. One sun stands for one sunny day. How many sunny days?",
    answer: "3 sunny days", accept: ["3"],
    hints: [
      "What does one sun stand for?",
      "One sun = one sunny day. Count the suns in Ana's row: 3.",
      "So Ana recorded ___ sunny days.",
    ],
    wrongFeedback:
      "Count the pictures: each one stands for exactly one day.",
  },
  {
    n: 7, type: "mc",
    question: "Every finished graph needs:",
    choices: ["A title", "Bright colours", "A picture frame"], answer: "A title",
    hints: [
      "Which choice is a real part of every graph?",
      "A graph's parts are its title, its labels, and its data marks. Colours are not a part.",
      "Every finished graph needs a ___.",
    ],
    wrongFeedback:
      "A title tells readers what the graph shows. Colours and frames are decorations, not parts of a graph.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam draws 3 pictures for 6 votes. He says one picture can stand for 2 votes. Our graphs use one picture for one vote. How many pictures should Sam draw?",
    answer: "6 pictures", accept: ["6"],
    hints: [
      "What is the rule for pictures in our graphs?",
      "One picture = one vote. Sam has 6 votes to show.",
      "Count up by ones: 6 votes need ___ pictures.",
    ],
    wrongFeedback:
      "In our graphs, one picture always stands for one vote. Six votes need six pictures.",
  },
  {
    n: 9, type: "short",
    question: "Books read: Mia 4, Sam 6, Ana 3, Leo 5. How many more books did Sam read than Ana?",
    answer: "3 more books", accept: ["3"],
    hints: [
      "Find Sam's count and Ana's count in the data box.",
      "Sam read 6 books and Ana read 3 books.",
      "Subtract: 6 - 3 = ___. That is how many more.",
    ],
    wrongFeedback:
      "Find both counts in the data box, then subtract: 6 - 3.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 7],
      bars: [
        { label: "Mia", value: 4 },
        { label: "Sam", value: 6 },
        { label: "Ana", value: 3 },
        { label: "Leo", value: 5 },
      ],
      caption: "The same books as bars. Sam's bar climbs to 6; Ana's stops at 3 \u2014 Sam read 3 more books than Ana.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Use the recess votes: tag — 8; swings — 5; soccer — 7; reading — 2. (a) Which bar is tallest in a bar graph? (b) How many dots go above \"reading\" in a dot plot?",
    answer: "(a) Tag (b) 2 dots",
    accept: ["Tag; 2 dots", "Tag; 2", "Tag. 2 dots"],
    hints: [
      "Do (a) first: which recess count is the biggest?",
      "(a) The counts are 8, 5, 7, 2. The biggest is 8 - that activity's bar is tallest. (b) One dot per vote; reading has 2 votes.",
      "Write both: tallest bar is ___; dots above \"reading\" = ___.",
    ],
    wrongFeedback:
      "(a) The tallest bar matches the biggest count: 8. (b) One dot for each vote: reading has 2 votes.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 9],
      bars: [
        { label: "tag", value: 8 },
        { label: "swings", value: 5 },
        { label: "soccer", value: 7 },
        { label: "reading", value: 2 },
      ],
      caption: "The recess votes as a bar graph: the tallest bar is tag (8). In a dot plot, \"reading\" would get 2 dots \u2014 one dot for each of its 2 votes.",
    } satisfies VisualSpec,
  },
];

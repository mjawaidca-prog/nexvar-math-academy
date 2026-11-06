// Lesson G2U11 L4 - transcribed from curriculum/content/G2U11-data-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U11L4_GOAL =
  "I can read a graph to find the biggest and smallest counts.";

export const G2U11L4_VOCAB = [
  { term: "Title", def: "the words at the top of a graph that tell what the graph shows." },
  { term: "Legend", def: "the part of a pictograph that tells what each picture stands for. (Also called a key.)" },
  { term: "Axis", def: "a line on a bar graph that the bars are measured against." },
  { term: "Axis label", def: "the words beside an axis that tell what the bars or numbers mean." },
];

export const G2U11L4_TEACHING = {
  workedExample:
    "Use the \"Favourite Season\" bar graph. Step 1: Find the tallest bar: summer, with 9 votes. Step 2: Find winter: 6 votes. Step 3: \"How many more\" means subtract: 9 - 6 = 3. Step 4: Summer got 3 more votes than winter. Say it plainly: read the count off the graph first; then add or subtract.",
  selfExplanation: {
    prompt: "How do we answer \"how many more votes did summer get\"?",
    choices: [
      "Subtract the smaller count from the bigger count",
      "Add the two counts",
      "Subtract the bigger count from the smaller count",
    ],
    answer: "Subtract the smaller count from the bigger count",
  },
  paired: "Use the season graph. Fall has 5 votes and spring has 4. How many more votes did fall get? -> 1 more vote",
  faded:
    "\"On the season graph: most votes - summer with ___. Fewest votes - spring with ___.\" -> 9; 4",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 10],
      bars: [
        { label: "winter", value: 6 },
        { label: "spring", value: 4 },
        { label: "summer", value: 9, tone: "a" },
        { label: "fall", value: 5 },
      ],
      caption: "The \"Favourite Season\" bar graph. The tallest bar is summer, with 9 votes. Winter has 6 \u2014 summer got 9 \u2212 6 = 3 more votes.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 10],
      bars: [
        { label: "winter", value: 6 },
        { label: "spring", value: 4 },
        { label: "summer", value: 9, tone: "a" },
        { label: "fall", value: 5 },
      ],
      caption: "Use the same graph: fall has 5 votes, spring has 4. Fall got 1 more vote.",
    } satisfies VisualSpec,
  },
};

export const G2U11L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use the \"Favourite Season\" bar graph: winter 6, spring 4, summer 9, fall 5. Which season got the most votes?",
    answer: "Summer",
    hints: [
      "What does \"most\" mean on a bar graph?",
      "Look for the tallest bar. The bars reach 6, 4, 9, 5.",
      "The bar that reaches 9 belongs to ___.",
    ],
    wrongFeedback:
      "Find the tallest bar. Summer's bar reaches 9, higher than winter 6, fall 5, and spring 4.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 10],
      bars: [
        { label: "winter", value: 6 },
        { label: "spring", value: 4 },
        { label: "summer", value: 9, tone: "a" },
        { label: "fall", value: 5 },
      ],
      caption: "Read the tallest bar on the Favourite Season graph.",
    } satisfies VisualSpec,
  },
  {
    n: 2, type: "short",
    question: "Use the \"Favourite Season\" bar graph: winter 6, spring 4, summer 9, fall 5. How many students voted for spring?",
    answer: "4 students", accept: ["4"],
    hints: [
      "Find spring's bar. Where does it stop?",
      "The bars are winter 6, spring 4, summer 9, fall 5.",
      "Spring's bar stops at ___, so that many students voted for spring.",
    ],
    wrongFeedback:
      "Read spring's bar: it stops at 4.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 10],
      bars: [
        { label: "winter", value: 6 },
        { label: "spring", value: 4 },
        { label: "summer", value: 9, tone: "a" },
        { label: "fall", value: 5 },
      ],
      caption: "Find spring's bar and read its height.",
    } satisfies VisualSpec,
  },
  {
    n: 3, type: "mc",
    question: "Use the \"Number of Siblings\" dot plot: 0 siblings — 3 dots; 1 sibling — 7 dots; 2 siblings — 5 dots; 3 siblings — 1 dot. How many students have 1 sibling?",
    choices: ["3", "7", "5"], answer: "7",
    hints: [
      "What do you count on a dot plot - the labels or the dots?",
      "Count the dots above the label 1: stack them up: 1, 2, 3, 4, 5, 6, 7.",
      "There are ___ dots above 1, and each dot is one student.",
    ],
    wrongFeedback:
      "Count the dots above the label 1: there are 7 dots. Do not read the label as the answer.",
  },
  {
    n: 4, type: "short",
    question: "Use the \"Number of Siblings\" dot plot: 0 siblings — 3 dots; 1 sibling — 7 dots; 2 siblings — 5 dots; 3 siblings — 1 dot. How many students are shown in all?",
    answer: "16 students", accept: ["16"],
    hints: [
      "What counts as \"in all\" on a dot plot?",
      "Add the dots above each label: 3 above 0, 7 above 1, 5 above 2, 1 above 3.",
      "Add in steps: 3 + 7 = 10, 10 + 5 = 15, 15 + 1 = ___.",
    ],
    wrongFeedback:
      "Add the dots above every label: 3 + 7 + 5 + 1.",
  },
  {
    n: 5, type: "short",
    question: "Use the \"Favourite Season\" bar graph: winter 6, spring 4, summer 9, fall 5. How many more votes did fall get than spring?",
    answer: "1 more vote", accept: ["1"],
    hints: [
      "Read the two counts off the graph first.",
      "Fall has 5 votes. Spring has 4 votes. \"How many more\" means subtract.",
      "Subtract: 5 - 4 = ___. Fall got that many more.",
    ],
    wrongFeedback:
      "Read both counts (fall 5, spring 4), then subtract: 5 - 4.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 10],
      bars: [
        { label: "winter", value: 6 },
        { label: "spring", value: 4 },
        { label: "summer", value: 9, tone: "a" },
        { label: "fall", value: 5 },
      ],
      caption: "Summer's bar (9) against winter's bar (6): how many more?",
    } satisfies VisualSpec,
  },
  {
    n: 6, type: "short",
    question: "A pictograph's key says: one picture = one bird. What is the key also called?",
    answer: "The legend", accept: ["Legend", "legend"],
    hints: [
      "Which part of a pictograph explains the pictures?",
      "It is one of our vocabulary words: title, legend, axis, axis label.",
      "The \"key\" of a pictograph is also called the ___.",
    ],
    wrongFeedback:
      "The part of a pictograph that tells what each picture stands for is the legend (key).",
  },
  {
    n: 7, type: "mc",
    question: "Which graph shows data with bars measured against axes?",
    choices: ["Pictograph", "Dot plot", "Bar graph"], answer: "Bar graph",
    hints: [
      "Picture each graph. Which one is built from bars?",
      "Bars are measured against lines called axes.",
      "The graph with bars and axes is the ___ graph.",
    ],
    wrongFeedback:
      "A bar graph uses bars and axes. The pictograph uses pictures, and the dot plot uses dots.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Use the \"Birds We Saw\" pictograph (one picture = one bird): robin — 5 pictures; crow — 3 pictures; duck — 6 pictures. Kai says robins are the most because the robin pictures are the biggest. Is Kai right? Tell why.",
    answer: "No - ducks are the most, because duck has 6 pictures, more than robin's 5",
    accept: ["No. Count the pictures, not their size: duck has 6 pictures, robin has 5, crow has 3. Ducks are the most.", "No"],
    hints: [
      "What does Kai use to judge - the size of the pictures, or the count?",
      "Each picture stands for one bird, big or small. Count each row: robin 5, crow 3, duck 6.",
      "The biggest count is 6, for ___. So Kai is ___ right. (Say yes or no.)",
    ],
    wrongFeedback:
      "In a pictograph, what matters is how many pictures there are. Big or small, each picture stands for one bird.",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [5, 3, 6],
      rowLabels: ["robin", "crow", "duck"],
      caption: "The \"Birds We Saw\" pictograph \u2014 count the pictures, not their size: robin 5, crow 3, duck 6. Duck has the most, so Kai is wrong.",
    } satisfies VisualSpec,
  },
  {
    n: 9, type: "short",
    question: "Use the \"Birds We Saw\" pictograph (one picture = one bird): robin — 5 pictures; crow — 3 pictures; duck — 6 pictures. How many birds did we see in all?",
    answer: "14 birds", accept: ["14"],
    hints: [
      "What does \"in all\" ask you to do with the rows?",
      "The rows have 5, 3, and 6 pictures, and each picture is one bird.",
      "Add: 5 + 3 = 8, then 8 + 6 = ___. That is the total birds.",
    ],
    wrongFeedback:
      "Add the pictures in every row: 5 + 3 + 6. Each picture is one bird.",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [5, 3, 6],
      rowLabels: ["robin", "crow", "duck"],
      caption: "Robin 5, crow 3, duck 6. In all: 5 + 3 + 6 = 14 birds.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A bar graph shows favourite colours: red — 7; blue — 3; green — 5; yellow — 5. (a) Which colour got the fewest votes? (b) How many more votes did red get than green?",
    answer: "(a) Blue (b) 2 more votes",
    accept: ["Blue; 2 more votes", "Blue; 2", "Blue. 2 more votes"],
    hints: [
      "Do (a) first: find the smallest of the four counts.",
      "(a) The counts are 7, 3, 5, 5. The smallest is 3. (b) Red has 7 and green has 5.",
      "Write both: (a) the colour with 3 votes; (b) 7 - 5 = ___ more votes.",
    ],
    wrongFeedback:
      "(a) The fewest is the smallest count: 3. (b) Subtract: 7 - 5.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 8],
      bars: [
        { label: "red", value: 7 },
        { label: "blue", value: 3 },
        { label: "green", value: 5 },
        { label: "yellow", value: 5 },
      ],
      caption: "Favourite colours: the shortest bar is blue (3 votes). Red (7) got 2 more votes than green (5).",
    } satisfies VisualSpec,
  },
];

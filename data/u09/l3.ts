// Lesson U09 L3 - transcribed from curriculum/content/U09-L3-functions-on-the-cartesian-plane.md
import type { PracticeItem } from "../u04";
import type { U09LessonData } from "./index";

export const U09L3_GOAL =
  "I can turn each row of a table of values into an ordered pair, plot it on the Cartesian plane - independent variable across, dependent variable up - and read values back off a graph in both directions.";

export const U09L3_VOCAB = [
  { term: "Cartesian plane", def: "a grid with two axes where each point shows a pair of values that belong together." },
  { term: "Horizontal axis", def: "the axis running left to right. The independent variable (input) always goes here." },
  { term: "Vertical axis", def: "the axis running up and down. The dependent variable (output) always goes here." },
  { term: "Ordered pair", def: "a pair of numbers written (input, output), like (3, 36): go across to the input first, then up to the output. The order matters." },
];

export const U09L3_TEACHING: U09LessonData["teaching"] = {
  workedExample:
    "A cyclist rides 12 km every hour. Table: hours 0 -> 0 km, 1 -> 12 km, 2 -> 24 km, 3 -> 36 km. Step 1: Turn each row into an ordered pair (hours, kilometres): (0, 0), (1, 12), (2, 24), (3, 36). Step 2: Plot (2, 24): start at 0, move across to 2 on the horizontal axis (hours - the independent variable), then move up to 24 on the vertical axis (kilometres - the dependent variable). Mark the point where across-2 meets up-24. Step 3: Plot the rest the same way. The four points climb in a straight line: each extra hour adds the same 12 km, so the points rise evenly.",
  selfExplanation: {
    prompt: "In the ordered pair (2, 24) for this cyclist, the 2 is...",
    choices: [
      "The distance travelled",
      "The hours ridden - the independent value, which always goes first and across",
      "The value Sam chose second, because pairs can start with either",
    ],
    answer: "The hours ridden - the independent value, which always goes first and across",
  },
  paired: "Write the ordered pair for the row \"3 hours -> 36 km\". -> (3, 36)",
  faded:
    "\"A pay graph has hours on the horizontal axis. The point for 5 hours and $75 is (5, ___).\" -> 75",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 40],
      xStep: 1,
      yStep: 12,
      axisLabels: { x: "hours", y: "kilometres" },
      lines: [
        { p1: [0, 0], p2: [3, 36], tone: "a", label: "12 km per hour" },
      ],
      points: [
        { at: [0, 0], label: "(0, 0)" },
        { at: [1, 12], label: "(1, 12)" },
        { at: [2, 24], label: "(2, 24)" },
        { at: [3, 36], label: "(3, 36)" },
      ],
      caption: "The cyclist's four points: hours across — the independent variable — and kilometres up — the dependent variable. Each point is a table row written as (hours, kilometres), and the points climb in a straight line because each extra hour adds the same 12 km.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 40],
      xStep: 1,
      yStep: 10,
      axisLabels: { x: "hours", y: "kilometres" },
      points: [
        { at: [3, 36], label: "(3, 36)", tone: "result" },
      ],
      caption: "The row '3 hours → 36 km' as one point: across to 3 on the hours axis first, then up to 36. The ordered pair is (3, 36).",
    },
  },
};

export const U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "At a summer job, pay is $15 per hour. Write the ordered pair you would plot for \"2 hours of work\".",
    answer: "(2, 30)", accept: ["(2,30)"],
    hints: [
      "What are the two values in the pair, and which variable goes first?",
      "Hours is independent, so it goes across and first. The output for 2 hours is 2 x 15.",
      "Pay = $30, so the pair is (2, 30).",
    ],
    wrongFeedback:
      "Independent first: hours across, pay up. 2 hours x $15 = $30 - the pair is (2, 30).",
  },
  {
    n: 2, type: "short",
    question: "On the Cartesian plane, which axis always holds the independent variable?",
    answer: "The horizontal axis", accept: ["Horizontal axis", "horizontal", "the horizontal axis"],
    hints: [
      "When you plotted the cyclist's points, which values did you move across to first?",
      "The input is plotted first - across - before going up to the output.",
      "Independent variable -> horizontal axis; dependent variable -> vertical axis.",
    ],
    wrongFeedback:
      "The independent variable - the input you choose - always goes on the horizontal axis, across.",
  },
  {
    n: 3, type: "mc",
    question: "On a graph of \"number of pizzas -> total cost\", the point (4, 20) means:",
    choices: [
      "4 dollars for 20 pizzas",
      "4 pizzas cost $20",
      "20 pizzas cost $4",
      "Nothing - points have no meaning",
    ],
    answer: "4 pizzas cost $20",
    hints: [
      "In an ordered pair, which number matches the horizontal quantity?",
      "Pizzas are independent, so 4 is the number of pizzas; 20 is the matching cost in dollars.",
      "(4, 20) = 4 pizzas, $20.",
    ],
    wrongFeedback:
      "Pizzas are the independent quantity, so 4 is the pizzas and 20 the matching cost: 4 pizzas cost $20.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 25],
      xStep: 1,
      yStep: 5,
      axisLabels: { x: "pizzas", y: "cost ($)" },
      points: [
        { at: [4, 20], label: "(4, 20)", tone: "a" },
      ],
      caption: "The point (4, 20) on the pizzas-to-cost graph: across to 4 on the pizzas axis — the independent variable — then up to 20 on the cost axis.",
    },
  },
  {
    n: 4, type: "short",
    question: "A distance graph has these plotted points: (0, 0), (1, 8), (2, 16), (3, 24) - hours across, kilometres up. How far has the rider gone after 3 hours?",
    answer: "24 km", accept: ["24"],
    hints: [
      "Which point has 3 as its first number?",
      "Find the point (3, ___) and read its second number.",
      "The point is (3, 24), so the distance is 24 km.",
    ],
    wrongFeedback:
      "Find the point whose first number is 3: (3, 24) - the second number is the distance: 24 km.",
    visual: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 24],
      xStep: 1,
      yStep: 8,
      axisLabels: { x: "hours", y: "kilometres" },
      points: [
        { at: [0, 0] },
        { at: [1, 8] },
        { at: [2, 16] },
        { at: [3, 24] },
      ],
      caption: "The distance graph's four plotted points, hours across and kilometres up. Find the point that sits above 3 hours and read across to its height — that height is the distance after 3 hours.",
    },
  },
  {
    n: 5, type: "short",
    question: "A plant's growth points are (0, 2), (1, 5), (2, 8), (3, 11) - weeks across, height in centimetres up. What is the plant's height at week 2?",
    answer: "8 cm", accept: ["8"],
    hints: [
      "You know the week (the independent value). Which point starts with 2?",
      "The points are (weeks, height), so look for the point whose first number is 2.",
      "The point is (2, 8): height 8 cm.",
    ],
    wrongFeedback:
      "Weeks go first in each pair: (2, 8) - the height at week 2 is 8 cm.",
    visual: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 12],
      xStep: 1,
      axisLabels: { x: "weeks", y: "height (cm)" },
      points: [
        { at: [0, 2] },
        { at: [1, 5] },
        { at: [2, 8] },
        { at: [3, 11] },
      ],
      caption: "The plant's growth points, weeks across and height in centimetres up. Find the point whose across-value is 2 and read its height.",
    },
  },
  {
    n: 6, type: "short",
    question: "A table row says: input 5, output 45. Write the ordered pair that this row makes on the graph.",
    answer: "(5, 45)", accept: ["(5,45)"],
    hints: [
      "In an ordered pair, which value is written first?",
      "Input first, output second - the input goes across, the output goes up.",
      "(5, 45).",
    ],
    wrongFeedback:
      "Input first, output second: (5, 45).",
  },
  {
    n: 7, type: "mc",
    question: "A graph's points are (1, 3), (2, 6), (3, 9), (4, 12). If the pattern continues, the next point is:",
    choices: ["(5, 13)", "(5, 15)", "(5, 12)", "(6, 15)"],
    answer: "(5, 15)",
    hints: [
      "How do the second numbers grow from point to point?",
      "The outputs grow by 3 each step: 3, 6, 9, 12, so next is 15, and the next input is 5.",
      "(5, 15).",
    ],
    wrongFeedback:
      "The outputs grow by 3 each step and the inputs by 1: next is (5, 15).",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 15],
      xStep: 1,
      yStep: 3,
      axisLabels: { x: "input", y: "output" },
      points: [
        { at: [1, 3] },
        { at: [2, 6] },
        { at: [3, 9] },
        { at: [4, 12] },
      ],
      caption: "The graph's four points. The outputs climb by the same amount from point to point — continue the climb by one more step, at the next input, to find the next point.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sara plotted the point for \"3 hours, 21 km\" as (21, 3). Find her mistake and write the correct ordered pair.",
    answer: "(3, 21)", accept: ["(3,21)"],
    hints: [
      "In her pair, which number is sitting in the hours position?",
      "The first position is for the independent variable - hours. Sara put the kilometres there.",
      "Swap them: (3, 21).",
    ],
    wrongFeedback:
      "You put the dependent value first. The first number of an ordered pair is always the independent value - the one you choose - and it goes on the horizontal axis.",
    visual: {
      kind: "graph",
      xRange: [0, 24],
      yRange: [0, 24],
      xStep: 4,
      yStep: 4,
      axisLabels: { x: "hours", y: "kilometres" },
      points: [
        { at: [21, 3], label: "(21, 3)", tone: "attention", ring: true },
      ],
      caption: "Sara's point, exactly as she plotted it: (21, 3). Look at which axis each number landed on — the first position of a pair belongs to the hours, the independent variable, and she has put the kilometres there.",
    },
  },
  {
    n: 9, type: "short",
    question: "A ticket graph has the points (1, 6), (2, 12), (3, 18), (4, 24), (5, 30) - tickets across, dollars up. How many tickets can you buy for $24?",
    answer: "4 tickets", accept: ["4"],
    hints: [
      "You know a cost - a vertical value. Which point has 24 as its second number?",
      "Scan the points for ( ___, 24 ), then read down to the first number.",
      "The point is (4, 24), so $24 buys 4 tickets.",
    ],
    wrongFeedback:
      "You are starting from a cost, which lives on the vertical axis. Start there, move across to the point, then read down.",
    visual: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [0, 30],
      xStep: 1,
      yStep: 6,
      axisLabels: { x: "tickets", y: "dollars" },
      points: [
        { at: [1, 6] },
        { at: [2, 12] },
        { at: [3, 18] },
        { at: [4, 24] },
        { at: [5, 30] },
      ],
      caption: "The ticket graph, read backwards this time: start at 24 on the dollars axis, move across to the point at that height, then read down to the tickets axis.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - build all the pairs from a table",
    question: "A table shows: boxes 1 -> 10 candies, 2 -> 20, 3 -> 30, 4 -> 40. Write all four ordered pairs, and state the pair for 4 boxes.",
    answer: "(1, 10), (2, 20), (3, 30), (4, 40)", accept: ["(1,10), (2,20), (3,30), (4,40)", "(1, 10), (2, 20), (3, 30), and (4, 40)"],
    hints: [
      "What two numbers go into each pair, and in which order?",
      "Boxes are independent (first, across); candies are dependent (second, up). Convert row by row.",
      "The pairs are (1, 10), (2, 20), (3, 30), (4, 40).",
    ],
    wrongFeedback:
      "Convert row by row, independent value first: boxes across, candies up. (1, 10), (2, 20), (3, 30), (4, 40) - the pair for 4 boxes is (4, 40).",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Boxes", "Candies"],
      columns: [
        { top: "1", bottom: "10" },
        { top: "2", bottom: "20" },
        { top: "3", bottom: "30" },
        { top: "4", bottom: "40" },
      ],
      caption: "The table from the question. Every column becomes one ordered pair — boxes first, because boxes are the input and go across; candies second, because they go up.",
    },
  },
];

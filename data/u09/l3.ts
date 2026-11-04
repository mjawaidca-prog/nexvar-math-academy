// Lesson U09 L3 - transcribed from curriculum/content/U09-L3-functions-on-the-cartesian-plane.md
import type { PracticeItem } from "../u04";

export const U09L3_GOAL =
  "I can turn each row of a table of values into an ordered pair, plot it on the Cartesian plane - independent variable across, dependent variable up - and read values back off a graph in both directions.";

export const U09L3_VOCAB = [
  { term: "Cartesian plane", def: "a grid with two axes where each point shows a pair of values that belong together." },
  { term: "Horizontal axis", def: "the axis running left to right. The independent variable (input) always goes here." },
  { term: "Vertical axis", def: "the axis running up and down. The dependent variable (output) always goes here." },
  { term: "Ordered pair", def: "a pair of numbers written (input, output), like (3, 36): go across to the input first, then up to the output. The order matters." },
];

export const U09L3_TEACHING = {
  workedExample:
    "A cyclist rides 12 km every hour. Table: hours 0 -> 0 km, 1 -> 12 km, 2 -> 24 km, 3 -> 36 km. Step 1: Turn each row into an ordered pair (hours, kilometres): (0, 0), (1, 12), (2, 24), (3, 36). Step 2: Plot (2, 24): start at 0, move across to 2 on the horizontal axis (hours - the independent variable), then move up to 24 on the vertical axis (kilometres - the dependent variable). Mark the point where across-2 meets up-24. Step 3: Plot the rest the same way. The four points climb in a straight line: each extra hour adds the same 12 km, so the points rise evenly.",
  selfExplanation: {
    prompt: "In the ordered pair (2, 24) for this cyclist, the 2 is...",
    choices: [
      "The distance travelled",
      "The hours ridden - the independent value, which always goes first and across",
    ],
    answer: "The hours ridden - the independent value, which always goes first and across",
  },
  paired: "Write the ordered pair for the row \"3 hours -> 36 km\". -> (3, 36)",
  faded:
    "\"A pay graph has hours on the horizontal axis. The point for 5 hours and $75 is (5, ___).\" -> 75",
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
  },
];

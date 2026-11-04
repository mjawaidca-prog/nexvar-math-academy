// Lesson G3U04 L5 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";

export const G3U04L5_GOAL =
  "I can use an array to show a product and its quotients. I can divide by subtracting the same number over and over - and count the subtractions.";

export const G3U04L5_VOCAB = [
  { term: "Array", def: "objects arranged in rows and columns, like tiles on a floor. An array shows multiplication at a glance." },
  { term: "Row", def: "a line of objects going across the array. The number of rows is one factor." },
  { term: "Column", def: "a line of objects going down the array. The numbers in each row make the other factor." },
  { term: "Repeated subtraction", def: "taking away the same amount again and again until nothing is left. The number of take-aways is the quotient." },
];

export const G3U04L5_TEACHING = {
  workedExample:
    "An array has 4 rows with 6 tiles in each row. Step 1 (product): rows x in-each = 4 x 6 = 24 tiles. Step 2 (turn it): the same array is 6 columns of 4 - 6 x 4 = 24 (L3's commutative property, visible). Step 3 (quotients live here too): 24 tiles in rows of 6 -> how many rows? 24 / 6 = 4. And 24 / 4 = 6. One array holds a whole family: two products and two quotients, all built from 4, 6 and 24.",
  selfExplanation: {
    prompt: "One array can show both 24 / 6 and 24 / 4 because...",
    choices: [
      "The array's rows and columns are both there at once - dividing by the row size counts the rows; dividing by the rows counts the row size",
      "Arrays work for every operation",
    ],
    answer: "The array's rows and columns are both there at once - dividing by the row size counts the rows; dividing by the rows counts the row size",
  },
  paired: "An array of 5 rows of 7: 5 x 7 = 35 (and 35 / 5 = 7, 35 / 7 = 5)",
  faded:
    "\"An array of 3 rows of 9: 3 x 9 = ___ and 27 / 3 = ___\" -> 27; 9",
};

export const G3U04L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An array has 4 rows with 6 tiles in each row. Write the multiplication and find the product.",
    answer: "4 x 6 = 24", accept: ["24"],
    hints: [
      "Rows are one factor; tiles per row are the other. Which is which here?",
      "Count row by row if needed: 6, 12, 18, 24 - one running total per row.",
      "The final total is the product.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find 20 / 5 by repeated subtraction. Show the chain.",
    answer: "4", accept: ["4 (20 -> 15 -> 10 -> 5 -> 0: four subtractions)"],
    hints: [
      "Each subtraction removes one group of 5. What are you counting - the numbers, or the take-aways?",
      "Start the chain and tally each step: 20 -> 15 (1) -> 10 (2)...",
      "Finish the chain to 0 and count the tallies.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "An array has 5 rows of 7 tiles. Which division does the array show?",
    choices: ["35 / 5 = 7", "35 / 7 = 35", "7 / 5 = 35", "35 x 5 = 7"], answer: "35 / 5 = 7",
    hints: [
      "First find the array's total. A division must start from that total.",
      "Options B and C fail the rebuild test (does the answer multiply back?); option D is not a division at all.",
      "Total / rows = in-each: match it.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Find 28 / 4 by repeated subtraction.",
    answer: "7",
    hints: [
      "Subtract 4 each time and tally. Where must the chain end?",
      "Work in pairs of steps: two subtractions remove 8 (28 -> 20), four remove 16 (-> 12)...",
      "Finish to 0 and count the tallies. Check: quotient x 4 must rebuild 28.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Chairs are set in 6 rows. Each row has 7 chairs. How many chairs are there in all?",
    answer: "42 chairs", accept: ["42"],
    hints: [
      "Rows and in-each - name both factors before computing.",
      "Count row totals: 7, 14, 21, 28, 35 - five rows done.",
      "One more row lands on the total.",
    ],
  },
  {
    n: 6, type: "short",
    question: "45 students stand in rows of 9. How many rows are there?",
    answer: "5 rows", accept: ["5"],
    hints: [
      "The array is being counted by its rows: total / in-each = rows.",
      "Subtract 9 repeatedly: 45 -> 36 -> 27 -> 18 -> 9 -> 0. Tally as you go.",
      "Count the subtractions for the number of rows.",
    ],
  },
  {
    n: 7, type: "short",
    question: "An array has 8 rows of 3 tiles. Find the product. Then find 24 / 8 using the same array.",
    answer: "24; 3", accept: ["24 and 3", "24, 3"],
    hints: [
      "Product first: rows x in-each.",
      "For the quotient, keep the same array: the total and the rows are known - the unknown is the in-each number.",
      "Read it off the turned array, then check: 8 x 3 = 24.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa finds 18 / 6 by repeated subtraction. She writes 18 -> 12 -> 6 and says: \"Two subtractions, so 18 / 6 = 2.\" Find Rosa's mistake and give the correct quotient.",
    answer: "3", accept: ["Rosa stopped at 6, one group too early - repeated subtraction must run until 0. One more subtraction: 6 -> 0. Three subtractions in all, so 18 / 6 = 3."],
    hints: [
      "Look at where Rosa's chain ends. Has everything been taken away?",
      "A leftover of 6 is a whole group of 6 still sitting there - it must be subtracted too.",
      "Complete the chain to 0 and recount the subtractions.",
    ],
    wrongFeedback:
      "The chain ends at 0, not at the group size. If a 6 is still standing, a whole group is still uncounted - subtract it. Count your tallies only when nothing is left.",
  },
  {
    n: 9, type: "short",
    question: "A gardener plants 54 seeds in rows of 9. How many rows does she plant?",
    answer: "6 rows", accept: ["6"],
    hints: [
      "Total / in-each = rows. Choose your tool: repeated subtraction or the multiplication question 9 x ? = 54.",
      "Subtract by 9s and tally, or count by 9s to 54.",
      "State the rows, then check by multiplying back.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use one array to answer all three: 5 x 8 = ___; 40 / 5 = ___; 40 / 8 = ___",
    answer: "40; 8; 5", accept: ["40, 8, 5", "40 and 8 and 5"],
    hints: [
      "Build the product first: 5 rows, 8 in each.",
      "For 40 / 5, the rows are known (5) and the in-each is asked. For 40 / 8, it flips. Keep the same picture for both.",
      "Read both quotients off the one array and verify: 5 x 8 rebuilds 40.",
    ],
  },
];

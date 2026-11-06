// Lesson G3U04 L5 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U04L5_GOAL =
  "I can use an array to show a product and its quotients. I can divide by subtracting the same number over and over - and count the subtractions.";

export const G3U04L5_VOCAB = [
  { term: "Array", def: "objects arranged in rows and columns, like tiles on a floor. An array shows multiplication at a glance." },
  { term: "Row", def: "a line of objects going across the array. The number of rows is one factor." },
  { term: "Column", def: "a line of objects going down the array. Count down one column and you get the number of rows — so a 4-row array with 6 in each row has 6 columns of 4." },
  { term: "Repeated subtraction", def: "taking away the same amount again and again until nothing is left. The number of take-aways is the quotient." },
];

export const G3U04L5_TEACHING = {
  workedExample:
    "An array has 4 rows with 6 tiles in each row. Step 1 (product): rows x in-each = 4 x 6 = 24 tiles. Step 2 (the same array gives both quotients): divide by the rows — 24 / 4 = 6 in each row; divide by the row size — 24 / 6 = 4 rows. Step 3 (repeated subtraction says the same thing): 24 - 6 - 6 - 6 - 6 = 0 is four subtractions, so 24 / 6 = 4.",
  selfExplanation: {
    prompt: "One array can show both 24 / 6 and 24 / 4 because...",
    choices: [
      "Rows and columns are both there at once — dividing by one counts the other.",
      "Arrays work for every operation",
    ],
    answer: "Rows and columns are both there at once — dividing by one counts the other.",
  },
  paired: "An array of 5 rows of 7: 5 x 7 = 35 (and 35 / 5 = 7, 35 / 7 = 5)",
  faded:
    "\"An array of 3 rows of 9: 3 x 9 = ___ and 27 / 3 = ___\" -> 27; 9",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 4, cols: 6, turnWith: { rows: 6, cols: 4 }, caption: "4 rows of 6 = 24. Turn it: 6 rows of 4 = 24. The quotients live here too: 24 ÷ 6 = 4 and 24 ÷ 4 = 6." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 5, cols: 7, caption: "5 × 7 = 35 — and 35 ÷ 5 = 7, 35 ÷ 7 = 5." } satisfies VisualSpec,
  },
};

export const G3U04L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An array has 6 rows with 4 tiles in each row. Write the multiplication and find the product.",
    answer: "6 x 4 = 24", accept: ["24"],
    hints: [
      "Rows are one factor; tiles per row are the other. Which is which here?",
      "Count row by row if needed: 4, 8, 12, 16, 20, 24 - one running total per row.",
      "The final total is the product.",
    ],
    wrongFeedback:
      "Rows give one factor and tiles in each row give the other: 6 x 4. Count the running totals row by row — 4, 8, 12, 16, 20, 24 — and the last total is the product.",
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
    wrongFeedback:
      "Count the take-aways, not the numbers you land on. The chain 20 -> 15 -> 10 -> 5 -> 0 has four jumps — four subtractions — so 20 / 5 = 4.",
  },
  {
    n: 3, type: "mc",
    question: "An array has 4 rows of 7 tiles. Which division does the array show?",
    choices: ["28 / 4 = 7", "28 / 7 = 28", "7 / 4 = 28", "28 x 4 = 7"], answer: "28 / 4 = 7",
    hints: [
      "First find the array's total. A division must start from that total.",
      "Options B and C fail the rebuild test (does the answer multiply back?); option D is not a division at all.",
      "Total / rows = in-each: match it.",
    ],
    wrongFeedback:
      "A division from an array starts from the array's total, 28. '28 / 7 = 28' and '7 / 4 = 28' fail the rebuild test — their answers do not multiply back to 28. 28 / 4 = 7 rebuilds: 4 x 7 = 28.",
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
    wrongFeedback:
      "Keep subtracting until nothing is left, and tally every jump: 28 -> 24 -> 20 -> 16 -> 12 -> 8 -> 4 -> 0 is seven take-aways. Stopping at a landing number instead of 0 leaves a whole group uncounted.",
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
    wrongFeedback:
      "Rows = 6, in each row = 7: 6 x 7. Count the row totals — 7, 14, 21, 28, 35, 42. All six rows must be counted; five rows (35) is one row short.",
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
    wrongFeedback:
      "The answer counts rows: total / in-each. Subtract 9s and tally each jump: 45 -> 36 -> 27 -> 18 -> 9 -> 0 — five subtractions, so 5 rows.",
  },
  {
    n: 7, type: "short",
    question: "An array has 8 rows of 3 tiles. Find the product. Then find 24 / 8 using the same array.",
    answer: "24; 3", accept: ["24 and 3", "24, 3"],
    visual: { kind: "array", layout: "grid", rows: 8, cols: 3, caption: "8 rows of 3 = 24. The same array answers 24 ÷ 8 = 3." },
    hints: [
      "Product first: rows x in-each.",
      "For the quotient, keep the same array: the total and the rows are known - the unknown is the in-each number.",
      "Read it off the turned array, then check: 8 x 3 = 24.",
    ],
    wrongFeedback:
      "The product comes first: 8 x 3 = 24. Then stay with the same array: 24 tiles shared among 8 rows means 3 in each row, so 24 / 8 = 3. The second answer is read off the array — it is not a fresh computation.",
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
    wrongFeedback:
      "Rows are what is asked: 54 / 9. Count by 9s to 54 — six counts — so she plants 6 rows. Check by multiplying back: 6 x 9 = 54.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use one array to answer all three: 5 x 8 = ___; 40 / 5 = ___; 40 / 8 = ___",
    answer: "40; 8; 5", accept: ["40, 8, 5", "40 and 8 and 5", "40;8;5", "40,8,5"],
    visual: { kind: "array", layout: "grid", rows: 5, cols: 8, caption: "One array, three answers: 5 × 8 = 40; 40 ÷ 5 = 8; 40 ÷ 8 = 5." },
    hints: [
      "Build the product first: 5 rows, 8 in each.",
      "For 40 / 5, the rows are known (5) and the in-each is asked. For 40 / 8, it flips. Keep the same picture for both.",
      "Read both quotients off the one array and verify: 5 x 8 rebuilds 40.",
    ],
    wrongFeedback:
      "One array answers all three because its rows and columns are both there at once. 5 rows of 8 give 40; dividing 40 by the 5 rows counts the 8 in each row; dividing by the 8 in each row counts the 5 rows.",
  },
];

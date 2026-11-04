// Lesson G3U02 L1 - transcribed from curriculum/content/G3U02-money.md
import type { PracticeItem } from "../u04";

export const G3U02L1_GOAL =
  "I can count a collection of nickels, dimes and quarters, say the total in cents, and write it with the cent sign.";

export const G3U02L1_VOCAB = [
  { term: "Nickel", def: "the coin worth 5 cents. Count nickels by 5s." },
  { term: "Dime", def: "the coin worth 10 cents. Count dimes by 10s." },
  { term: "Quarter", def: "the coin worth 25 cents. Count quarters by 25s: 25, 50, 75, 100." },
  { term: "Cent (¢)", def: "the unit for counting coins; the cent sign is written after the number, like this: 45¢." },
];

export const G3U02L1_TEACHING = {
  workedExample:
    "Count 3 quarters, 2 dimes and 1 nickel. Step 1 (quarters by 25s): 25, 50, 75. Step 2 (dimes by 10s, keep going): 85, 95. Step 3 (nickels by 5s, keep going): 100. The total is 100¢. Counting biggest first means the skip counting stays easy — the runs get smaller as the coins get smaller.",
  selfExplanation: {
    prompt: "We count the quarters before the nickels because...",
    choices: [
      "Big coins first keeps the counting in big, easy jumps, then small ones",
      "Quarters are shinier",
    ],
    answer: "Big coins first keeps the counting in big, easy jumps, then small ones",
  },
  paired: "Count 2 quarters and 3 dimes -> 80¢ (25, 50, then 60, 70, 80)",
  faded:
    "\"4 dimes and 2 nickels: 10, 20, 30, 40, then 45, ___\" -> 50¢",
};

export const G3U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many cents are 4 dimes worth?",
    answer: "40¢", accept: ["40 cents", "40"],
    hints: [
      "What is one dime worth? Count by that jump, four times.",
      "Dimes count by 10s: 10, 20, 30, ...",
      "Finish the run of four 10s and write the total with the cent sign after it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "How many cents are 2 quarters worth?",
    answer: "50¢", accept: ["50 cents", "50"],
    hints: [
      "What is one quarter worth?",
      "Quarters count by 25s: 25, ...",
      "Say the second number in the 25s run and write it with ¢.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which collection is worth 65¢?",
    choices: ["2 quarters and 1 dime", "1 quarter and 4 dimes", "3 quarters", "5 dimes and 1 nickel"], answer: "1 quarter and 4 dimes",
    hints: [
      "Count each collection biggest first — which totals do you get?",
      "A: 50 + 10. B: 25 + 40. C: 75. D: 50 + 5.",
      "Match the collection whose run lands exactly on 65.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Count: 3 quarters and 2 nickels. How many cents is that?",
    answer: "85¢", accept: ["85 cents", "85"],
    hints: [
      "Start with the biggest coins: count the quarters by 25s.",
      "25, 50, 75. Now keep going with the nickels by 5s.",
      "Two more jumps of 5 from 75 — write where you land, with ¢.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Jay has 2 quarters and 3 dimes in his piggy bank. How many cents does Jay have?",
    answer: "80¢", accept: ["80 cents", "80"],
    hints: [
      "Count the quarters first — where does that run stop?",
      "25, 50. Now add the dimes by 10s, three jumps.",
      "Write the landing number with the cent sign.",
    ],
  },
  {
    n: 6, type: "short",
    question: "How many nickels make 35¢?",
    answer: "7 nickels", accept: ["7"],
    hints: [
      "Nickels count by 5s. Count up by 5s until you reach 35, and keep track of your jumps.",
      "5, 10, 15, 20, 25, 30, 35 — count the numbers you said.",
      "The number of jumps is the number of nickels.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which collection is worth the most?",
    choices: ["3 quarters", "7 dimes", "2 quarters and 2 dimes", "13 nickels"], answer: "3 quarters",
    hints: [
      "Total each collection before you choose — no guessing.",
      "A: 75. B: 70. C: 50 + 20 = 70. D: 13 x 5 = 65.",
      "Pick the letter of the biggest total.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam wrote: \"1 quarter + 2 dimes = 35¢.\" Find Sam's mistake and give the correct total.",
    answer: "45¢", accept: ["45 cents", "45", "Sam counted the quarter and only ONE dime: 25 + 10 = 35. The second dime was left out. The correct total is 25 + 10 + 10 = 45¢."],
    hints: [
      "Count the collection yourself, biggest first, one coin at a time. How many coins are there, and did Sam's counting touch each one?",
      "Sam's 35 is exactly a quarter plus a single dime — one dime is missing from his run.",
      "Redo the full run: 25, 35, 45 — and write the correct total with ¢.",
    ],
    wrongFeedback:
      "Touch each coin as you count it. Sam's run stopped at 35 because one dime never got counted — three coins need three jumps.",
  },
  {
    n: 9, type: "short",
    question: "A gum ball costs 60¢. Rosa pays with 2 quarters and 1 dime. How many cents did she pay, and is it the exact amount?",
    answer: "60¢ — yes, it is the exact amount", accept: ["60¢", "60 cents - yes, exact", "60¢, exact"],
    hints: [
      "Count what Rosa paid, quarters first.",
      "25, 50, then one jump of 10.",
      "Compare your total with the price: equal means exact.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Count this collection and write the total with the cent sign: 3 quarters, 3 dimes and 2 nickels.",
    answer: "115¢", accept: ["115 cents", "115"],
    hints: [
      "Sort the counting into three runs: quarters by 25s, then dimes by 10s, then nickels by 5s.",
      "Quarters land on 75; dimes take it to 105; nickels finish the run.",
      "Two jumps of 5 from 105 — write the final total with ¢ after it.",
    ],
  },
];

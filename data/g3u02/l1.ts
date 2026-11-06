// Lesson G3U02 L1 - transcribed from curriculum/content/G3U02-money.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Nickels are worth more, so they must be counted first",
    ],
    answer: "Big coins first keeps the counting in big, easy jumps, then small ones",
  },
  paired: "Count 2 quarters and 3 dimes -> 80¢ (25, 50, then 60, 70, 80)",
  faded:
    "\"4 dimes and 2 nickels: 10, 20, 30, 40, then 45, ___\" -> 50¢",
  visuals: {
    workedExample: {
      kind: "moneySet",
      groups: [
        { kind: "quarter", count: 3 },
        { kind: "dime", count: 2 },
        { kind: "nickel", count: 1 },
      ],
      showCountUp: true,
      caption:
        "Count biggest first: quarters by 25s — 25, 50, 75 — then dimes by 10s: 85, 95 — then the nickel by 5s: 100. The total is 100¢.",
    } satisfies VisualSpec,
    paired: {
      kind: "moneySet",
      groups: [
        { kind: "quarter", count: 2 },
        { kind: "dime", count: 3 },
      ],
      caption: "Count biggest first: quarters by 25s — 25, 50 — then dimes by 10s: 60, 70, 80.",
    } satisfies VisualSpec,
  },
};

export const G3U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many cents are 4 dimes worth?",
    answer: "40¢", accept: ["40 cents", "40"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "dime", count: 4 }],
      caption: "4 dimes. Dimes say \"count by 10s\" — one count for each coin.",
    },
    hints: [
      "What is one dime worth? Count by that jump, four times.",
      "Dimes count by 10s: 10, 20, 30, ...",
      "Finish the run of four 10s and write the total with the cent sign after it.",
    ],
    wrongFeedback:
      "A dime is worth 10 cents, not 5. Count by 10s four times: 10, 20, 30, 40. Four dimes are 40¢.",
  },
  {
    n: 2, type: "short",
    question: "How many cents are 2 quarters worth?",
    answer: "50¢", accept: ["50 cents", "50"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "quarter", count: 2 }],
      caption: "2 quarters. Quarters say \"count by 25s.\"",
    },
    hints: [
      "What is one quarter worth?",
      "Quarters count by 25s: 25, ...",
      "Say the second number in the 25s run and write it with ¢.",
    ],
    wrongFeedback:
      "A quarter is worth 25 cents. Count by 25s: 25, 50. Two quarters are 50¢.",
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
    wrongFeedback:
      "Count each collection biggest first: 2 quarters and 1 dime = 60¢; 3 quarters = 75¢; 5 dimes and 1 nickel = 55¢. Only 1 quarter and 4 dimes land on 65¢: 25 + 40.",
  },
  {
    n: 4, type: "short",
    question: "Count: 3 quarters and 2 nickels. How many cents is that?",
    answer: "85¢", accept: ["85 cents", "85"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "quarter", count: 3 },
        { kind: "nickel", count: 2 },
      ],
      caption: "Count biggest first: quarters by 25s — 25, 50, 75 — then nickels by 5s: 80, 85.",
    },
    hints: [
      "Start with the biggest coins: count the quarters by 25s.",
      "25, 50, 75. Now keep going with the nickels by 5s.",
      "Two more jumps of 5 from 75 — write where you land, with ¢.",
    ],
    wrongFeedback:
      "Count the quarters first: 25, 50, 75. Then the nickels by 5s: 80, 85. The total is 85¢ — a landing of 80 or 90 means a nickel jump was missed or doubled.",
  },
  {
    n: 5, type: "short",
    question: "Jay has 1 quarter and 4 dimes in his piggy bank. How many cents does Jay have?",
    answer: "65¢", accept: ["65 cents", "65"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "quarter", count: 1 },
        { kind: "dime", count: 4 },
      ],
      caption: "Jay's coins, biggest first: 1 quarter, then 4 dimes.",
    },
    hints: [
      "Count the quarter first — where does that run stop?",
      "25. Now add the dimes by 10s, four jumps.",
      "Write the landing number with the cent sign.",
    ],
    wrongFeedback:
      "Start with the quarter: 25. Then count the dimes by 10s: 35, 45, 55, 65. Jay has 65¢ — four dimes add 40, not 30.",
  },
  {
    n: 6, type: "short",
    question: "How many nickels make 35¢?",
    answer: "7 nickels", accept: ["7"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "nickel", count: 7 }],
      caption: "Nickels count by 5s. Count up by 5s and count your jumps — the number of jumps is the number of nickels.",
    },
    hints: [
      "Nickels count by 5s. Count up by 5s until you reach 35, and keep track of your jumps.",
      "5, 10, 15, 20, 25, 30, 35 — count the numbers you said.",
      "The number of jumps is the number of nickels.",
    ],
    wrongFeedback:
      "Count by 5s and count your jumps: 5, 10, 15, 20, 25, 30, 35 — that is seven jumps, so 7 nickels make 35¢.",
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
    wrongFeedback:
      "Total every collection: 3 quarters = 75¢, 7 dimes = 70¢, 2 quarters and 2 dimes = 70¢, 13 nickels = 65¢. The biggest total is 75¢.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam wrote: \"1 quarter + 2 dimes = 35¢.\" Find Sam's mistake and give the correct total.",
    answer: "45¢", accept: ["45 cents", "45", "Sam counted the quarter and only ONE dime: 25 + 10 = 35. The second dime was left out. The correct total is 25 + 10 + 10 = 45¢."],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "quarter", count: 1 },
        { kind: "dime", count: 2 },
      ],
      caption: "Count the collection coin by coin: 1 quarter and 2 dimes — three coins, three jumps. Sam's run touched only two of them.",
    },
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
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "quarter", count: 2 },
        { kind: "dime", count: 1 },
      ],
      caption: "Rosa pays with 2 quarters and 1 dime. Count what she paid, quarters first, and compare it with the 60¢ price.",
    },
    hints: [
      "Count what Rosa paid, quarters first.",
      "25, 50, then one jump of 10.",
      "Compare your total with the price: equal means exact.",
    ],
    wrongFeedback:
      "Count what Rosa paid: 25, 50, then 60. She paid 60¢, and the gum ball costs 60¢ — equal totals mean she paid the exact amount.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Count this collection and write the total with the cent sign: 3 quarters, 3 dimes and 2 nickels.",
    answer: "115¢", accept: ["115 cents", "115"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "quarter", count: 3 },
        { kind: "dime", count: 3 },
        { kind: "nickel", count: 2 },
      ],
      caption: "Count in three runs, biggest first: quarters by 25s, then dimes by 10s, then nickels by 5s.",
    },
    hints: [
      "Sort the counting into three runs: quarters by 25s, then dimes by 10s, then nickels by 5s.",
      "Quarters land on 75; dimes take it to 105; nickels finish the run.",
      "Two jumps of 5 from 105 — write the final total with ¢ after it.",
    ],
    wrongFeedback:
      "Stop and recount in runs: quarters 25, 50, 75; dimes take it to 105; nickels finish at 115. The total is 115¢.",
  },
];

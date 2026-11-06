// Lesson G3U02 L2 - transcribed from curriculum/content/G3U02-money.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U02L2_GOAL =
  "I can count loonies, toonies and bills, say the total in dollars, and write it the English way, with the dollar sign first.";

export const G3U02L2_VOCAB = [
  { term: "Loonie", def: "the $1 coin. It has a loon on it." },
  { term: "Toonie", def: "the $2 coin, with a silver rim and a gold centre." },
  { term: "Bill", def: "paper money. Canadian bills come in $5, $10, $20, $50 and $100." },
  { term: "Dollar sign ($)", def: "the symbol for dollars. In English it is written before the number: $8." },
];

export const G3U02L2_TEACHING = {
  workedExample:
    "Count 3 toonies and 2 loonies. Step 1 (toonies by 2s): 2, 4, 6. Step 2 (loonies by 1s, keep going): 7, 8. The total is $8 — English writes the dollar sign first.",
  selfExplanation: {
    prompt: "We count the toonies before the loonies because...",
    choices: [
      "Each toonie is worth more, so its big jumps come first — biggest first, as with cents.",
      "Loonies are worth $1 each, so they are easier to count first.",
    ],
    answer: "Each toonie is worth more, so its big jumps come first — biggest first, as with cents.",
  },
  paired: "Count 4 toonies and 1 loonie -> $9 (2, 4, 6, 8, then 9)",
  faded:
    "\"2 toonies and 3 loonies: 2, 4, then 5, 6, ___\" -> $7",
  visuals: {
    workedExample: {
      kind: "moneySet",
      groups: [
        { kind: "toonie", count: 3 },
        { kind: "loonie", count: 2 },
      ],
      showCountUp: true,
      caption: "Count biggest first: toonies by 2s — 2, 4, 6 — then loonies by 1s: 7, 8. The total is $8.",
    } satisfies VisualSpec,
    paired: {
      kind: "moneySet",
      groups: [
        { kind: "toonie", count: 4 },
        { kind: "loonie", count: 1 },
      ],
      caption: "4 toonies counted by 2s, then 1 loonie: 2, 4, 6, 8, then 9.",
    } satisfies VisualSpec,
  },
};

export const G3U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many dollars are 5 loonies worth?",
    answer: "$5", accept: ["5 dollars", "5"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "loonie", count: 5 }],
      caption: "5 loonies. Each loonie is worth $1 — count by 1s.",
    },
    hints: [
      "What is one loonie worth? Count by that jump, five times.",
      "Loonies count by 1s: 1, 2, 3, 4, ...",
      "Finish the run and write the total with $ before the number.",
    ],
    wrongFeedback:
      "A loonie is worth $1. Count by 1s five times: 1, 2, 3, 4, 5. Five loonies are $5.",
  },
  {
    n: 2, type: "short",
    question: "Count: 3 toonies and 1 loonie. How many dollars is that?",
    answer: "$7", accept: ["7 dollars", "7"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "toonie", count: 3 },
        { kind: "loonie", count: 1 },
      ],
      caption: "3 toonies and 1 loonie. Count the toonies by 2s first.",
    },
    hints: [
      "Start with the bigger coins: count the toonies by 2s.",
      "2, 4, 6. Now one jump of 1.",
      "Write the landing number with the dollar sign first.",
    ],
    wrongFeedback:
      "Count the toonies by 2s first: 2, 4, 6. Then one loonie: 7. The total is $7.",
  },
  {
    n: 3, type: "mc",
    question: "Which collection is worth $14?",
    choices: ["6 toonies and 1 loonie", "5 toonies and 4 loonies", "7 loonies", "4 toonies and 4 loonies"], answer: "5 toonies and 4 loonies",
    hints: [
      "Total each collection — toonies by 2s first, then loonies.",
      "A: 12 + 1. B: 10 + 4. C: 7. D: 8 + 4.",
      "Match the collection whose total lands exactly on 14.",
    ],
    wrongFeedback:
      "Total each collection: 6 toonies and 1 loonie = $13; 7 loonies = $7; 4 toonies and 4 loonies = $12. Only 5 toonies and 4 loonies make $14: 10 + 4.",
  },
  {
    n: 4, type: "short",
    question: "Count: one $20 bill and one $5 bill. How many dollars is that?",
    answer: "$25", accept: ["25 dollars", "25"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "bill20", count: 1 },
        { kind: "bill5", count: 1 },
      ],
      caption: "Count biggest first: the $20 bill, then one jump of $5.",
    },
    hints: [
      "Start with the bigger bill and count on.",
      "Start at 20; one jump of 5.",
      "Write the total with $ first.",
    ],
    wrongFeedback:
      "Start with the bigger bill: 20, then one jump of 5 lands on 25. The total is $25.",
  },
  {
    n: 5, type: "short",
    question: "Ben has 3 toonies and 2 loonies. How many dollars does Ben have?",
    answer: "$8", accept: ["8 dollars", "8"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "toonie", count: 3 },
        { kind: "loonie", count: 2 },
      ],
      caption: "Ben's coins: 3 toonies first, then 2 loonies one at a time.",
    },
    hints: [
      "Count Ben's toonies by 2s first.",
      "2, 4, 6. Now add the loonies one at a time.",
      "Two jumps of 1 from 6 — write the total with $.",
    ],
    wrongFeedback:
      "Count the toonies by 2s: 2, 4, 6. Then the loonies one at a time: 7, 8. Ben has $8.",
  },
  {
    n: 6, type: "short",
    question: "Count: two $20 bills and one $10 bill. How many dollars is that?",
    answer: "$50", accept: ["50 dollars", "50"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "bill20", count: 2 },
        { kind: "bill10", count: 1 },
      ],
      caption: "Run the big bills first: 20, 40 — then one jump of 10.",
    },
    hints: [
      "Biggest first: run the two $20 bills.",
      "20, 40. Now one jump of 10.",
      "Write the landing total with $ first.",
    ],
    wrongFeedback:
      "Run the big bills first: 20, 40. Then one jump of 10: 50. The total is $50.",
  },
  {
    n: 7, type: "mc",
    question: "Which collection is worth the most?",
    choices: ["8 toonies", "One $10 bill and 3 loonies", "15 loonies", "One $20 bill"], answer: "One $20 bill",
    hints: [
      "Total each collection before choosing.",
      "A: 8 x 2 = 16. B: 10 + 3 = 13. C: 15. D: 20.",
      "Pick the letter of the biggest total.",
    ],
    wrongFeedback:
      "Total each collection: 8 toonies = $16; one $10 bill and 3 loonies = $13; 15 loonies = $15. One $20 bill is worth the most: $20.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai wrote: \"3 toonies = $3.\" Find Kai's mistake and give the correct total.",
    answer: "$6", accept: ["6 dollars", "6", "Kai counted each toonie as $1, but a toonie is worth $2. Counted by 2s: 2, 4, 6 — the correct total is $6."],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "toonie", count: 3 }],
      caption: "3 toonies. Kai counted coins — three coins. Count the VALUE instead: each toonie is worth $2, so count by 2s.",
    },
    hints: [
      "What is ONE toonie worth? Say it before you count.",
      "Kai's answer counts coins (three coins -> $3) instead of values. Count the value run: 2, 4, ...",
      "Finish the run of three 2s and write the total with $ first.",
    ],
    wrongFeedback:
      "Three coins is not $3. A toonie is worth $2 — count the VALUE by 2s: 2, 4, 6. Three toonies are $6.",
  },
  {
    n: 9, type: "short",
    question: "A book costs $18. Ana pays with one $10 bill, one $5 bill and 3 loonies. Did she pay the exact amount?",
    answer: "Yes — she paid exactly $18", accept: ["Yes, exactly $18", "Yes - she paid exactly $18"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "bill10", count: 1 },
        { kind: "bill5", count: 1 },
        { kind: "loonie", count: 3 },
      ],
      caption: "Ana's money, biggest first: the $10 bill, the $5 bill, then the loonies one at a time. Compare her total with the $18 price.",
    },
    hints: [
      "Total what Ana paid, bills first, then loonies.",
      "10, 15, then 16, 17, 18.",
      "Compare her total with the price: equal means exact.",
    ],
    wrongFeedback:
      "Total what Ana paid: 10, 15, then 16, 17, 18. She paid $18, and the book costs $18 — yes, she paid the exact amount.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Count this collection and write the total the English way: two $20 bills, one $5 bill, 2 toonies and 1 loonie.",
    answer: "$50", accept: ["50 dollars", "50"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "bill20", count: 2 },
        { kind: "bill5", count: 1 },
        { kind: "toonie", count: 2 },
        { kind: "loonie", count: 1 },
      ],
      caption: "Count in runs, biggest first: the two $20 bills and the $5 bill, then the toonies by 2s, then the loonie.",
    },
    hints: [
      "Count in three runs: bills biggest first, then toonies by 2s, then the loonie.",
      "Bills: 20, 40, 45. Toonies: 47, 49.",
      "One last jump of 1 — write the final total with $ before the number.",
    ],
    wrongFeedback:
      "Stop and recount in runs: bills 20, 40, 45; toonies 47, 49; the loonie finishes at 50. The total is $50.",
  },
];

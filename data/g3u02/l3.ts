// Lesson G3U02 L3 - transcribed from curriculum/content/G3U02-money.md
import type { PracticeItem } from "../u04";

export const G3U02L3_GOAL =
  "I can write money amounts with the dollar sign and the cent sign the English way and the French way, and I can count a mixed collection and say its value in dollars and cents.";

export const G3U02L3_VOCAB = [
  { term: "Dollar sign ($)", def: "in English it goes BEFORE the amount ($5); in French it goes AFTER the amount, with a space (5 $)." },
  { term: "Cent sign (¢)", def: "it goes AFTER the amount in English and in French: 45¢." },
  { term: "English notation", def: "how money is written in English: $ first for dollars, ¢ after for cents." },
  { term: "French notation", def: "how money is written in French: the amount first, then the sign — 5 $ for dollars, ¢ after for cents too." },
];

export const G3U02L3_TEACHING = {
  workedExample:
    "Write five dollars both ways. Step 1 (English): the dollar sign goes to the LEFT of the value: $5. Step 2 (French): the dollar sign goes to the RIGHT of the value, with a space: 5 $. Step 3 (cents behave differently): forty-five cents is 45¢ in English AND in French — the cent sign stays on the right in both languages. Say it plainly: for dollars, the sign switches sides between English and French. For cents, it never moves.",
  selfExplanation: {
    prompt: "Which one is written the French way?",
    choices: [
      "$7",
      "7 $",
    ],
    answer: "7 $",
  },
  paired: "Write 12 dollars the French way -> 12 $",
  faded:
    "\"Nine dollars the English way is written ___\" -> $9",
};

export const G3U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 8 dollars the French way.",
    answer: "8 $", accept: ["8$"],
    hints: [
      "In French, where does the dollar sign go — before the amount or after it?",
      "After, with a space: the amount comes first.",
      "Write the 8, a space, then the sign.",
    ],
    wrongFeedback:
      "French writes the amount first and the dollar sign after it, with a space: 8 $. Writing $8 is the English way.",
  },
  {
    n: 2, type: "short",
    question: "Write 30 cents using the cent sign.",
    answer: "30¢", accept: ["30 cents", "30"],
    hints: [
      "The cent sign goes on which side of the number, in English and in French?",
      "After the number — in both languages.",
      "Write the number, then tuck the ¢ right after it.",
    ],
    wrongFeedback:
      "The cent sign always goes AFTER the amount, in English and in French: 30¢. It never switches sides the way the dollar sign does.",
  },
  {
    n: 3, type: "mc",
    question: "Which one is written the English way for nine dollars?",
    choices: ["9 $", "$9", "9¢", "¢9"], answer: "$9",
    hints: [
      "English dollars: where does the $ sit? And which options even use the dollar sign for dollars?",
      "A is the French position. C and D use the cent sign — wrong unit for dollars, and D puts it first, which never happens.",
      "Choose the option with $ before the amount.",
    ],
    wrongFeedback:
      "English dollars put the $ BEFORE the amount: $9. '9 $' is the French way, and the options with ¢ use the wrong sign for dollars.",
  },
  {
    n: 4, type: "short",
    question: "A collection has one $5 bill and 2 dimes. Write its value as dollars and cents.",
    answer: "5 dollars and 20 cents", accept: ["5 dollars and 20¢", "$5 and 20 cents"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "bill5", count: 1 },
        { kind: "dime", count: 2 },
      ],
      caption: "Split the collection: the $5 bill makes the dollars part; the 2 dimes make the cents part — count them by 10s.",
    },
    hints: [
      "Split the collection: what goes in the dollars part? What goes in the cents part?",
      "Dollars part: the $5 bill. Cents part: 2 dimes counted by 10s.",
      "Say the two parts together: \"___ dollars and ___ cents.\"",
    ],
    wrongFeedback:
      "Split the collection: the bill makes the dollars part, 5. The dimes make the cents part: 10, 20. The value is 5 dollars and 20 cents.",
  },
  {
    n: 5, type: "short",
    question: "Léa buys a sticker for 75¢. She pays with 3 quarters. Did she pay the exact amount?",
    answer: "Yes — 3 quarters are exactly 75¢", accept: ["Yes, exactly 75¢", "Yes - 3 quarters are exactly 75¢"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "quarter", count: 3 }],
      caption: "Léa pays with 3 quarters. Count them by 25s and compare with the 75¢ price.",
    },
    hints: [
      "Count what Léa paid, by 25s.",
      "25, 50, 75.",
      "Compare her total with the price: equal means exact.",
    ],
    wrongFeedback:
      "Count by 25s: 25, 50, 75. Léa paid 75¢, and the sticker costs 75¢ — yes, she paid the exact amount.",
  },
  {
    n: 6, type: "short",
    question: "Write 60 cents the French way.",
    answer: "60¢", accept: ["60 cents", "60"],
    hints: [
      "Does the cent sign move when the language changes to French?",
      "No — ¢ stays after the amount in French too. Only the dollar sign switches sides.",
      "Write the number with ¢ after it, the same as English.",
    ],
    wrongFeedback:
      "The cent sign does not move in French — only the dollar sign switches sides. Sixty cents is 60¢ in both languages.",
  },
  {
    n: 7, type: "mc",
    question: "Which collection is worth 1 dollar and 50 cents?",
    choices: ["1 loonie and 2 quarters", "1 toonie and 1 quarter", "2 loonies", "4 quarters and 1 dime"], answer: "1 loonie and 2 quarters",
    hints: [
      "Split each collection into a dollars part and a cents part.",
      "A: $1 and 50¢. B: $2 and 25¢. C: $2 and 0¢. D: $1 (four quarters) and 10¢.",
      "Match the collection whose two parts are 1 dollar and 50 cents.",
    ],
    wrongFeedback:
      "Split each collection: 1 loonie and 2 quarters = 1 dollar and 50 cents. A toonie already makes the dollars part 2, and 4 quarters make a whole dollar by themselves.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom wrote 7 dollars the French way as $7. Find Tom's mistake and write it correctly.",
    answer: "7 $", accept: ["7$", "$7 is the ENGLISH way. In French the dollar sign goes AFTER the amount: 7 $."],
    hints: [
      "Tom used one of the two notations — which language puts $ first?",
      "English puts $ first; French saves the sign for last, with a space.",
      "Rewrite Tom's amount with the amount first and the sign after it.",
    ],
    wrongFeedback:
      "$7 is English. French writes the amount first: 7 $. The dollar sign switches sides when the language does.",
  },
  {
    n: 9, type: "short",
    question: "Noah has one $10 bill, 1 toonie and 3 dimes. Write the value of his money as dollars and cents.",
    answer: "12 dollars and 30 cents", accept: ["12 dollars and 30¢", "$12 and 30 cents"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "bill10", count: 1 },
        { kind: "toonie", count: 1 },
        { kind: "dime", count: 3 },
      ],
      caption: "Noah's money, split in two parts: the bill and the toonie make the dollars part; the 3 dimes make the cents part.",
    },
    hints: [
      "Split Noah's money: dollars part first (the bill and the toonie), then the cents part.",
      "Dollars: 10 + 2 = 12. Cents: 3 dimes by 10s = 30.",
      "Say the two parts together.",
    ],
    wrongFeedback:
      "Split Noah's money: the dollars are 10 + 2 = 12; the cents are 3 dimes counted by 10s = 30. The value is 12 dollars and 30 cents.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Count this mixed collection and write its value as dollars and cents: one $20 bill, 2 loonies, 1 quarter and 3 nickels.",
    answer: "22 dollars and 40 cents", accept: ["22 dollars and 40¢", "$22 and 40 cents", "$22.40", "22 dollars 40 cents"],
    visual: {
      kind: "moneySet",
      groups: [
        { kind: "bill20", count: 1 },
        { kind: "loonie", count: 2 },
        { kind: "quarter", count: 1 },
        { kind: "nickel", count: 3 },
      ],
      caption: "Split the collection in two parts: the bill and the loonies make the dollars part; the quarter and the nickels make the cents part.",
    },
    hints: [
      "Split it: which pieces make the dollars part, and which make the cents part?",
      "Dollars: 20 + 1 + 1 = 22. Cents: the quarter, then the nickels by 5s: 25, 30, 35, 40.",
      "Say the two parts together: \"___ dollars and ___ cents.\"",
    ],
    wrongFeedback:
      "Stop and split the collection: the dollars are 20 + 1 + 1 = 22. The cents are the quarter, then the nickels: 25, 30, 35, 40. The value is 22 dollars and 40 cents.",
  },
];

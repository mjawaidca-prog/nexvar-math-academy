// Lesson G2U02 L3 - transcribed from curriculum/content/G2U02-skip-counting-money.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U02L3_GOAL =
  "I can find the value of a group of coins or bills that are all the same kind, by skip counting.";

export const G2U02L3_VOCAB = [
  { term: "Dime", def: "a coin worth 10 cents, written 10¢. Dimes are counted by 10s." },
  { term: "Quarter", def: "a coin worth 25 cents, written 25¢. Quarters are counted by 25s." },
  { term: "Loonie", def: "a coin worth 1 dollar, written $1. A toonie is worth $2." },
  { term: "Value", def: "how much a group of coins or bills is worth altogether." },
];

export const G2U02L3_TEACHING = {
  workedExample:
    "Find the value of 4 dimes. Step 1 (name the coin's value): one dime is worth 10¢, so we count by 10s. Step 2 (touch and count): one count per coin - 10, 20, 30, 40. Step 3 (state the value): 4 dimes are worth 40¢. Say it plainly: the coin tells the step. Dimes say \"count by 10s\"; quarters say \"count by 25s.\"",
  selfExplanation: {
    prompt: "To find the value of 3 quarters, I count by 25s because...",
    choices: [
      "Each quarter is worth 25¢, so each coin adds 25 to the count",
      "Coins are counted by how many coins there are, so 3 coins count by 1s",
      "3 coins are always counted by 25s",
    ],
    answer: "Each quarter is worth 25¢, so each coin adds 25 to the count",
  },
  paired: "Find the value of 5 dimes -> 50¢ (count by 10s: 10, 20, 30, 40, 50)",
  faded:
    "\"3 quarters counted by 25s: 25, 50, ___ - the value is ___\" -> 75¢",
  visuals: {
    workedExample: {
      kind: "moneySet",
      groups: [{ kind: "dime", count: 4 }],
      showCountUp: true,
      caption: "One dime is worth 10¢, so count by 10s — one count for each coin: 10, 20, 30, 40. 4 dimes are worth 40¢.",
    } satisfies VisualSpec,
    paired: {
      kind: "moneySet",
      groups: [{ kind: "dime", count: 5 }],
      showCountUp: true,
      caption: "5 dimes, counted by 10s: 10, 20, 30, 40, 50 — 50¢.",
    } satisfies VisualSpec,
  },
};

export const G2U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the value of 6 dimes. Count by 10s.",
    answer: "60¢", accept: ["60 cents", "60"],
    hints: [
      "What is one dime worth? That number is your step.",
      "Touch each dime as you count: 10, 20, 30 - one count per dime, six dimes in all.",
      "Keep counting to the 6th dime: after 40 comes 50, then one more count - say the value.",
    ],
    wrongFeedback: "The coin tells the step: a dime is worth 10¢, so count by 10s, one count per dime: 10, 20, 30, 40, 50, 60. 6 dimes are worth 60¢.",
  },
  {
    n: 2, type: "short",
    question: "Find the value of 3 quarters. Count by 25s.",
    answer: "75¢", accept: ["75 cents", "75"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "quarter", count: 3 }],
      caption: "3 quarters. Quarters say \"count by 25s.\"",
    },
    hints: [
      "What is one quarter worth? That is your step.",
      "March the endings loop: 25, 50, and one more landing for the 3rd quarter.",
      "50 + 25 gives the third landing - say the value.",
    ],
    wrongFeedback: "A quarter is worth 25¢, so count by 25s: 25, 50, 75. 3 quarters are worth 75¢.",
  },
  {
    n: 3, type: "mc",
    question: "What is the value of 4 dimes?",
    choices: ["4¢", "14¢", "40¢", "400¢"], answer: "40¢",
    hints: [
      "Do we count coins, or do we count what each coin is worth?",
      "Count by 10s, one count per dime: 10, 20, 30, and one more.",
      "The 4th count lands on the value - choose it.",
    ],
    wrongFeedback: "Count what each coin is worth, not the coins: dimes count by 10s - 10, 20, 30, 40. 4 dimes are worth 40¢.",
  },
  {
    n: 4, type: "short",
    question: "Find the value of 6 loonies.",
    answer: "$6", accept: ["6 dollars", "6"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "loonie", count: 6 }],
      caption: "6 loonies. Each loonie is worth $1.",
    },
    hints: [
      "One loonie is worth how many dollars? Loonies are counted in dollars.",
      "Count by 1s in dollars, one count per loonie: $1, $2, $3 - six loonies in all.",
      "Keep counting to the 6th loonie and say the value in dollars.",
    ],
    wrongFeedback: "A loonie is worth $1, so count by 1s in dollars, one count per loonie: $1, $2, $3, $4, $5, $6. 6 loonies are worth $6.",
  },
  {
    n: 5, type: "short",
    question: "Ben has 4 quarters in his piggy bank. How much money is in the bank?",
    answer: "100¢", accept: ["100 cents", "$1", "1 dollar"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "quarter", count: 4 }],
      caption: "Ben's 4 quarters. Count them by 25s.",
    },
    hints: [
      "Quarters are counted by which step?",
      "Count one landing per quarter: 25, 50, 75 - one quarter is still uncounted.",
      "Add the 4th landing: 75 + 25 - say the total.",
    ],
    wrongFeedback: "Quarters count by 25s: 25, 50, 75, and one more landing for the 4th quarter: 100. The bank holds 100¢.",
  },
  {
    n: 6, type: "short",
    question: "Find the value of 5 toonies. Count by 2s in dollars.",
    answer: "$10", accept: ["10 dollars", "10"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "toonie", count: 5 }],
      caption: "5 toonies. Count by 2s in dollars.",
    },
    hints: [
      "What is one toonie worth, in dollars? That is your step.",
      "Count: $2, $4, $6 - one count per toonie, five toonies in all.",
      "Keep counting to the 5th toonie: after $6 comes $8, then one more - say the value.",
    ],
    wrongFeedback: "A toonie is worth $2, so count by 2s in dollars: $2, $4, $6, $8, $10. 5 toonies are worth $10.",
  },
  {
    n: 7, type: "mc",
    question: "What is the value of 3 $10 bills?",
    choices: ["$3", "$13", "$30", "$300"], answer: "$30",
    visual: {
      kind: "moneySet",
      groups: [{ kind: "bill10", count: 3 }],
      caption: "3 ten-dollar bills. Count by 10s in dollars.",
    },
    hints: [
      "Bills are counted in dollars, and each bill is worth how much?",
      "Count by 10s in dollars, one count per bill: $10, $20, and one more.",
      "The 3rd count lands on the value - choose it.",
    ],
    wrongFeedback: "Each bill is worth $10, so count by 10s in dollars, one count per bill: $10, $20, $30. 3 bills are worth $30.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"3 dimes are worth 3¢, because there are 3 coins.\" Is Sam right? Give the correct value?",
    answer: "30¢", accept: ["Sam is wrong. Each dime is worth 10¢, so 3 dimes are worth 30¢. We count what each coin is worth, not how many coins there are.", "30 cents", "30", "No, 30¢", "No, 30 cents"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "dime", count: 3 }],
      caption: "Sam counted coins: 3 coins. But each dime is worth 10¢ — count the VALUE by 10s, not the coins by 1s.",
    },
    hints: [
      "What is one dime worth - 1¢ or 10¢?",
      "Count the dimes by their value: 10, 20, and one more landing. Sam counted the coins themselves: 1, 2, 3.",
      "Say the landing for the 3rd dime, then judge Sam's claim.",
    ],
    wrongFeedback:
      "Coins are not worth 1 each. Every coin carries its own value - a dime carries 10¢. Count the values: 10, 20, 30.",
  },
  {
    n: 9, type: "short",
    question: "Mia finds 8 dimes in a drawer. What is the value of the dimes?",
    answer: "80¢", accept: ["80 cents", "80"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "dime", count: 8 }],
      caption: "Mia's 8 dimes. Count by 10s to find their value.",
    },
    hints: [
      "Dimes set the step. What is the step?",
      "Count by 10s, one landing per dime: 10, 20, 30, 40, 50, 60, 70 - one dime is still uncounted.",
      "Add the 8th landing and say the value.",
    ],
    wrongFeedback: "Dimes count by 10s, one landing per dime: 10, 20, 30, 40, 50, 60, 70, 80. 8 dimes are worth 80¢.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count by 25s for 6 quarters: 25, 50, 75, 100, ___, ___. Write the last landing — that landing is the value.",
    answer: "150¢", accept: ["125, 150", "150 cents", "150"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "quarter", count: 6 }],
      caption: "6 quarters, counted by 25s: 25, 50, 75, 100, and two more counts to go.",
    },
    hints: [
      "The step is 25. March the endings loop: 25, 50, 75, 00, then the loop starts again.",
      "After 100 the endings are 25 and 50 again, in the 100s: 125, then 150.",
      "Add 25 to 100 for the 5th quarter, and 25 once more for the 6th - say both landings and the value.",
    ],
    wrongFeedback: "Count by 25s, one landing per quarter: 25, 50, 75, 100, 125, 150. Six quarters make 150¢.",
  },
];

// Lesson G3U03 L2 - transcribed from curriculum/content/G3U03-add-subtract.md
import type { PracticeItem } from "../u04";

export const G3U03L2_GOAL =
  "I can show regrouping with base-ten blocks: trading 10 ones for 1 ten, and 10 tens for 1 hundred. A trade never changes the value. It only moves it.";

export const G3U03L2_VOCAB = [
  { term: "Regroup", def: "to trade 10 of one place for 1 of the place beside it, so the blocks are easier to work with." },
  { term: "Trade", def: "the swap itself: 10 ones become 1 ten rod; 1 hundred flat becomes 10 ten rods. The value stays the same." },
  { term: "Base-ten blocks", def: "hundreds flats, tens rods and ones cubes. Each block is worth 10 of the block one size smaller." },
  { term: "Place value", def: "the value of a digit's place: in 458, the 5 sits in the tens place and is worth 50." },
];

export const G3U03L2_TEACHING = {
  workedExample:
    "278 + 156, with blocks. Ones: 8 cubes + 6 cubes = 14 cubes. Trade 10 cubes for 1 ten rod. Ones left: 4. Tens: 7 rods + 5 rods + the traded rod = 13 rods. Trade 10 rods for 1 hundred flat. Tens left: 3. Hundreds: 2 flats + 1 flat + the traded flat = 4 flats. Read the blocks: 434. Say it plainly: we never had more or fewer blocks' worth of value. We only repacked it.",
  selfExplanation: {
    prompt: "Trading 10 ones for 1 ten does not change the total because...",
    choices: [
      "10 ones and 1 ten are the same value in two packages",
      "A trade makes more blocks, so the total grows",
    ],
    answer: "10 ones and 1 ten are the same value in two packages",
  },
  paired: "389 + 247 with blocks: ones 9 + 7 = 16 -> trade, 6 left; tens 8 + 4 + 1 = 13 -> trade, 3 left; hundreds 3 + 2 + 1 -> 636",
  faded:
    "\"467 + 285: ones 7 + 5 = 12 -> trade, 2 left; tens 6 + 8 + 1 = 15 -> trade, 5 left; hundreds 4 + 2 + 1 = ___\" -> 7 (sum 752)",
};

export const G3U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "367 + 258 = ___ (show the trades)",
    answer: "625",
    hints: [
      "Start with the ones: 7 + 8. Is a trade needed?",
      "Ones trade leaves 5 and sends 1 rod to the tens; the tens then hold 12 and trade too.",
      "After both trades: ones 5, tens 2, hundreds 6 - read the number.",
    ],
    wrongFeedback:
      "Both places trade: ones 7 + 8 = 15, trade and 5 are left; tens 6 + 5 + 1 = 12, trade and 2 are left; hundreds 3 + 2 + 1 = 6. The blocks read 625. A trade repacks value — it never adds or removes any.",
  },
  {
    n: 2, type: "short",
    question: "432 - 157 = ___",
    answer: "275",
    hints: [
      "Look at the ones: 2 cannot give 7. Where does the first trade come from?",
      "After the ones trade, the tens hold only 2 rods and must give 5 - a second trade, from a flat.",
      "Subtract place by place from the traded blocks: 12 - 7, 12 - 5, 3 - 1.",
    ],
    wrongFeedback:
      "Trade before you subtract: ones 2 becomes 12 (12 - 7 = 5); the tens are then short, so trade a flat: 12 - 5 = 7; hundreds 3 - 1 = 2. The difference is 275. Never flip a column — trade instead.",
  },
  {
    n: 3, type: "mc",
    question: "478 + 356 = ___",
    choices: ["834", "724", "8134", "824"], answer: "834",
    hints: [
      "Two places overflow here. Which two?",
      "Option C glued the column results together; option A made no trades at all. Trades: ones 14 -> 4 and carry a rod; tens 13 -> 3 and carry a flat.",
      "Run both trades and read the blocks.",
    ],
    wrongFeedback:
      "Run both trades: ones 14, trade and 4 are left; tens 13, trade and 3 are left; hundreds 4 + 3 + 1 = 8. The sum is 834 — traded blocks are read as one number, never glued side by side.",
  },
  {
    n: 4, type: "short",
    question: "524 - 268 = ___",
    answer: "256",
    hints: [
      "The ones (4) cannot give 8. What trades, and in what order?",
      "Ones trade first (14 - 8 = 6). That leaves the tens short, so trade a flat next (11 - 6 = 5).",
      "Finish with the hundreds and add back to check: your answer + 268 must make 524.",
    ],
    wrongFeedback:
      "Ones first: 4 becomes 14 (14 - 8 = 6). The tens are then short, so trade a flat: 11 - 6 = 5. Hundreds: 4 - 2 = 2. The difference is 256. Check: 256 + 268 = 524.",
  },
  {
    n: 5, type: "short",
    question: "A farmer picked 386 apples on Monday. She picked 258 apples on Tuesday. How many apples did she pick in all?",
    answer: "644",
    hints: [
      "\"In all\" - add. Will any place trade?",
      "Ones 6 + 8 = 14 -> trade. Tens 8 + 5 + 1 = 14 -> trade again.",
      "Finish the hundreds with the traded flat included.",
    ],
    wrongFeedback:
      "Both places trade: ones 6 + 8 = 14, trade and 4 are left; tens 8 + 5 + 1 = 14, trade and 4 are left; hundreds 3 + 2 + 1 = 6. She picked 644 apples in all.",
  },
  {
    n: 6, type: "short",
    question: "There were 745 beads in a jar. Mia used 468 beads for a project. How many beads are left in the jar?",
    answer: "277",
    hints: [
      "Beads used leave the jar - subtract.",
      "Ones 5 -> trade -> 15 - 8 = 7. Tens 3 -> trade -> 13 - 6 = 7.",
      "Hundreds: 6 - 4 after the trade. Read the answer, then add it to 468 to check.",
    ],
    wrongFeedback:
      "Ones 5 becomes 15 (15 - 8 = 7). Tens 3 becomes 13 after a flat trade (13 - 6 = 7). Hundreds: 6 - 4 = 2. There are 277 beads left.",
  },
  {
    n: 7, type: "short",
    question: "576 + 197 = ___",
    answer: "773",
    hints: [
      "Both the ones and the tens overflow. Plan both trades before you start.",
      "Ones: 13 -> trade -> 3. Tens: 7 + 9 + 1 = 17 -> trade -> 7.",
      "Hundreds: 5 + 1 + 1 traded flat. Read the sum.",
    ],
    wrongFeedback:
      "Both places trade: ones 6 + 7 = 13, trade and 3 are left; tens 7 + 9 + 1 = 17, trade and 7 are left; hundreds 5 + 1 + 1 = 7. The sum is 773.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom subtracted 432 - 157 with blocks. He wrote: \"Ones: 7 - 2 = 5. Tens: 5 - 3 = 2. Hundreds: 4 - 1 = 3. The answer is 325.\" Find Tom's mistake and give the correct difference.",
    answer: "275", accept: ["Tom flipped the ones and tens: he took the smaller digit away from the bigger one in each place instead of trading. Blocks cannot give what they do not have - 2 cubes cannot give 7. With trades (12 - 7 and 12 - 5), the correct difference is 275."],
    hints: [
      "Tom's answer, 325, is bigger than the 432 - 157 estimate of about 280. What went wrong before any trading talk?",
      "In Tom's ones, which number did he subtract from which? Compare with what the blocks actually hold.",
      "Redo it with trades: ones need a rod broken down; tens then need a flat broken down.",
    ],
    wrongFeedback:
      "The blocks tell the truth: 2 cubes cannot give away 7 cubes. You never flip a subtraction. You trade: break one rod into 10 cubes, and now the ones place can give.",
  },
  {
    n: 9, type: "short",
    question: "A ribbon is 528 cm long. Jay cuts off 349 cm of ribbon. How much ribbon is left?",
    answer: "179 cm", accept: ["179"],
    hints: [
      "Cutting off subtracts. Look at the ones and tens - both need trades.",
      "Ones: 8 -> trade -> 18 - 9 = 9. Tens: 1 left after lending -> trade -> 11 - 4 = 7.",
      "Hundreds: 4 - 3 after the trade. Check by adding your answer to 349.",
    ],
    wrongFeedback:
      "Ones 8 becomes 18 (18 - 9 = 9). Tens 1 becomes 11 after a flat trade (11 - 4 = 7). Hundreds: 4 - 3 = 1. The ribbon left is 179 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "645 - 379 = ___",
    answer: "266",
    hints: [
      "Two places cannot give what is asked. Name both trades before subtracting.",
      "Ones: 5 -> 15 (15 - 9 = 6). Tens: 3 -> 13 after a flat trade (13 - 7 = 6).",
      "Hundreds: 5 - 3. Finish, then verify by adding 266 + 379.",
    ],
    wrongFeedback:
      "Stop and trade before you subtract: the ones 5 becomes 15 (15 - 9 = 6); the tens 3 becomes 13 after a flat trade (13 - 7 = 6); the hundreds are 5 - 3 = 2. The difference is 266.",
  },
];

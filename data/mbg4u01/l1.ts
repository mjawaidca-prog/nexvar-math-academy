// Lesson MBG4U01 L1 - MB G4 4.PR.2 "Reproduce a pattern shown in a
// table or chart using concrete materials."
import type { PracticeItem } from "../u04";
import type { MBG4U01LessonData } from "./index";

export const MBG4U01L1_GOAL =
  "I can read a pattern from a table or chart and reproduce it with concrete materials like counters, tiles, blocks and sticks.";

export const MBG4U01L1_VOCAB = [
  { term: "Pattern", def: "something that changes in a regular way you can describe, like totals that grow by 2 each time: 3, 5, 7." },
  { term: "Chart", def: "a table that shows information in rows, like a chart that lists how many tiles each figure uses." },
  { term: "Reproduce", def: "to build the same thing again with materials, matching what the chart shows - same count and same arrangement." },
  { term: "Figure", def: "one member of a pattern, numbered Figure 1, Figure 2, Figure 3 and so on." },
];

export const MBG4U01L1_TEACHING: MBG4U01LessonData["teaching"] = {
  workedExample:
    "A chart shows figures built with counters in 2 rows. Figure 1: 4 counters in total (2 rows of 2). Figure 2: 6 counters in total (2 rows of 3). Figure 3: 8 counters in total (2 rows of 4). Step 1: read the totals from the chart - 4, 6, 8 - they grow by 2 each time, and each figure has 1 more counter in each row. Step 2: to reproduce Figure 3 with counters, lay out 2 rows with 4 counters in each row. Step 3: check - 2 rows of 4 is 8 counters, which matches the chart. Reproducing works when both the count and the arrangement match the chart.",
  selfExplanation: {
    prompt: "When you reproduce Figure 3 from the chart, why is laying 1 row of 8 counters not a correct reproduction, even though the total is 8?",
    choices: [
      "Because counters must always be laid in exactly 1 row only, never in 2 rows or more",
      "Because the chart figures are built in 2 rows, so the arrangement must match too",
      "Because 8 counters can never be put in a row",
    ],
    answer: "Because the chart figures are built in 2 rows, so the arrangement must match too",
  },
  paired:
    "A chart shows figures made of sticks laid in a row. Figure 1: 3 sticks. Figure 2: 5 sticks. Figure 3: 7 sticks. Reproduce Figure 2 with sticks. -> Lay 5 sticks in a row: the chart says Figure 2 uses 5 sticks, in a row.",
  faded:
    "A chart shows figures made of tiles. Figure 1: 5 tiles. Figure 2: 8 tiles. Figure 3: 11 tiles. The totals grow by 3 each time, so building Figure 4 with tiles needs ___ tiles. -> 14",
};

export const MBG4U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A chart shows figures made of tiles. Figure 1: 3 tiles. Figure 2: 5 tiles. Figure 3: 7 tiles. By how much do the tile totals grow each time?",
    choices: ["1 more tile each time", "2 more tiles each time", "3 more tiles each time"],
    answer: "2 more tiles each time",
    hints: [
      "Compare the totals in order: 3, then 5, then 7.",
      "From 3 to 5 is +2, and from 5 to 7 is also +2.",
      "The totals grow by 2 tiles each time.",
    ],
    wrongFeedback:
      "Read the chart totals in order: 3, 5, 7. 5 - 3 = 2 and 7 - 5 = 2, so the pattern grows by 2 more tiles each time.",
  },
  {
    n: 2, type: "short",
    question: "A chart shows figures made of counters. Figure 1: 2 counters. Figure 2: 4 counters. Figure 3: 6 counters. You reproduce Figure 3 with counters. How many counters do you need?",
    answer: "6", accept: ["6 counters", "six counters", "six"],
    hints: [
      "Reproducing means building exactly what the chart shows for that figure.",
      "Find Figure 3 in the chart and read its total.",
      "Figure 3 uses 6 counters, so you need 6 counters.",
    ],
    wrongFeedback:
      "To reproduce a figure, copy its total from the chart. The chart gives Figure 3 as 6 counters, so you need exactly 6 counters.",
  },
  {
    n: 3, type: "short",
    question: "A chart shows figures made of blocks. Figure 1: 4 blocks. Figure 2: 7 blocks. Figure 3: 10 blocks. The totals grow by the same amount each time. You continue the pattern and build Figure 4 with blocks. How many blocks do you need?",
    answer: "13", accept: ["13 blocks", "thirteen blocks", "thirteen"],
    hints: [
      "First find the growth: from 4 to 7 and from 7 to 10.",
      "Each figure adds 3 blocks, so add 3 to Figure 3's total.",
      "10 + 3 = 13 blocks for Figure 4.",
    ],
    wrongFeedback:
      "The chart totals 4, 7, 10 grow by 3 each time. Figure 4 continues the pattern: 10 + 3 = 13, so you need 13 blocks.",
  },
  {
    n: 4, type: "mc",
    question: "A chart shows figures made of tiles in 2 equal rows. Figure 1: 2 tiles in total (1 in each row). Figure 2: 4 tiles in total (2 in each row). Figure 3: 6 tiles in total (3 in each row). Which choice reproduces Figure 3 with tiles?",
    choices: [
      "Lay 2 rows of 3 tiles",
      "Lay 3 rows of 3 tiles",
      "Lay 1 row of 6 tiles",
    ],
    answer: "Lay 2 rows of 3 tiles",
    hints: [
      "A reproduction must match both the total and the arrangement in the chart.",
      "Figure 3 has 6 tiles in 2 equal rows, so each row has 3 tiles.",
      "2 rows of 3 tiles matches the count and the arrangement.",
    ],
    wrongFeedback:
      "Figure 3 in the chart is 6 tiles arranged in 2 equal rows, so each row has 6 / 2 = 3 tiles: 2 rows of 3. Laying 1 row of 6 gets the total right but the arrangement wrong, and 3 rows of 3 uses 9 tiles.",
  },
  {
    n: 5, type: "short",
    question: "In Churchill, a chart shows figures made of sticks. Figure 1: 5 sticks. Figure 2: 9 sticks. Figure 3: 13 sticks. The totals grow by the same amount each time. You build Figure 4 with sticks. How many sticks do you need?",
    answer: "17", accept: ["17 sticks", "seventeen sticks", "seventeen"],
    hints: [
      "Find the growth from the chart: 5 to 9, then 9 to 13.",
      "Each figure adds 4 sticks, so add 4 to Figure 3's total.",
      "13 + 4 = 17 sticks for Figure 4.",
    ],
    wrongFeedback:
      "The chart totals 5, 9, 13 grow by 4 each time. Continuing the pattern, Figure 4 needs 13 + 4 = 17 sticks.",
  },
  {
    n: 6, type: "mc",
    question: "A chart shows figures made of tiles. Figure 1: 3 tiles. Figure 2: 6 tiles. Figure 3: 9 tiles. Jay reproduces Figure 2 by laying out 5 tiles. Is Jay's reproduction correct?",
    choices: [
      "Yes - Figure 2 needs 5 tiles",
      "No - Figure 2 needs 6 tiles",
      "No - Figure 2 needs 9 tiles",
    ],
    answer: "No - Figure 2 needs 6 tiles",
    hints: [
      "Check Jay's pile against the chart, figure by figure.",
      "The chart lists Figure 2 with its own total - read that number.",
      "Figure 2 is listed as 6 tiles, so 5 tiles does not reproduce it.",
    ],
    wrongFeedback:
      "A reproduction must match the chart exactly. The chart says Figure 2 uses 6 tiles, but Jay laid out only 5 tiles, so his reproduction is not correct.",
  },
  {
    n: 7, type: "short",
    question: "A chart shows towers built from blocks. Figure 1: a tower 3 blocks tall. Figure 2: a tower 5 blocks tall. Figure 3: a tower 7 blocks tall. You reproduce the Figure 3 tower with blocks. How many blocks do you stack?",
    answer: "7", accept: ["7 blocks", "seven blocks", "seven"],
    hints: [
      "Reproducing the tower means stacking the height the chart gives for that figure.",
      "Read the height listed for Figure 3.",
      "Figure 3 is 7 blocks tall, so you stack 7 blocks.",
    ],
    wrongFeedback:
      "Copy the chart: Figure 3 is a tower 7 blocks tall, so reproducing it means stacking exactly 7 blocks.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A chart shows figures made of tiles. Figure 1: 6 tiles. Figure 2: 10 tiles. Figure 3: 14 tiles. The totals grow by the same amount each time. You build Figure 4 with tiles. How many tiles do you need?",
    answer: "18", accept: ["18 tiles", "eighteen tiles", "eighteen"],
    hints: [
      "Find the growth: from 6 to 10 and from 10 to 14.",
      "Each figure adds 4 tiles, so add 4 to Figure 3's total.",
      "14 + 4 = 18 tiles for Figure 4.",
    ],
    wrongFeedback:
      "The chart totals 6, 10, 14 grow by 4 each time. Figure 4 continues the pattern: 14 + 4 = 18, so you need 18 tiles.",
  },
  {
    n: 9, type: "mc",
    question: "A chart shows figures made of counters. Figure 1: 4 counters. Figure 2: 6 counters. Figure 3: 8 counters. Which pile of counters matches a reproduction of Figure 3?",
    choices: [
      "A pile of 6 counters",
      "A pile of 8 counters",
      "A pile of 10 counters",
    ],
    answer: "A pile of 8 counters",
    hints: [
      "A matching pile must have exactly the total the chart gives for Figure 3.",
      "Read Figure 3's total from the chart.",
      "Figure 3 uses 8 counters, so the pile of 8 counters matches.",
    ],
    wrongFeedback:
      "The chart gives Figure 3 as 8 counters. A reproduction pile must match that total exactly, so the pile of 8 counters is the match - 6 is Figure 2's total and 10 is not in the chart.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A chart shows figures made of sticks. Figure 1: 7 sticks. Figure 2: 10 sticks. Figure 3: 13 sticks. The totals grow by the same amount each time. Maya says, 'I reproduced Figure 4 correctly - I used 15 sticks.' Is Maya correct?",
    choices: [
      "Yes - Figure 4 needs 15 sticks",
      "No - Figure 4 needs 16 sticks",
      "No - Figure 4 needs 19 sticks",
    ],
    answer: "No - Figure 4 needs 16 sticks",
    hints: [
      "First find the growth in the chart: 7 to 10, then 10 to 13.",
      "Each figure adds 3 sticks, so Figure 4 is Figure 3's total plus 3.",
      "13 + 3 = 16 sticks, not 15, so Maya's reproduction is not correct.",
    ],
    wrongFeedback:
      "The chart totals 7, 10, 13 grow by 3 each time, so Figure 4 needs 13 + 3 = 16 sticks. Maya used 15 sticks, so her reproduction does not match the pattern.",
  },
];

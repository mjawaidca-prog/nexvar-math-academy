// Lesson G3U03 L3 - transcribed from curriculum/content/G3U03-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U03L3_GOAL =
  "I can add and subtract three-digit numbers with the standard algorithms - the column methods the curriculum names. I work right to left, and I regroup in writing, the same trades I made with blocks.";

export const G3U03L3_VOCAB = [
  { term: "Standard algorithm", def: "the conventional column procedure: align the places, work right to left, regroup when needed. It works for any natural numbers." },
  { term: "Column", def: "one place written up and down: the ones column, the tens column, the hundreds column." },
  { term: "Regroup", def: "the written form of a block trade (L2): carry a ten or a hundred in addition; borrow ten from the place on the left in subtraction." },
  { term: "Difference", def: "the result of a subtraction." },
];

export const G3U03L3_TEACHING = {
  workedExample:
    "486 + 357. Step 1 (align): ones under ones, tens under tens, hundreds under hundreds. Step 2 (ones): 6 + 7 = 13. Write 3, regroup 1 ten above the tens column. Step 3 (tens): 8 + 5 + 1 = 14. Write 4, regroup 1 hundred. Step 4 (hundreds): 4 + 3 + 1 = 8. Sum = 843. It is L2's block work, written down: two trades, same numbers.",
  selfExplanation: {
    prompt: "The standard algorithm works right to left because...",
    choices: [
      "Regrouping flows left: the ones must be settled before the tens know their full total",
      "The right side is where the answer's first digit is printed",
    ],
    answer: "Regrouping flows left: the ones must be settled before the tens know their full total",
  },
  paired: "579 + 268: ones 9 + 8 = 17 -> write 7, regroup 1; tens 7 + 6 + 1 = 14 -> write 4, regroup 1; hundreds 5 + 2 + 1 -> 847",
  faded:
    "\"694 + 157: ones 4 + 7 = 11 -> write 1, regroup 1; tens 9 + 5 + 1 = 15 -> write 5, regroup 1; hundreds 6 + 1 + 1 = ___\" -> 8 (sum 851)",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "486", bottom: "357", carriesAbove: { 1: 1, 2: 1 }, result: "843" },
      caption: "Work right to left: ones 6 + 7 = 13 — write 3, regroup 1 ten. Tens 8 + 5 + 1 = 14 — write 4, regroup 1 hundred. Hundreds 4 + 3 + 1 = 8.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "579", bottom: "268", carriesAbove: { 1: 1, 2: 1 }, result: "847" },
      caption: "Ones 9 + 8 = 17 and tens 7 + 6 + 1 = 14: two regroups, and both carried 1s arrive in the hundreds.",
    } satisfies VisualSpec,
  },
};

export const G3U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "395 + 468 = ___ (use the standard algorithm)",
    answer: "863",
    hints: [
      "Which column do you start in, and does it regroup?",
      "Ones 5 + 8 = 13 - write 3, carry the ten. Tens now include that carried 1.",
      "Run all three columns with the carried values: 13, 16, 8.",
    ],
    wrongFeedback:
      "Work right to left and let both regroups arrive: ones 5 + 8 = 13, write 3 and carry 1; tens 9 + 6 + 1 = 16, write 6 and carry 1; hundreds 3 + 4 + 1 = 8. The sum is 863.",
  },
  {
    n: 2, type: "short",
    question: "753 - 468 = ___",
    answer: "285",
    hints: [
      "Check the ones first: can 3 give 8? What regroup comes first?",
      "After regrouping, the tens read 4 - can 4 give 6? A second regroup, from the hundreds.",
      "Subtract with the regrouped digits: 13 - 8, 14 - 6, 6 - 4. Add back to check.",
    ],
    wrongFeedback:
      "Regroup twice, in a chain: ones 3 becomes 13 (13 - 8 = 5); tens 4 becomes 14 after the hundreds lend (14 - 6 = 8); hundreds 6 - 4 = 2. The difference is 285.",
  },
  {
    n: 3, type: "mc",
    question: "688 + 259 = ___",
    choices: ["947", "837", "937", "957"], answer: "947",
    hints: [
      "Two columns regroup. Two options forgot the regrouped 1 in one of the columns.",
      "Ones: 8 + 9 = 17. The carried 1 joins the tens: 8 + 5 + 1.",
      "Run the full algorithm and match - hundreds end at 9 only if both carries arrive.",
    ],
    wrongFeedback:
      "Both carries must arrive: ones 8 + 9 = 17, write 7 and carry 1; tens 8 + 5 + 1 = 14, write 4 and carry 1; hundreds 6 + 2 + 1 = 9. The sum is 947.",
  },
  {
    n: 4, type: "short",
    question: "824 - 357 = ___",
    answer: "467",
    hints: [
      "Ones 4 - 7 will not go. Regroup from where?",
      "Tens become 1 after lending, so the tens column also needs a regroup, from the hundreds.",
      "Subtract: 14 - 7, 11 - 5, 7 - 3. Check by adding 467 + 357.",
    ],
    wrongFeedback:
      "Run the chain: ones 4 becomes 14 (14 - 7 = 7); tens 1 becomes 11 after the hundreds lend (11 - 5 = 6); hundreds 7 - 3 = 4. The difference is 467.",
  },
  {
    n: 5, type: "short",
    question: "A store had 618 shirts. It sold 249 shirts today. How many shirts are left?",
    answer: "369",
    hints: [
      "Shirts sold leave the store - subtract with the algorithm.",
      "Ones 8 - 9 needs a regroup. Tens then read 0, so the chain continues to the hundreds.",
      "Subtract each column with its regrouped digit, then check by adding.",
    ],
    wrongFeedback:
      "The empty tens force the full chain: ones 8 becomes 18 (18 - 9 = 9); the hundreds lend through the tens, so the tens read 10 - 4 = 6; hundreds 5 - 2 = 3. There are 369 shirts left.",
  },
  {
    n: 6, type: "short",
    question: "Noah read 275 pages in June. He read 386 pages in July. How many pages did he read in all?",
    answer: "661",
    hints: [
      "\"In all\" - add.",
      "Ones 5 + 6 = 11 regroups; tens 7 + 8 + 1 = 16 regroups again.",
      "Finish the hundreds with the carried 1: 2 + 3 + 1.",
    ],
    wrongFeedback:
      "Add right to left: ones 5 + 6 = 11, write 1 and carry 1; tens 7 + 8 + 1 = 16, write 6 and carry 1; hundreds 2 + 3 + 1 = 6. Noah read 661 pages in all.",
  },
  {
    n: 7, type: "short",
    question: "583 + 269 = ___",
    answer: "852",
    hints: [
      "Start at the ones: 3 + 9 reaches past ten - plan the regroup.",
      "Tens: 8 + 6 + 1 = 15, regroup again.",
      "Hundreds: 5 + 2 + 1. Write the three answer digits.",
    ],
    wrongFeedback:
      "Ones 3 + 9 = 12, write 2 and carry 1; tens 8 + 6 + 1 = 15, write 5 and carry 1; hundreds 5 + 2 + 1 = 8. The sum is 852.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam wrote 406 - 278 = 272. His work: \"Ones: 8 - 6 = 2. Tens: 7 - 0 = 7. Hundreds: 4 - 2 = 2.\" Find Sam's mistake and give the correct difference.",
    answer: "128", accept: ["Sam flipped both short columns instead of regrouping. The algorithm never swaps digits. Regrouping through the chain (ones borrow from the tens, tens borrow from the hundreds) gives: ones 16 - 8 = 8, tens 9 - 7 = 2, hundreds 3 - 2 = 1. Correct difference: 128."],
    hints: [
      "Sam's 272 is far from the estimate of about 130 (400 - 270). Where does his work first leave the algorithm?",
      "In his ones column, which digit did he subtract from which? In the real algorithm, what must happen instead?",
      "Run the chain: the 0 tens cannot lend, so the hundreds lend first - the top number becomes 3 hundreds, 9 tens, 16 ones. Subtract.",
    ],
    wrongFeedback:
      "The algorithm has a direction: the top number stays on top. When a column will not go, you regroup - borrow ten from the left - you never swap the digits. Swapping invents value, which is why 272 was nowhere near the estimate.",
  },
  {
    n: 9, type: "short",
    question: "Two classes made 487 paper stars. One class made 219 stars. How many stars did the other class make?",
    answer: "268",
    hints: [
      "The total splits into two parts, and one part is known - subtract.",
      "Ones 7 - 9 regroups from the tens. Tens then read 7.",
      "Subtract all three columns and check by adding 268 + 219.",
    ],
    wrongFeedback:
      "Ones 7 becomes 17 (17 - 9 = 8); tens 7 - 1 = 6 after lending; hundreds 4 - 2 = 2. The other class made 268 stars.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "916 - 478 = ___",
    answer: "438",
    hints: [
      "Look at all three columns first: the ones cannot give 8, and after lending, the tens cannot give 7 either. How many regroups is that?",
      "Run the chain in order: the tens lend to the ones (tens 1 -> 0, ones 6 -> 16); then the hundreds lend to the tens (hundreds 9 -> 8, tens 0 -> 10).",
      "Subtract with the regrouped digits: 16 - 8, 10 - 7, 8 - 4. Then verify: your answer + 478 must rebuild 916.",
    ],
    wrongFeedback:
      "Stop and run the chain: the tens lend to the ones (16 - 8 = 8), then the hundreds lend to the tens (10 - 7 = 3), and 8 - 4 = 4. The difference is 438.",
  },
];

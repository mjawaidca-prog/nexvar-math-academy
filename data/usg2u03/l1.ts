// Lesson USG2U03 L1 - US G2 "mentally adding and subtracting 10 or 100" (CCSS 2.NBT.B.8)
import type { PracticeItem } from "../u04";
import type { USG2U03LessonData } from "./index";

export const USG2U03L1_GOAL = "I can mentally add or subtract 10 or 100 from any number from 100 to 900: adding 10 moves only the tens digit, and adding 100 moves only the hundreds digit.";

export const USG2U03L1_VOCAB = [{"term": "Mentally", "def": "in your head, without writing the whole problem out."}, {"term": "Hundreds digit", "def": "the digit that shows how many hundreds. In 340, the hundreds digit is 3."}, {"term": "Tens digit", "def": "the digit that shows how many tens. In 340, the tens digit is 4."}];

export const USG2U03L1_TEACHING: USG2U03LessonData["teaching"] = {
  workedExample: "Find 340 + 100 and 340 - 10 in your head. Step 1 (add 100): 100 is 1 hundred, so only the hundreds digit moves: 3 hundreds -> 4 hundreds. The tens and ones do not change: 340 + 100 = 440. Step 2 (subtract 10): 10 is 1 ten, so only the tens digit moves: 4 tens -> 3 tens. The hundreds and ones do not change: 340 - 10 = 330. Rule: +10 or -10 moves ONLY the tens digit by 1; +100 or -100 moves ONLY the hundreds digit by 1.",
  selfExplanation: { prompt: "340 + 100 = 440 because...", choices: ["Every digit in the number grows by one when you add a hundred", "Only the hundreds digit grows", "The tens digit trades places with the hundreds digit to make room"], answer: "Only the hundreds digit grows" },
  paired: "Find 560 + 10 and 560 - 100 mentally. -> 560 + 10 = 570 (only the tens digit moves: 6 -> 7). 560 - 100 = 460 (only the hundreds digit moves: 5 -> 4).",
  faded: "\"720 - 10 = ___ and 720 + 100 = ___ (only one digit moves each time)\" -> 710; 820",
  visuals: { workedExample: { kind: "numberLine", min: 300, max: 460, caption: "Number line from 300 to 460: 340 jumps +100 to 440 and -10 to 330.", points: [{"value": 340, "label": "340"}], jumps: [{"from": 340, "to": 440, "label": "+100"}, {"from": 340, "to": 330, "label": "-10"}] } }
};

export const USG2U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "Mentally solve: 340 + 10 = ?",
    answer: "350",
    accept: ["350"],
    hints: ["Adding 10 moves only the tens digit.", "The tens digit in 340 is 4. Grow it by 1.", "Hundreds stay 3, ones stay 0."],
    wrongFeedback: "Adding 10 moves only the tens digit: 340 -> 350.",
  },
  {
    n: 2,
    type: "short",
    question: "Mentally solve: 560 - 10 = ?",
    answer: "550",
    accept: ["550"],
    hints: ["Subtracting 10 moves only the tens digit.", "The tens digit in 560 is 6. Shrink it by 1.", "Hundreds stay 5, ones stay 0."],
    wrongFeedback: "Subtracting 10 moves only the tens digit: 560 -> 550.",
  },
  {
    n: 3,
    type: "short",
    question: "Mentally solve: 230 + 100 = ?",
    answer: "330",
    accept: ["330"],
    hints: ["Adding 100 moves only the hundreds digit.", "The hundreds digit in 230 is 2. Grow it by 1.", "Tens and ones do not change."],
    wrongFeedback: "Adding 100 moves only the hundreds digit: 230 -> 330.",
  },
  {
    n: 4,
    type: "mc",
    question: "Mentally solve: 780 - 100 = ?",
    choices: ["770", "680", "700"],
    answer: "680",
    hints: ["Subtracting 100 moves only the hundreds digit.", "The hundreds digit in 780 is 7. Shrink it by 1.", "The 80 part stays exactly the same."],
    wrongFeedback: "Subtracting 100 moves only the hundreds digit: 780 -> 680. The answer 770 subtracts only 10.",
  },
  {
    n: 5,
    type: "short",
    question: "Mentally solve: 405 + 10 = ?",
    answer: "415",
    accept: ["415"],
    hints: ["Adding 10 moves only the tens digit - even when the tens digit is 0.", "The tens digit in 405 is 0. Grow it by 1.", "Hundreds stay 4, ones stay 5."],
    wrongFeedback: "Adding 10 moves the tens digit 0 -> 1 and leaves the rest alone: 405 -> 415.",
  },
  {
    n: 6,
    type: "short",
    question: "A school has 120 students. Then 100 more students enroll. How many students are there now? Solve 120 + 100 mentally.",
    answer: "220",
    accept: ["220", "220 students"],
    hints: ["Adding 100 moves only the hundreds digit.", "The hundreds digit in 120 is 1. Grow it by 1.", "The 20 part stays the same."],
    wrongFeedback: "Adding 100 moves only the hundreds digit: 120 -> 220 students.",
  },
  {
    n: 7,
    type: "short",
    question: "Mentally solve: 899 - 10 = ?",
    answer: "889",
    accept: ["889"],
    hints: ["Subtracting 10 moves only the tens digit.", "The tens digit in 899 is the middle 9. Shrink it by 1.", "Hundreds stay 8, ones stay 9."],
    wrongFeedback: "Subtracting 10 moves only the tens digit: 899 -> 889.",
  },
  {
    n: 8,
    type: "short",
    question: "Ben says: \"450 + 100 = 460, because I made the middle digit bigger.\" Find Ben's mistake: what is 450 + 100 really?",
    answer: "550",
    accept: ["550"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Ben moved the TENS digit. Adding 100 moves a different digit.", "100 is 1 hundred, so the hundreds digit moves.", "The hundreds digit in 450 is 4. Grow it by 1; the 50 stays."],
    wrongFeedback: "Ben added 10, not 100. Adding 100 grows the hundreds digit 4 -> 5, so 450 + 100 = 550, not 460.",
  },
  {
    n: 9,
    type: "short",
    question: "Mentally solve: 670 - 10 = ?",
    answer: "660",
    accept: ["660"],
    hints: ["Subtracting 10 moves only the tens digit.", "The tens digit in 670 is 7. Shrink it by 1.", "Hundreds stay 6, ones stay 0."],
    wrongFeedback: "Subtracting 10 moves only the tens digit: 670 -> 660.",
  },
  {
    n: 10,
    type: "short",
    question: "(a) Mentally solve: 315 + 100 = ? (b) Mentally solve: 315 - 10 = ?",
    answer: "(a) 415 (b) 305",
    accept: ["415; 305", "(a) 415. (b) 305"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): move only the hundreds digit 3 -> 4.", "For (b): move only the tens digit 1 -> 0.", "The ones digit, 5, never changes."],
    wrongFeedback: "Part (a): hundreds digit 3 -> 4 gives 415. Part (b): tens digit 1 -> 0 gives 305.",
  },
];

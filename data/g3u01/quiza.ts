// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U01-place-value.md (outcome AB-G3-3N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 93,614, which place is the digit 3 in?",
    answer: "The thousands place", accept: ["thousands place", "thousands"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 58,203 in expanded form.",
    answer: "50,000 + 8,000 + 200 + 3", accept: ["50000 + 8000 + 200 + 3"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number has a 6 with a value of 60,000?",
    choices: ["5,604", "36,052", "60,428", "71,026"], answer: "60,428",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Round 48,617 to the nearest thousand.",
    answer: "49,000", accept: ["49000"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A city has 27,482 people. About how many people is that, rounded to the nearest hundred?",
    answer: "About 27,500", accept: ["27,500", "27500", "about 27,500"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 64,090 in words.",
    answer: "Sixty-four thousand, ninety", accept: ["sixty-four thousand, ninety", "Sixty-four thousand and ninety", "sixty-four thousand and ninety"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which is another way to write 39,000?",
    choices: ["39 hundreds", "390 hundreds", "3,900 ones", "3 ten-thousands + 9 hundreds"], answer: "390 hundreds",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ali rounded 55,500 to the nearest thousand and wrote 55,000. Find Ali's mistake and give the correct rounding.",
    answer: "56,000", accept: ["56000", "55,500 is exactly halfway between 55,000 and 56,000 — it is not closer to 55,000. The halfway rule rounds it UP: 56,000."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Three libraries have 21,305, 21,035 and 21,350 books. Order the libraries from fewest books to most books.",
    answer: "21,035; 21,305; 21,350", accept: ["21,035, 21,305, 21,350"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compare, using <, > or =: 88,099 ___ 88,909. (b) In 40,404, what is the value of the first 4 — the one on the far left?",
    answer: "(a) < (b) 40,000", accept: ["<; 40,000", "< and 40,000"],
    hints: ["", "", ""],
  },
];

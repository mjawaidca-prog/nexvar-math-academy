// Lesson G3U01 L4 - transcribed from curriculum/content/G3U01-place-value.md
import type { PracticeItem } from "../u04";

export const G3U01L4_GOAL =
  "I can round numbers to the nearest ten, hundred, thousand or ten-thousand, using the halfway point to decide, and I can choose the place that fits the job.";

export const G3U01L4_VOCAB = [
  { term: "Round", def: "to replace a number with a nearby number that has zeros after a chosen place, e.g. rounding 63,482 to 63,000." },
  { term: "Nearest", def: "closest in value: 26,499 is nearer to 26,000 than to 27,000." },
  { term: "Halfway point", def: "the number exactly in the middle of two rounding neighbours; 63,500 is halfway between 63,000 and 64,000. Numbers at or past the halfway point round up." },
];

export const G3U01L4_TEACHING = {
  workedExample:
    "Round 63,482 to the nearest thousand. Step 1 (neighbours): the thousands neighbours are 63,000 and 64,000. Step 2 (halfway): the halfway point is 63,500. Step 3 (decide): 63,482 < 63,500 — it has not reached halfway, so it rounds DOWN to 63,000. The digit shortcut says the same thing: look at the digit after the rounding place — 4, in the hundreds place — less than 5 means round down.",
  selfExplanation: {
    prompt: "A number exactly at the halfway point rounds up because...",
    choices: [
      "That is the agreed rule, so everyone gets the same answer",
      "Up is always the correct direction",
    ],
    answer: "That is the agreed rule, so everyone gets the same answer",
  },
  paired: "Round 27,650 to the nearest thousand -> 28,000 (halfway is 27,500; 27,650 is past it)",
  faded:
    "\"Round 8,249 to the nearest hundred: neighbours 8,200 and 8,300; the digit after the hundreds place is 4, so it rounds ___ to ___\" -> down; 8,200",
};

export const G3U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Round 63,482 to the nearest thousand.",
    answer: "63,000", accept: ["63000"],
    hints: [
      "What are the two thousands neighbours, and what is the halfway point between them?",
      "Neighbours 63,000 and 64,000; halfway 63,500. The digit after the thousands place is 4 — which side of halfway does that put the number on?",
      "4 < 5, so keep the thousands digit and zero out everything after it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Round 8,750 to the nearest hundred.",
    answer: "8,800", accept: ["8800"],
    hints: [
      "Who are the hundreds neighbours of 8,750, and where is the halfway point?",
      "Neighbours 8,700 and 8,800; the number sits exactly ON the halfway point 8,750.",
      "Apply the halfway rule — at halfway we round up — and raise the hundreds digit by one.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Round 45,299 to the nearest ten-thousand.",
    choices: ["40,000", "45,000", "50,000", "46,000"], answer: "50,000",
    hints: [
      "The halfway point between 40,000 and 50,000 is 45,000. Is 45,299 above or below it?",
      "45,299 is past 45,000. Option B is the halfway point itself, not a rounding neighbour.",
      "Past halfway means round up to the next ten-thousand.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Round 27,951 to the nearest hundred.",
    answer: "28,000", accept: ["28000"],
    hints: [
      "The hundreds neighbours are 27,900 and 28,000. What is the halfway point?",
      "Halfway is 27,950; 27,951 is one past it. Rounding the hundreds digit 9 up carries into the thousands.",
      "Write the carried result: 27,900 + 100, with the tens and ones zeroed.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A town has 18,473 people. About how many people is that, rounded to the nearest thousand?",
    answer: "About 18,000", accept: ["18,000", "18000", "about 18,000"],
    hints: [
      "What are the thousands neighbours and the halfway point?",
      "Neighbours 18,000 and 19,000; halfway 18,500. Is 18,473 before or after halfway?",
      "Before halfway rounds down — keep the thousands digit and zero the rest.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Round 5,555 to the nearest ten.",
    answer: "5,560", accept: ["5560"],
    hints: [
      "The tens neighbours are 5,550 and 5,560. Where is the halfway point?",
      "Halfway is 5,555 — the number sits exactly on it.",
      "Apply the halfway rule: round up one ten from 5,550.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which number rounds to 70,000 when rounded to the nearest ten-thousand?",
    choices: ["64,999", "65,000", "75,001", "59,999"], answer: "65,000",
    hints: [
      "Numbers that round to 70,000 run from the halfway point below it to the halfway point above it. What are those two halfway points?",
      "From 65,000 up to (but not including) 75,000. Option A is one below 65,000; option C is past 75,000; option D is below 65,000.",
      "The option sitting exactly at the lower halfway point rounds up to 70,000 by the halfway rule.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom wrote: \"38,500 rounds to 38,000, because 38,500 is just past 38,000.\" Find Tom's mistake and give the correct rounding to the nearest thousand.",
    answer: "39,000", accept: ["39000", "38,500 is not \"just past 38,000\" — it is exactly halfway between 38,000 and 39,000. The halfway rule rounds it UP to 39,000."],
    hints: [
      "Measure both distances: how far is 38,500 from 38,000? From 39,000?",
      "Both distances are 500 — the number is tied. Ties are settled by the halfway rule, not by which side \"feels\" nearer.",
      "State the rule for halfway numbers and apply it to 38,500.",
    ],
    wrongFeedback:
      "Halfway is a tie — 38,500 is exactly 500 from both 38,000 and 39,000. Our rule breaks the tie upward, every time, so 38,500 -> 39,000 and 8,750 -> 8,800.",
  },
  {
    n: 9, type: "short",
    question: "A plane flew 91,268 km last year. Round this distance to the nearest hundred kilometres.",
    answer: "91,300 km", accept: ["91,300", "91300"],
    hints: [
      "Look at the digit after the hundreds place — what is it, and what does it command?",
      "The tens digit is 6, which is 5 or more.",
      "Round the hundreds digit up (2 becomes 3) and zero out everything after it.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Round 76,500 to the nearest thousand. (b) Round 76,500 to the nearest ten-thousand.",
    answer: "(a) 77,000 (b) 80,000", accept: ["77000; 80000", "77,000 and 80,000"],
    hints: [
      "Do each part on its own: for (a), what are the thousands neighbours and the halfway point? For (b), what are the ten-thousands neighbours and their halfway point?",
      "(a) Halfway is 76,500 — the number is exactly on it. (b) Halfway is 75,000, and 76,500 is past it.",
      "(a) The halfway rule rounds up one thousand. (b) Past halfway rounds up one ten-thousand. Write both answers — they should be different.",
    ],
  },
];

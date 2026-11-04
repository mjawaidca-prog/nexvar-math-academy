// Lesson G5U01 L4 - transcribed from curriculum/content/G5U01-place-value.md
import type { PracticeItem } from "../u04";

export const G5U01L4_GOAL =
  "I can round whole numbers and decimals to any place - millions down to thousandths - using the midpoint rule, and I can choose the place that fits the context of a problem.";

export const G5U01L4_VOCAB = [
  { term: "Round", def: "to replace a number with a nearby number that has zeros (or fewer decimal places) after a chosen place, e.g. rounding 4,582,913 to 4,600,000." },
  { term: "Nearest", def: "closest in value: 26,499 is nearer to 26,000 than to 27,000." },
  { term: "Halfway point", def: "the number exactly in the middle of two rounding neighbours; 26,500 is halfway between 26,000 and 27,000. Numbers at or above the halfway point round up." },
  { term: "Context", def: "the situation around a number, which tells you what precision matters: a flyer price needs the nearest dollar; a ribbon length may need the nearest hundredth." },
];

export const G5U01L4_TEACHING = {
  workedExample:
    "Round 4,582,913 to the nearest hundred thousand. Step 1 (neighbours): the hundred-thousands neighbours are 4,500,000 and 4,600,000. Step 2 (halfway): the halfway point is 4,550,000. Step 3 (decide): 4,582,913 > 4,550,000, so it rounds UP to 4,600,000. The digit shortcut says the same thing: look at the digit after the rounding place (8, in the ten-thousands place) - 5 or more means round up. The rule is identical for decimals: round 7.385 to the nearest hundredth - neighbours 7.38 and 7.39, halfway 7.385; the number sits exactly ON the halfway point, and by convention halfway rounds up: 7.39.",
  selfExplanation: {
    prompt: "A number exactly at the halfway point rounds up because...",
    choices: [
      "That is the agreed convention, so everyone gets the same answer",
      "Up is always the correct direction",
    ],
    answer: "That is the agreed convention, so everyone gets the same answer",
  },
  paired: "Round 0.472 to the nearest tenth -> 0.5 (neighbours 0.4 and 0.5; halfway 0.45; 0.472 > 0.45)",
  faded:
    "\"385.294 to the nearest hundredth: neighbours 385.29 and 385.30; the next digit after the hundredths place is 4, so it rounds ___ to ___\" -> down; 385.29",
};

export const G5U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Round 4,582,913 to the nearest hundred thousand.",
    answer: "4,600,000", accept: ["4600000"],
    hints: [
      "What are the two hundred-thousands neighbours, and what is the halfway point between them?",
      "Neighbours 4,500,000 and 4,600,000; halfway 4,550,000. The digit after the hundred-thousands place is 8 - on which side of halfway does that put the number?",
      "8 >= 5, so round the hundred-thousands digit up and zero out everything after it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Round 7.385 to the nearest hundredth.",
    answer: "7.39",
    hints: [
      "Who are the hundredths neighbours of 7.385, and where is the halfway point?",
      "Neighbours 7.38 and 7.39; the number sits exactly at the halfway point 7.385.",
      "Apply the convention for an exact halfway number, then raise the hundredths digit by one.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Round 26,499 to the nearest thousand.",
    choices: ["26,000", "27,000", "26,500", "25,000"], answer: "26,000",
    hints: [
      "The halfway point between 26,000 and 27,000 is 26,500. Is 26,499 above or below it?",
      "26,499 is ONE less than halfway - it has not crossed the line. Option C is the halfway point itself, not a rounded value.",
      "Below halfway means round down: keep the thousands digit and zero out the rest.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Round 0.472 to the nearest tenth.",
    answer: "0.5",
    hints: [
      "The tenths neighbours are 0.4 and 0.5. What is the halfway point?",
      "Halfway is 0.45; 0.472 has 7 hundredths, which is past the 5-hundredths halfway mark.",
      "Round the tenths digit up (4 becomes 5) and drop the rest.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A school has 1,487 students. The newspaper writes \"about 1,500 students.\" To what place was 1,487 rounded?",
    answer: "To the nearest hundred", accept: ["Nearest hundred", "The nearest hundred"],
    hints: [
      "1,500 differs from 1,487 starting at which place?",
      "The result has zeros in the tens and ones places, and the hundreds digit rose from 4 to 5.",
      "Name the place whose digit was adjusted while everything after it became zero.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Round 385.294 to the nearest hundredth.",
    answer: "385.29",
    hints: [
      "Look at the digit after the hundredths place - what is it, and what does it command?",
      "The thousandths digit is 4, which is below 5.",
      "Keep the hundredths digit as it is and drop everything after it.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Round 59.96 to the nearest tenth.",
    answer: "60.0",
    hints: [
      "The tenths neighbours are 59.9 and 60.0 - the upper neighbour crosses into the next whole number. Where is halfway?",
      "Halfway is 59.95; 59.96 is past it. Rounding the tenths digit 9 up cascades: 59.9 + 0.1.",
      "Write the cascaded result, keeping one decimal place to show it was rounded to tenths.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia rounds 3.5 to the nearest whole number and gets 3. She says: \"3.5 is just 3 and a bit, so 3 is the nearest whole number.\" Find Sofia's mistake and give the correct rounding.",
    answer: "4", accept: ["3.5 is exactly halfway between 3 and 4 - it is not \"a bit past 3,\" it is the same distance from both. By the halfway convention, a number at the halfway point rounds up, so 3.5 rounds to 4."],
    hints: [
      "Measure both distances: how far is 3.5 from 3? From 4?",
      "Both distances are 0.5 - the number is tied. Ties are settled by the convention, not by which side \"feels\" nearer.",
      "State the convention for halfway numbers and apply it to 3.5.",
    ],
    wrongFeedback:
      "Halfway is a tie - 3.5 is exactly 0.5 from both 3 and 4. Our convention breaks the tie upward, every time, so 3.5 -> 4 and 7.385 -> 7.39.",
  },
  {
    n: 9, type: "short",
    question: "A ribbon is 2.847 m long. A sewing pattern needs the length written to the nearest hundredth of a metre. What length should be written?",
    answer: "2.85 m", accept: ["2.85"],
    hints: [
      "The context sets the place: hundredths. Which digit after the hundredths place decides?",
      "The thousandths digit is 7 - above the halfway digit 5.",
      "Round the hundredths digit up (4 becomes 5) and write the length with the unit.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Round 8,496,302 to the nearest million. (b) Round 6.095 to the nearest hundredth.",
    answer: "(a) 8,000,000 (b) 6.10", accept: ["8,000,000; 6.10", "8000000; 6.10"],
    hints: [
      "Treat each part separately: for (a), what digit follows the millions place? For (b), what digit follows the hundredths place?",
      "(a) The hundred-thousands digit is 4 - below halfway. (b) The thousandths digit is 5 - exactly halfway, so the convention applies and the 9 in hundredths must round up, cascading to the tenths.",
      "(a) Keep the millions digit, zero the rest. (b) 6.09 + 0.01 - write the cascaded decimal with two decimal places.",
    ],
  },
];

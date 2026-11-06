// Lesson G5U01 L4 - transcribed from curriculum/content/G5U01-place-value.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "5 always rounds up, wherever it sits in the number",
    ],
    answer: "That is the agreed convention, so everyone gets the same answer",
  },
  paired: "Round 0.472 to the nearest tenth -> 0.5 (neighbours 0.4 and 0.5; halfway 0.45; 0.472 > 0.45)",
  faded:
    "\"385.294 to the nearest hundredth: neighbours 385.29 and 385.30; the next digit after the hundredths place is 4, so it rounds ___ to ___\" -> down; 385.29",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 4500000,
      max: 4600000,
      step: 50000,
      points: [
        { value: 4582913, label: "4,582,913" },
        { value: 4550000, label: "halfway: 4,550,000", tone: "attention" },
      ],
      bracket: { from: 4500000, to: 4600000, label: "neighbours: 4,500,000 and 4,600,000" },
      caption:
        "4,582,913 sits past the halfway point 4,550,000, so it rounds UP to 4,600,000. The same rule runs the decimal half of this example: 7.385 sits exactly ON the halfway point between 7.38 and 7.39, and halfway rounds up — 7.39.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0.4,
      max: 0.5,
      step: 0.05,
      points: [{ value: 0.472, label: "0.472" }, { value: 0.45, label: "halfway: 0.45", tone: "attention" }],
      bracket: { from: 0.4, to: 0.5, label: "neighbours: 0.4 and 0.5" },
      caption:
        "0.472 has passed the halfway point 0.45, so it rounds up to 0.5.",
    } satisfies VisualSpec,
  },
};

export const G5U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Round 3,746,208 to the nearest hundred thousand.",
    answer: "3,700,000", accept: ["3700000"],
    visual: {
      kind: "numberLine",
      min: 3700000,
      max: 3800000,
      step: 50000,
      points: [
        { value: 3746208, label: "3,746,208" },
        { value: 3750000, label: "halfway: 3,750,000", tone: "attention" },
      ],
      bracket: { from: 3700000, to: 3800000, label: "neighbours: 3,700,000 and 3,800,000" },
      caption:
        "The number, its two hundred-thousands neighbours, and the halfway point between them. Which side of halfway does the point sit on? That side's neighbour is the rounding.",
    },
    hints: [
      "What are the two hundred-thousands neighbours, and what is the halfway point between them?",
      "Neighbours 3,700,000 and 3,800,000; halfway 3,750,000. The digit after the hundred-thousands place is 4 - on which side of halfway does that put the number?",
      "4 < 5, so keep the hundred-thousands digit and zero out everything after it.",
    ],
    wrongFeedback:
      "Find the halfway point first: 3,750,000 sits between 3,700,000 and 3,800,000. 3,746,208 has not reached it - the digit after the hundred-thousands place is 4 - so it rounds DOWN to 3,700,000.",
  },
  {
    n: 2, type: "short",
    question: "Round 8.274 to the nearest hundredth.",
    answer: "8.27",
    visual: {
      kind: "numberLine",
      min: 8.27,
      max: 8.28,
      step: 0.005,
      points: [{ value: 8.274, label: "8.274" }, { value: 8.275, label: "halfway: 8.275", tone: "attention" }],
      bracket: { from: 8.27, to: 8.28, label: "neighbours: 8.27 and 8.28" },
      caption:
        "8.274 squeezed between its hundredths neighbours, just short of the halfway point 8.275 — it has not crossed the line. Choose the neighbour on its own side of halfway.",
    },
    hints: [
      "Who are the hundredths neighbours of 8.274, and where is the halfway point?",
      "Neighbours 8.27 and 8.28; halfway 8.275. The number sits below the halfway point.",
      "Below halfway means round down: keep the hundredths digit and drop the rest.",
    ],
    wrongFeedback:
      "The hundredths neighbours are 8.27 and 8.28, and halfway is 8.275. 8.274 sits just BELOW halfway, so it rounds down: keep the hundredths digit and drop the rest - 8.27.",
  },
  {
    n: 3, type: "mc",
    question: "Round 26,499 to the nearest thousand.",
    choices: ["26,000", "27,000", "26,500", "25,000"], answer: "26,000",
    visual: {
      kind: "numberLine",
      min: 26000,
      max: 27000,
      step: 500,
      points: [{ value: 26499, label: "26,499" }, { value: 26500, label: "halfway: 26,500", tone: "attention" }],
      bracket: { from: 26000, to: 27000, label: "neighbours: 26,000 and 27,000" },
      caption:
        "26,499 stops one short of the halfway point 26,500 — it has not crossed the line. Choose the neighbour on its own side of halfway.",
    },
    hints: [
      "The halfway point between 26,000 and 27,000 is 26,500. Is 26,499 above or below it?",
      "26,499 is ONE less than halfway - it has not crossed the line. Option C is the halfway point itself, not a rounded value.",
      "Below halfway means round down: keep the thousands digit and zero out the rest.",
    ],
    wrongFeedback:
      "26,499 is one short of the halfway point 26,500 - it has not crossed the line, so it rounds down to 26,000. Option C, 26,500, is the halfway point itself, not a rounded value.",
  },
  {
    n: 4, type: "short",
    question: "Round 0.638 to the nearest tenth.",
    answer: "0.6",
    visual: {
      kind: "numberLine",
      min: 0.6,
      max: 0.7,
      step: 0.05,
      points: [{ value: 0.638, label: "0.638" }, { value: 0.65, label: "halfway: 0.65", tone: "attention" }],
      bracket: { from: 0.6, to: 0.7, label: "neighbours: 0.6 and 0.7" },
      caption:
        "0.638 between its tenths neighbours, with halfway marked at 0.65. Has the point crossed halfway, or not?",
    },
    hints: [
      "The tenths neighbours are 0.6 and 0.7. What is the halfway point?",
      "Halfway is 0.65; 0.638 has 3 hundredths, which is short of the 5-hundredths halfway mark.",
      "Round down: keep the tenths digit and drop the rest.",
    ],
    wrongFeedback:
      "The tenths neighbours are 0.6 and 0.7 with halfway at 0.65. 0.638 carries only 3 hundredths past 0.6 - short of the 5-hundredths halfway mark - so it rounds down to 0.6.",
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
    wrongFeedback:
      "The printed 1,500 has zeros in the tens and ones places, and its hundreds digit rose from 4 to 5. The place that was adjusted - with everything after it zeroed - is the hundreds place.",
  },
  {
    n: 6, type: "short",
    question: "Round 247.836 to the nearest hundredth.",
    answer: "247.84",
    visual: {
      kind: "numberLine",
      min: 247.83,
      max: 247.84,
      step: 0.005,
      points: [
        { value: 247.836, label: "247.836" },
        { value: 247.835, label: "halfway: 247.835", tone: "attention" },
      ],
      bracket: { from: 247.83, to: 247.84, label: "neighbours: 247.83 and 247.84" },
      caption:
        "247.836 squeezed between its hundredths neighbours. It sits just past the halfway point 247.835 — the thousandths digit 6 is what pushes it there.",
    },
    hints: [
      "Look at the digit after the hundredths place - what is it, and what does it command?",
      "The thousandths digit is 6, which is above 5.",
      "Round the hundredths digit up (3 becomes 4) and drop everything after it.",
    ],
    wrongFeedback:
      "Look one place past the target: the thousandths digit is 6, which is 5 or more, so the hundredths digit rounds UP - 3 becomes 4 - and everything after it drops: 247.84.",
  },
  {
    n: 7, type: "short",
    question: "Round 59.96 to the nearest tenth.",
    answer: "60.0",
    visual: {
      kind: "numberLine",
      min: 59.9,
      max: 60,
      step: 0.05,
      points: [{ value: 59.96, label: "59.96" }, { value: 59.95, label: "halfway: 59.95", tone: "attention" }],
      bracket: { from: 59.9, to: 60, label: "neighbours: 59.9 and 60.0" },
      caption:
        "59.96 sits past the halfway point 59.95, and its upper neighbour crosses into the next whole number. Rounding up here cascades — write the result with one decimal place.",
    },
    hints: [
      "The tenths neighbours are 59.9 and 60.0 - the upper neighbour crosses into the next whole number. Where is halfway?",
      "Halfway is 59.95; 59.96 is past it. Rounding the tenths digit 9 up cascades: 59.9 + 0.1.",
      "Write the cascaded result, keeping one decimal place to show it was rounded to tenths.",
    ],
    wrongFeedback:
      "Halfway between 59.9 and 60.0 is 59.95, and 59.96 is past it. Rounding the 9 tenths up cascades into the whole number: 59.9 + 0.1 = 60.0 - keep the decimal place to show it was rounded to tenths.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia rounds 3.5 to the nearest whole number and gets 3. She says: \"3.5 is just 3 and a bit, so 3 is the nearest whole number.\" Find Sofia's mistake and give the correct rounding.",
    answer: "4", accept: ["3.5 is exactly halfway between 3 and 4 - it is not \"a bit past 3,\" it is the same distance from both. By the halfway convention, a number at the halfway point rounds up, so 3.5 rounds to 4."],
    visual: {
      kind: "numberLine",
      min: 3,
      max: 4,
      step: 0.5,
      points: [{ value: 3.5, label: "3.5 — exactly halfway", tone: "attention" }],
      bracket: { from: 3, to: 4, label: "neighbours: 3 and 4" },
      caption:
        "3.5 is the halfway point itself: 0.5 from 3 and 0.5 from 4. Sofia's 'just a bit past 3' is not what the line shows — a tie is broken by the convention.",
    },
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
    visual: {
      kind: "numberLine",
      min: 2.84,
      max: 2.85,
      step: 0.005,
      points: [{ value: 2.847, label: "2.847 m" }, { value: 2.845, label: "halfway: 2.845", tone: "attention" }],
      bracket: { from: 2.84, to: 2.85, label: "neighbours: 2.84 and 2.85" },
      caption:
        "The ribbon's 2.847 m between its hundredths neighbours, past the halfway point 2.845. The pattern needs the neighbour on the far side of halfway.",
    },
    hints: [
      "The context sets the place: hundredths. Which digit after the hundredths place decides?",
      "The thousandths digit is 7 - above the halfway digit 5.",
      "Round the hundredths digit up (4 becomes 5) and write the length with the unit.",
    ],
    wrongFeedback:
      "The pattern sets the place: hundredths. The deciding digit is the thousandths, 7 - past halfway - so the hundredths digit rounds up: 4 becomes 5, giving 2.85 m.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Round 8,496,302 to the nearest million. (b) Round 6.095 to the nearest hundredth.",
    answer: "(a) 8,000,000 (b) 6.10", accept: ["8,000,000; 6.10", "8000000; 6.10"],
    visual: {
      kind: "numberLine",
      min: 8000000,
      max: 9000000,
      step: 500000,
      points: [
        { value: 8496302, label: "8,496,302" },
        { value: 8500000, label: "halfway: 8,500,000", tone: "attention" },
      ],
      bracket: { from: 8000000, to: 9000000, label: "neighbours: 8,000,000 and 9,000,000" },
      caption:
        "Part (a): 8,496,302 has not reached the halfway point 8,500,000. Part (b) runs the same halfway test one place finer, on 6.095 between 6.09 and 6.10 — where the halfway landing cascades.",
    },
    hints: [
      "Treat each part separately: for (a), what digit follows the millions place? For (b), what digit follows the hundredths place?",
      "(a) The hundred-thousands digit is 4 - below halfway. (b) The thousandths digit is 5 - exactly halfway, so the convention applies and the 9 in hundredths must round up, cascading to the tenths.",
      "(a) Keep the millions digit, zero the rest. (b) 6.09 + 0.01 - write the cascaded decimal with two decimal places.",
    ],
    wrongFeedback:
      "Round each part on its own. (a) The digit after the millions place is 4, so 8,496,302 rounds down to 8,000,000. (b) 6.095 sits exactly halfway, so the convention rounds it up - and the 9 in the hundredths cascades: 6.10.",
  },
];

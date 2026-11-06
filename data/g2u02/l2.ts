// Lesson G2U02 L2 - transcribed from curriculum/content/G2U02-skip-counting-money.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U02L2_GOAL =
  "I can skip count by 20s, 25s, and 50s, starting at 0 and counting on from any landing.";

export const G2U02L2_VOCAB = [
  { term: "Count by 20s", def: "counting where each number is 20 more: 0, 20, 40, 60, ..." },
  { term: "Count by 25s", def: "counting where each number is 25 more: 0, 25, 50, 75, ..." },
  { term: "Count by 50s", def: "counting where each number is 50 more: 0, 50, 100, 150, ..." },
  { term: "Step", def: "the size of the jump between one landing and the next. The step is 20 when counting by 20s." },
];

export const G2U02L2_TEACHING = {
  workedExample:
    "Count by 20s from 0: 0, 20, ___, ___. Step 1 (the step): each landing is 20 more - two whole tens at a time. Step 2 (hop): 0, 20, 40, 60. Counting by 20s sounds like counting by 2s with a zero tacked on: 2, 4, 6 -> 20, 40, 60. Step 3 (the 50s are bigger): by 50s the landings are 0, 50, 100, 150, 200 - each jump is half a hundred. Say it plainly: in this lesson these counts start at 0, and the step size is in the name. The step stays the same wherever a count starts.",
  selfExplanation: {
    prompt: "Counting by 20s sounds like counting by 2s with a zero on the end because...",
    choices: [
      "Each step of 20 is 2 tens, so the tens climb 2, 4, 6.",
      "20 and 2 are the same number with different names",
      "Each step of 20 is 1 ten, so the tens count climbs 1, 2, 3",
    ],
    answer: "Each step of 20 is 2 tens, so the tens climb 2, 4, 6.",
  },
  paired: "Count by 50s: 0, 50, 100, ___, ___ -> 150, 200",
  faded:
    "\"Count by 20s: 0, 20, 40, 60, ___\" -> 80",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 70, start: 0,
      jumps: [{ from: 0, to: 20 }, { from: 20, to: 40 }, { from: 40, to: 60 }],
      caption: "Each hop is +20 — like counting 2, 4, 6 with a zero on the end: 20, 40, 60.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 210, start: 0,
      jumps: [{ from: 0, to: 50 }, { from: 50, to: 100 }, { from: 100, to: 150 }, { from: 150, to: 200 }],
      caption: "By 50s: 50, 100, 150, 200. Each jump is half a hundred.",
    } satisfies VisualSpec,
  },
};

export const G2U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count by 20s: 0, 20, 40, ___, ___.",
    answer: "60, 80", accept: ["60,80"],
    hints: [
      "What is the step in this count?",
      "Counting by 20s sounds like counting by 2s with a zero on the end: 2, 4, then 6, then 8.",
      "After 40, the tens count is 6, then 8 - say both landings.",
    ],
    wrongFeedback: "Counting by 20s is counting by 2s with a zero on the end: after 40 comes 60, then 80.",
  },
  {
    n: 2, type: "short",
    question: "Count by 50s: 0, 50, 100, ___, ___.",
    answer: "150, 200", accept: ["150,200"],
    hints: [
      "Each jump adds how much?",
      "Each jump is half a hundred: 0, 50, 100 - the landings alternate between whole hundreds and half-hundreds.",
      "After 100 comes the half-hundred 150, then the next whole hundred - say both.",
    ],
    wrongFeedback: "Each jump is half a hundred. After 100 comes the half-hundred 150, then the next whole hundred, 200.",
  },
  {
    n: 3, type: "mc",
    question: "Which list counts by 25s?",
    choices: ["0, 25, 50, 70, 100", "0, 25, 50, 75, 100", "0, 20, 40, 60, 80", "25, 50, 75, 90"], answer: "0, 25, 50, 75, 100",
    hints: [
      "In counting by 25s, every jump must add exactly 25. Check the jumps.",
      "List A slips to a jump of 20 (50 to 70). List C counts by 20s. List D ends with a jump of 15. Only one list adds 25 every time.",
      "March the endings: 25, 50, 75, 00 - find the list that follows the loop.",
    ],
    wrongFeedback: "Counting by 25s adds exactly 25 at every jump. Only one list does that all the way: 0, 25, 50, 75, 100.",
  },
  {
    n: 4, type: "short",
    question: "Count by 25s: 0, 25, ___, ___, 100.",
    answer: "50, 75", accept: ["50,75"],
    hints: [
      "The count must land exactly on 100 at the end. How many jumps of 25 make 100?",
      "The endings loop: 25, then 50, then 75, then 00. Two landings are missing in the middle.",
      "After 25 comes 50 (25 + 25); the next landing adds 25 again - say both.",
    ],
    wrongFeedback: "The endings loop 25, 50, 75, 00. After 25 comes 50, then 75, and the count lands on 100.",
  },
  {
    n: 5, type: "short",
    question: "Each shelf holds 20 books. Count by 20s to find the books on 5 shelves: 20, 40, 60, 80, ___.",
    answer: "100 books", accept: ["100"],
    hints: [
      "Each shelf adds how many books to the count?",
      "Count one landing per shelf: shelf 1 -> 20, shelf 2 -> 40, shelf 3 -> 60, shelf 4 -> 80. One shelf is left.",
      "Add one more jump of 20 for the 5th shelf and say the total.",
    ],
    wrongFeedback: "Count one landing per shelf: 20, 40, 60, 80, and one more jump of 20 for the 5th shelf: 100 books.",
  },
  {
    n: 6, type: "short",
    question: "Count by 20s: 120, 140, ___, ___.",
    answer: "160, 180", accept: ["160,180"],
    hints: [
      "The count started past 100. Does the step change?",
      "The step stays 20: the tens digit climbs by 2 each landing - 2, 4, and on.",
      "After 140, add 20 twice and say both landings.",
    ],
    wrongFeedback: "The step stays 20 even past 100: after 140 comes 160, then 180.",
  },
  {
    n: 7, type: "mc",
    question: "Counting by 50s from 0, what number comes right after 250?",
    choices: ["260", "300", "275", "350"], answer: "300",
    hints: [
      "Each jump adds 50. Add it to 250.",
      "The landings go 200, 250, then the next whole hundred - jumps of 50 land on hundreds and half-hundreds only.",
      "250 + 50 - choose that landing.",
    ],
    wrongFeedback: "Each jump adds 50, and jumps of 50 land on hundreds and half-hundreds only: 250 + 50 = 300.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana counts by 25s: 0, 25, 50, 75, 90, 115. Is Ana right? Give the correct number?",
    answer: "100", accept: ["Ana is wrong. After 75 comes 100, not 90. The endings loop 25, 50, 75, 00 - 90 is not a landing in counting by 25s.", "No, 100", "No - 100"],
    visual: {
      kind: "numberLine",
      min: 0, max: 130,
      points: [{ value: 0, label: "0" }, { value: 25, label: "25" }, { value: 50, label: "50" }, { value: 75, label: "75" }], jumps: [{ from: 75, to: 100 }],
      caption: "Ana's landings: 0, 25, 50, 75. The next hop of 25 lands on 100 — not 90.",
    },
    hints: [
      "Check Ana's jumps one at a time. Which jump is not 25?",
      "75 to 90 is a jump of only 15. The endings must loop 25, 50, 75, 00.",
      "Add 25 to 75 and say the true landing, then judge Ana's count.",
    ],
    wrongFeedback:
      "Every jump is 25. Chant the endings - 25, 50, 75, 00 - and let the loop carry you. 90 never appears in this count.",
  },
  {
    n: 9, type: "short",
    question: "A rope is marked in jumps of 50 cm: 50, 100, 150, ___. What is the next mark?",
    answer: "200 cm", accept: ["200"],
    hints: [
      "How big is each jump along the rope?",
      "The marks land on half-hundreds and hundreds: 50, 100, 150 - the pattern climbs by 50.",
      "150 + 50 gives the next mark - say it.",
    ],
    wrongFeedback: "Each mark is 50 cm more than the one before: 150 + 50 = 200 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count by 25s: 125, 150, ___, ___.",
    answer: "175, 200", accept: ["175,200"],
    visual: {
      kind: "numberLine",
      min: 120, max: 205, start: 125,
      jumps: [{ from: 125, to: 150 }, { from: 150, to: 175 }, { from: 175, to: 200 }],
      caption: "By 25s: 125, 150, 175, 200.",
    },
    hints: [
      "The step is 25. Say the endings loop to yourself: 25, 50, 75, 00.",
      "After 150 the ending is 75, so the landing is 175; after that the ending rolls to 00.",
      "150 + 25 gives the first missing landing; add 25 once more and say both.",
    ],
    wrongFeedback: "March the endings of the 25s: they loop 25, 50, 75, 00. After 150 the endings are 75, then 00: 175, 200.",
  },
];

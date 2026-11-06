// Lesson G2U02 L1 - transcribed from curriculum/content/G2U02-skip-counting-money.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U02L1_GOAL =
  "I can skip count by 2s and by 10s, starting at any number.";

export const G2U02L1_VOCAB = [
  { term: "Skip counting", def: "counting by jumping over numbers in a steady pattern, like 2, 4, 6, 8." },
  { term: "Count by 2s", def: "counting where each number is 2 more than the one before." },
  { term: "Count by 10s", def: "counting where each number is 10 more than the one before." },
  { term: "Pattern", def: "the steady rule a count follows. In counting by 2s, the rule is \"+2 every time.\"" },
];

export const G2U02L1_TEACHING = {
  workedExample:
    "Count by 2s from 13: 13, 15, ___, ___. Step 1 (the rule): each new number is the one before it + 2. Step 2 (hop): 13 + 2 = 15; 15 + 2 = 17; 17 + 2 = 19. Step 3 (the pattern): starting on an odd number, every landing number stays odd. Say it plainly: the start can be any number. The +2 jump never changes.",
  selfExplanation: {
    prompt: "Counting by 2s from 7 gives 7, 9, 11, 13. The numbers stay odd because...",
    choices: [
      "Each jump of 2 skips one even number and lands on the next odd one",
      "Odd numbers stay odd because 7 is odd",
    ],
    answer: "Each jump of 2 skips one even number and lands on the next odd one",
  },
  paired: "Count by 2s from 26: 26, 28, ___, ___ -> 30, 32",
  faded:
    "\"Count by 2s from 51: 51, 53, 55, ___\" -> 57",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 10, max: 21, start: 13,
      jumps: [{ from: 13, to: 15 }, { from: 15, to: 17 }, { from: 17, to: 19 }],
      caption: "Hop +2 each time from 13: 15, 17, 19. Starting on an odd number, every landing stays odd.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 24, max: 34, start: 26,
      jumps: [{ from: 26, to: 28 }, { from: 28, to: 30 }, { from: 30, to: 32 }],
      caption: "By 2s from 26: 28, 30, 32.",
    } satisfies VisualSpec,
  },
};

export const G2U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count by 2s: 14, 16, ___, ___.",
    answer: "18, 20", accept: ["18,20"],
    hints: [
      "How much does each hop add in this count?",
      "Each hop adds 2: 14, then 16 - picture the marker hopping 2 steps at a time.",
      "16 + 2 gives the next landing; hop once more and say both numbers.",
    ],
    wrongFeedback: "Keep the jump steady: each hop adds 2. After 16 comes 18, then 20.",
  },
  {
    n: 2, type: "short",
    question: "Count by 10s: 23, 33, ___, ___.",
    answer: "43, 53", accept: ["43,53"],
    hints: [
      "Look at the ones digits: they stay the same. What grows?",
      "Ride down the hundred-chart column: the tens digit climbs 2, 3, and keeps climbing; the ones digit stays 3.",
      "After 33 the tens digit is 4, then 5 - say both numbers.",
    ],
    wrongFeedback: "Counting by 10s, the ones digit stays 3 and the tens digit climbs: after 33 comes 43, then 53.",
  },
  {
    n: 3, type: "mc",
    question: "Which list counts by 2s?",
    choices: ["5, 7, 9, 12", "5, 7, 9, 11", "5, 6, 7, 8", "5, 10, 15, 20"], answer: "5, 7, 9, 11",
    hints: [
      "In counting by 2s, how much does each step add? Check every step in each list.",
      "List A ends with a jump of 3. List C steps by 1. List D steps by 5. Only one list adds 2 every single time.",
      "Add 2 again and again - 5, 7, 9 - and find the list that keeps it up.",
    ],
    wrongFeedback: "Counting by 2s adds exactly 2 at every step. Only one list keeps the +2 jump all the way: 5, 7, 9, 11.",
  },
  {
    n: 4, type: "short",
    question: "Count by 10s: 7, 17, 27, ___.",
    answer: "37",
    hints: [
      "The count started at 7, not 0. Does the step size change?",
      "The ones digit stays 7 all the way down the column; only the tens digit climbs: 0, 1, 2, ...",
      "After 27 the tens digit is 3 - say the number.",
    ],
    wrongFeedback: "The step never changes, even when the count starts at 7: the ones digit stays 7 and the tens climb. After 27 comes 37.",
  },
  {
    n: 5, type: "short",
    question: "Sam counts his stickers by 2s: 32, 34, 36, ___. What does he say next?",
    answer: "38",
    hints: [
      "How big is each hop in Sam's count?",
      "The landings are all even, hopping 2 at a time: 32, 34, 36.",
      "36 + 2 - say the next landing.",
    ],
    wrongFeedback: "Each hop adds 2, and the landings stay even: after 36 comes 38.",
  },
  {
    n: 6, type: "short",
    question: "Count by 10s: 56, 66, ___, ___.",
    answer: "76, 86", accept: ["76,86"],
    hints: [
      "Name the rule of this count from the first two numbers.",
      "Down the column: tens digits 5, 6, and climbing; the ones digit stays 6.",
      "After 66 the tens digit is 7, then 8 - say both numbers.",
    ],
    wrongFeedback: "Counting by 10s, the ones digit stays 6 and the tens climb: after 66 comes 76, then 86.",
  },
  {
    n: 7, type: "mc",
    question: "Counting by 10s from 41: 41, 51, 61, 71, ___. What comes next?",
    choices: ["72", "81", "80", "61"], answer: "81",
    hints: [
      "Each step adds how much?",
      "The ones digit stays 1; the tens digits climb 4, 5, 6, 7. The next tens digit is 8.",
      "Keep the ones digit at 1 and raise the tens to 8 - choose that number.",
    ],
    wrongFeedback: "Each step adds 10: the ones digit stays 1 and the tens digit climbs to 8. The next number is 81.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam counts by 2s: 23, 25, 27, 28, 30. Is Sam right? Give the correct number?",
    answer: "29", accept: ["Sam is wrong. Counting by 2s from 23, after 27 comes 29, not 28. Starting on an odd number, every landing stays odd.", "No, 29", "No - 29"],
    hints: [
      "Sam started on an odd number. What kind of numbers should every landing be?",
      "Hop by 2 from 27: 27 + 2 lands on an odd number. 28 is even - it cannot be a landing in this count.",
      "Say the landing after 27, then judge Sam's list.",
    ],
    wrongFeedback:
      "Stop and compare: every landing in this count is odd, because each jump is +2. After 27 the landing is 29 — an even landing breaks the count.",
  },
  {
    n: 9, type: "short",
    question: "A frog hops 10 numbers at a time: 15, 25, 35, ___. Where does it land next?",
    answer: "45",
    visual: {
      kind: "numberLine",
      min: 10, max: 50, start: 15,
      jumps: [{ from: 15, to: 25 }, { from: 25, to: 35 }, { from: 35, to: 45 }],
      caption: "The frog hops 10 numbers at a time: 15, 25, 35, 45.",
    },
    hints: [
      "How far does the frog jump each hop?",
      "The ones digit stays 5; the tens digit climbs 1, 2, 3, and keeps climbing.",
      "After 35 the tens digit is 4 - say the landing.",
    ],
    wrongFeedback: "The frog jumps 10 each time: the ones digit stays 5 and the tens climb. After 35 it lands on 45.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count by 2s from 96, past 100: 96, 98, ___, ___.",
    answer: "100, 102", accept: ["100,102"],
    visual: {
      kind: "numberLine",
      min: 93, max: 105, start: 96,
      jumps: [{ from: 96, to: 98 }, { from: 98, to: 100 }, { from: 100, to: 102 }],
      caption: "By 2s from 96, past 100: 98, 100, 102.",
    },
    hints: [
      "Keep the +2 rule steady. What comes right after 98 when hopping by 2?",
      "The landings are even all the way: 96, 98, and the next even number is the whole hundred itself.",
      "98 + 2 gives the first missing number; hop once more and say both.",
    ],
    wrongFeedback: "Keep adding 2, even across 100: 96, 98, 100, 102. The count does not stop at 100.",
  },
];

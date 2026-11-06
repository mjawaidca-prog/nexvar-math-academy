// Lesson G1U02 L3 - transcribed from curriculum/content/G1U02-counting-to-100.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U02L3_GOAL =
  "I can skip count by tens: 10, 20, 30, all the way to 100.";

export const G1U02L3_VOCAB = [
  { term: "Skip count", def: "count by jumping the same amount each time." },
  { term: "Jump", def: "one hop in a skip count." },
  { term: "By tens", def: "each jump adds ten." },
  { term: "Ten", def: "a full row of a ten frame; a full row on the hundred chart." },
];

export const G1U02L3_TEACHING = {
  workedExample:
    "Skip count by 10s: 10, 20, 30, ___. What comes next? Step 1: Fill one ten frame: that is 10. Step 2: Fill another: the count jumps to 20. Fill another: 30. Step 3: Each jump adds one full ten. The next jump lands on 40.",
  selfExplanation: {
    prompt: "Each jump adds how many?",
    choices: [
      "10",
      "1",
      "5",
    ],
    answer: "10",
  },
  paired: "Skip count by 10s: 50, 60, ___. -> 70",
  faded:
    "\"Skip count by 10s: 70, 80, ___.\" -> 90",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 100, step: 10, start: 0, jumps: [{ from: 0, to: 10 }, { from: 10, to: 20 }, { from: 20, to: 30 }, { from: 30, to: 40 }], caption: "Each hop adds one full ten: 10, 20, 30, 40." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 0, max: 100, step: 10, start: 50, jumps: [{ from: 50, to: 60 }, { from: 60, to: 70 }], caption: "Keep hopping by tens: 50, 60, 70." } satisfies VisualSpec,
  },
};

export const G1U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Skip count by 10s: 10, 20, ___, 40. Write the missing number.",
    answer: "30",
    hints: [
      "How much does each jump add?",
      "Start at 10 and jump: 20 is one jump. Jump again.",
      "10, 20, ___, 40 - the missing jump lands on 3 tens: ___.",
    ],
    wrongFeedback:
      "Each jump adds a full ten: 10, 20, then 30, then 40.",
  },
  {
    n: 2, type: "short",
    question: "What number comes after 60 when you skip count by 10s?",
    answer: "70",
    hints: [
      "Are you counting by ones or jumping by tens?",
      "From 60, one jump of a full ten.",
      "60 plus one full ten lands on ___.",
    ],
    wrongFeedback:
      "Add one full ten to 60. The next jump lands on 70.",
  },
  {
    n: 3, type: "mc",
    question: "Which list skip counts by 10s?",
    choices: ["10, 20, 30, 40", "10, 11, 12, 13", "10, 20, 25, 30"], answer: "10, 20, 30, 40",
    hints: [
      "In which list does every jump add the same amount?",
      "Check list B: 10 to 11 is a jump of 1, not 10.",
      "The list where each jump adds a full ten is your answer.",
    ],
    wrongFeedback:
      "Skip counting jumps by the same amount each time. 10, 20, 30, 40 jumps by 10. 10, 11, 12, 13 counts by ones.",
  },
  {
    n: 4, type: "short",
    question: "Skip count by 10s: 50, 60, 70, ___. Write the next number.",
    answer: "80",
    hints: [
      "Say the tens in order: 10, 20, 30, ... Which tens come after 70?",
      "Each jump adds one full ten frame.",
      "After 70 comes 7 tens plus one more ten: ___.",
    ],
    wrongFeedback:
      "Keep jumping by tens: 50, 60, 70, then 80.",
  },
  {
    n: 5, type: "short",
    question: "How many jumps of 10 does it take to get from 0 to 100?",
    answer: "10 jumps", accept: ["10"],
    visual: { kind: "numberLine", min: 0, max: 100, step: 10, start: 0, jumps: [{ from: 0, to: 100, hops: 10 }], caption: "Count the hops: it takes 10 jumps of 10 to get from 0 to 100." } satisfies VisualSpec,
    hints: [
      "Count the landings: 10 is jump 1, 20 is jump 2. Keep going.",
      "Say the chain and count on your fingers: 10, 20, 30, ...",
      "The chain reaches 100 on jump number ___.",
    ],
    wrongFeedback:
      "Count the jumps: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100 - that is 10 jumps.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay skip counts by 10s: 10, 20, 30, 45, 50. What went wrong?",
    choices: ["45 is wrong. It should be 40.", "Nothing is wrong. 45 comes after 30.", "50 is wrong. It should be 45."], answer: "45 is wrong. It should be 40.",
    visual: { kind: "numberLine", min: 0, max: 100, step: 10, points: [{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 30, label: "30" }, { value: 40, label: "40", tone: "a" }, { value: 50, label: "50" }], caption: "Every landing is a whole ten. After 30, the next landing is 40 — 45 is never a skip-counting-by-10s landing." } satisfies VisualSpec,
    hints: [
      "Check each of Jay's jumps: does each one add 10?",
      "10 to 20 adds 10. 20 to 30 adds 10. 30 to 45 adds 15.",
      "The bad jump lands on 45 - it should land on the next full ten after 30: ___.",
    ],
    wrongFeedback:
      "Check each jump: 30 plus one full ten is 40. 45 is only 15 more than 30 - not a jump of 10.",
  },
  {
    n: 7, type: "short",
    question: "Skip count by 10s: 20, 30, ___, 50, 60. Write the missing number.",
    answer: "40",
    hints: [
      "Jump by tens from 30. Where do you land?",
      "One full ten past 30 fills the gap before 50.",
      "20, 30, ___, 50 - the gap is 4 tens: ___.",
    ],
    wrongFeedback:
      "Jump by tens: 20, 30, then 40, then 50.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Skip count by 10s from 0: 0, 10, ___, 30, ___, 50, 60, ___, 80, 90, ___. Write the missing numbers.",
    answer: "20, 40, 70, 100", accept: ["20,40,70,100", "20 40 70 100"],
    hints: [
      "Jump by tens and say every landing out loud.",
      "The landings are: 10, then a gap, 30, a gap, 50, 60, a gap, 80, 90, a gap.",
      "The gaps are 2 tens, 4 tens, 7 tens, and the last landing: 20, 40, 70, ___.",
    ],
    wrongFeedback:
      "Jump by tens and fill the gaps: 20 after 10, 40 after 30, 70 after 60, and 100 at the end.",
  },
];

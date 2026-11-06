// Lesson G3U04 L2 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U04L2_GOAL =
  "I can find a product by adding the same number over and over, or by skip counting on a number line. Multiplication is the shortcut for both.";

export const G3U04L2_VOCAB = [
  { term: "Repeated addition", def: "adding the same number again and again: 4 + 4 + 4 is 3 groups of 4, added out longhand." },
  { term: "Skip counting", def: "counting by a fixed step: by 2s, by 5s, by 3s. Each count lands on the next group total." },
  { term: "Multiple", def: "a number you land on when skip counting: 6, 12 and 18 are multiples of 6." },
  { term: "Jump", def: "one step on a number line. Equal jumps of 4 draw multiplication as a trip: 0, 4, 8, 12..." },
];

export const G3U04L2_TEACHING = {
  workedExample:
    "Find 6 x 4. As repeated addition: 6 groups of 4 -> 4 + 4 + 4 + 4 + 4 + 4. Add in pairs: 4 + 4 = 8; 8 + 4 = 12; 12 + 4 = 16; 16 + 4 = 20; 20 + 4 = 24. On the number line, the same work is 6 jumps of 4: 0 -> 4 -> 8 -> 12 -> 16 -> 20 -> 24. The last landing is the product: 24.",
  selfExplanation: {
    prompt: "Each jump on the number line stands for...",
    choices: [
      "One whole group - the jump size is the group size, and the number of jumps is the number of groups",
      "One single counter",
    ],
    answer: "One whole group - the jump size is the group size, and the number of jumps is the number of groups",
  },
  paired: "5 x 6 as repeated addition: 6 + 6 + 6 + 6 + 6 = 30",
  faded:
    "\"7 x 3 as jumps of 3: 0, 3, 6, 9, 12, 15, 18, ___ - the seventh jump lands on the product\" -> 21",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 24, jumps: [{ from: 0, to: 24, label: "jumps of 4", hops: 6 }], points: [{ value: 24, label: "24", tone: "result" }], caption: "6 jumps of 4: 4, 8, 12, 16, 20, 24. The last landing is the product." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 0, max: 30, step: 5, jumps: [{ from: 0, to: 30, label: "jumps of 6", hops: 5 }], points: [{ value: 30, label: "30", tone: "result" }], caption: "5 jumps of 6 land on 30: 5 × 6 = 30." } satisfies VisualSpec,
  },
};

export const G3U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 7 x 4 as repeated addition. Find the sum.",
    answer: "4 + 4 + 4 + 4 + 4 + 4 + 4 = 28", accept: ["28"],
    hints: [
      "How many addends will there be? What number repeats?",
      "The first factor counts the groups, so the group size (4) is written 7 times.",
      "Write all seven 4s, then add in pairs: 8, 12, 16, 20, 24, 28.",
    ],
    wrongFeedback:
      "Repeated addition writes the group size once for every group. 7 x 4 has 7 groups, so the 4 is written seven times. A chain of four 7s has the same total — it shows the turn-around fact, 4 x 7.",
  },
  {
    n: 2, type: "short",
    question: "Skip count by 5s to find 7 x 5.",
    answer: "35",
    visual: { kind: "numberLine", min: 0, max: 35, step: 5, jumps: [{ from: 0, to: 35, label: "jumps of 5", hops: 7 }], points: [{ value: 35, label: "35", tone: "result" }], caption: "Skip count by 5s, 7 jumps: 35." },
    hints: [
      "How many counts of 5 do you need? How will you track them?",
      "Count on your fingers: 5, 10, 15, 20, 25 - five counts used.",
      "Two more counts: 30, 35. The seventh count is the product.",
    ],
    wrongFeedback:
      "Skip counting by 5s must land 7 times — one count for each group. Track them on your fingers: 5, 10, 15, 20, 25, 30, 35. Stopping at the fifth count (25) is the usual slip.",
  },
  {
    n: 3, type: "mc",
    question: "Which shows 5 x 3?",
    choices: ["3 + 3 + 3 + 3 + 3", "5 + 5 + 5 + 5 + 5 + 5", "5 + 3", "15 + 15"], answer: "3 + 3 + 3 + 3 + 3",
    hints: [
      "5 x 3 means 5 groups of 3. Count the addends in each option before judging their size.",
      "Option B has SIX addends (six 5s = 30) - it shows 6 x 5. Option C just adds the factors.",
      "Find the option with exactly five 3s.",
    ],
    wrongFeedback:
      "Count the addends and their size before adding anything. 5 x 3 needs five addends of 3. Six 5s shows 6 x 5, and 5 + 3 just adds the factors — neither is 5 groups of 3.",
  },
  {
    n: 4, type: "short",
    question: "Start at 0 on a number line. Make 8 jumps of 2. Where do you land?",
    answer: "16",
    visual: { kind: "numberLine", min: 0, max: 16, jumps: [{ from: 0, to: 16, label: "jumps of 2", hops: 8 }], points: [{ value: 16, label: "16", tone: "result" }], caption: "8 jumps of 2 land on 16." },
    hints: [
      "Each jump adds 2. Land and say each number: where are you after 4 jumps?",
      "2, 4, 6, 8 at halfway - the jumps and the counts are the same numbers.",
      "Keep jumping: 10, 12, 14, 16. The eighth landing is the answer.",
    ],
    wrongFeedback:
      "Each jump adds 2, and there are 8 jumps. Land and count: 2, 4, 6, 8, 10, 12, 14, 16. The answer is the eighth landing — not the jump size and not the number of jumps.",
  },
  {
    n: 5, type: "short",
    question: "A tricycle has 3 wheels. How many wheels do 7 tricycles have in all? Use repeated addition to show your work.",
    answer: "21 wheels", accept: ["21", "3 + 3 + 3 + 3 + 3 + 3 + 3 = 21"],
    hints: [
      "How many groups of 3 are there?",
      "Write the group size 7 times - one for each tricycle.",
      "Add the chain in pairs and state the total with its unit.",
    ],
    wrongFeedback:
      "There are 7 groups, one for each tricycle, each of size 3. The chain writes 3 seven times: 3 + 3 + 3 + 3 + 3 + 3 + 3 = 21 wheels.",
  },
  {
    n: 6, type: "short",
    question: "Sam saves $5 every week. How much money does Sam save in 6 weeks?",
    answer: "$30", accept: ["30", "30 dollars"],
    hints: [
      "Each week adds the same amount - how many counts of 5?",
      "Track the counts on your fingers as you count by 5s.",
      "The sixth count is the total saved.",
    ],
    wrongFeedback:
      "Each week adds the same $5, so count by 5s six times: 5, 10, 15, 20, 25, 30. The sixth count is the total saved.",
  },
  {
    n: 7, type: "short",
    question: "9 x 2 = ___ (skip count to find it)",
    answer: "18",
    hints: [
      "Count by 2s. How many counts does the 9 ask for?",
      "2, 4, 6, 8, 10, 12, 14, 16 - that is eight counts.",
      "One more count lands on the product.",
    ],
    wrongFeedback:
      "9 x 2 asks for nine counts of 2. Count them off: 2, 4, 6, 8, 10, 12, 14, 16, 18. Eight counts lands on 16 — one count short of the product.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana writes: \"4 x 6 = 6 + 6 = 12, because I added the two numbers I could see.\" Find Ana's mistake and give the correct product.",
    answer: "24", accept: ["Ana added only two addends - she turned multiplication into a short addition. 4 x 6 means the group size added once for each group: 4 + 4 + 4 + 4 + 4 + 4 = 24 (or 6 + 6 + 6 + 6 = 24). Correct product: 24."],
    hints: [
      "Ana's chain has two addends. How many addends should a 4 x 6 chain have?",
      "The first factor tells the number of addends; the second tells (or the first can tell) the size. Write out the full chain for either reading.",
      "Add the full chain and compare with 12 - Ana stopped four addends early.",
    ],
    wrongFeedback:
      "Count your addends. The chain must have one addend for every group - if the multiplication says 4 groups, I should see the group size written 4 times (or the other factor written the other number of times). Two addends is an addition, not a multiplication.",
  },
  {
    n: 9, type: "short",
    question: "A frog jumps 5 cm with each jump. How far does the frog go in 8 jumps?",
    answer: "40 cm", accept: ["40"],
    visual: { kind: "numberLine", min: 0, max: 40, step: 5, jumps: [{ from: 0, to: 40, label: "jumps of 5 cm", hops: 8 }], points: [{ value: 40, label: "40 cm", tone: "result" }], caption: "8 jumps of 5 cm: 40 cm." },
    hints: [
      "Equal jumps of 5 - how many jumps land in the total?",
      "Skip count by 5 eight times, or draw 8 jumps on a number line.",
      "The eighth landing is the distance.",
    ],
    wrongFeedback:
      "Equal jumps of 5, eight of them: skip count by 5 eight times — 5, 10, 15, 20, 25, 30, 35, 40. The frog travels 40 cm, and the unit belongs in the answer.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write 8 x 5 as repeated addition. Find the product.",
    answer: "5 + 5 + 5 + 5 + 5 + 5 + 5 + 5 = 40", accept: ["40", "8 + 8 + 8 + 8 + 8 = 40"],
    visual: { kind: "numberLine", min: 0, max: 40, step: 5, jumps: [{ from: 0, to: 40, label: "jumps of 5", hops: 8 }], points: [{ value: 40, label: "40", tone: "result" }], caption: "8 jumps of 5: 5, 10, 15, 20, 25, 30, 35, 40 — that is the repeated addition 5 + 5 + 5 + 5 + 5 + 5 + 5 + 5 = 40." },
    hints: [
      "Decide your reading: 8 groups of 5, or 5 groups of 8. How many addends, and what size?",
      "Write the full chain before adding - count the addends twice.",
      "Add in pairs and state the product.",
    ],
    wrongFeedback:
      "The chain must have one addend for every group. Either reading works — eight 5s or five 8s — but a chain that stops early, or has only two addends, is an addition, not this multiplication. Count your addends before you add.",
  },
];

// Lesson G3U04 L2 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";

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
};

export const G3U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 6 x 4 as repeated addition. Find the sum.",
    answer: "4 + 4 + 4 + 4 + 4 + 4 = 24", accept: ["24"],
    hints: [
      "How many addends will there be? What number repeats?",
      "The first factor counts the groups, so the group size (4) is written 6 times.",
      "Write all six 4s, then add in pairs: 8, 12, 16, 20, 24.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Skip count by 5s to find 7 x 5.",
    answer: "35",
    hints: [
      "How many counts of 5 do you need? How will you track them?",
      "Count on your fingers: 5, 10, 15, 20, 25 - five counts used.",
      "Two more counts: 30, 35. The seventh count is the product.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "Start at 0 on a number line. Make 8 jumps of 2. Where do you land?",
    answer: "16",
    hints: [
      "Each jump adds 2. Land and say each number: where are you after 4 jumps?",
      "2, 4, 6, 8 at halfway - the jumps and the counts are the same numbers.",
      "Keep jumping: 10, 12, 14, 16. The eighth landing is the answer.",
    ],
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
    hints: [
      "Equal jumps of 5 - how many jumps land in the total?",
      "Skip count by 5 eight times, or draw 8 jumps on a number line.",
      "The eighth landing is the distance.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write 8 x 5 as repeated addition. Find the product.",
    answer: "5 + 5 + 5 + 5 + 5 + 5 + 5 + 5 = 40", accept: ["40", "8 + 8 + 8 + 8 + 8 = 40"],
    hints: [
      "Decide your reading: 8 groups of 5, or 5 groups of 8. How many addends, and what size?",
      "Write the full chain before adding - count the addends twice.",
      "Add in pairs and state the product.",
    ],
  },
];

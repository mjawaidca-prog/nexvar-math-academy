// Lesson G2U04 L4 - transcribed from curriculum/content/G2U04-comparing-ordering.md
import type { PracticeItem } from "../u04";

export const G2U04L4_GOAL =
  "I can use a balance to show if two amounts are equal or not equal.";

export const G2U04L4_VOCAB = [
  { term: "Balance", def: "a scale with two pans that shows how two amounts compare." },
  { term: "Pan", def: "the tray on each side of a balance that holds the objects." },
  { term: "Level", def: "both pans at the same height. Level pans mean the amounts are equal." },
  { term: "Tip", def: "to lean down on one side. The pan that tips down holds more." },
];

export const G2U04L4_TEACHING = {
  workedExample:
    "The left pan holds 8 cubes. The right pan holds 8 cubes. Step 1: Watch the pans: neither side drops. They sit at the same height. Step 2: Level pans mean the two amounts match exactly. Step 3: 8 is equal to 8.",
  selfExplanation: {
    prompt: "The pans are level. What does that tell us?",
    choices: [
      "The two amounts are equal",
      "The left side holds more",
    ],
    answer: "The two amounts are equal",
  },
  paired: "Left pan: 11 cubes. Right pan: 11 cubes. Level or tip? -> Level. The amounts are equal.",
  faded:
    "\"Left pan: 6 cubes. Right pan: 6 cubes. The pans are ___. The amounts are ___.\" -> level; equal",
};

export const G2U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Left pan: 7 cubes. Right pan: 7 cubes. Do the pans sit level, or does one tip?",
    answer: "level", accept: ["Level", "They sit level"],
    hints: [
      "Compare the two pan counts.",
      "7 and 7 match exactly.",
      "Matching amounts keep the pans ___.",
    ],
    wrongFeedback: "Level is what a balance shows when both sides hold the same amount.",
  },
  {
    n: 2, type: "mc",
    question: "Left pan: 12 cubes. Right pan: 9 cubes. Which pan is lower?",
    choices: ["The left pan", "The right pan", "Neither - the pans are level"],
    answer: "The left pan",
    hints: [
      "Which side holds more cubes?",
      "The pan with more is the pan that drops.",
      "The pan holding 12 is the ___ pan.",
    ],
    wrongFeedback: "Heavy side down: the pan with more cubes is the lower pan.",
  },
  {
    n: 3, type: "short",
    question: "A balance shows 15 cubes on the left and 15 on the right. Write: equal or not equal.",
    answer: "equal", accept: ["Equal"],
    hints: [
      "Do the two counts match?",
      "15 and 15 are the same amount.",
      "Matching amounts are ___ to each other.",
    ],
    wrongFeedback: "Not equal needs a difference. There is no difference between 15 and 15.",
  },
  {
    n: 4, type: "short",
    question: "Left pan: 20 cubes. Right pan: 14 cubes. Which number is greater?",
    answer: "20",
    hints: [
      "Compare the two counts, tens first.",
      "20 has 2 tens; 14 has 1 ten.",
      "The greater number is ___.",
    ],
    wrongFeedback: "On the balance, the 20 side would drop lower: 20 is greater than 14.",
  },
  {
    n: 5, type: "short",
    question: "Mia puts 11 counters on the left pan. Jon puts 9 counters on the right pan. Which pan tips down?",
    answer: "The left pan", accept: ["Left pan"],
    hints: [
      "Compare Mia's count with Jon's count.",
      "11 is greater than 9, and the greater side drops.",
      "The pan that tips down is Mia's pan, the ___ pan.",
    ],
    wrongFeedback: "Find the side with more first. That side is always the one that tips down.",
  },
  {
    n: 6, type: "mc",
    question: "Which balance sits level?",
    choices: ["8 cubes and 10 cubes", "13 cubes and 13 cubes", "6 cubes and 9 cubes"],
    answer: "13 cubes and 13 cubes",
    hints: [
      "Level needs the two amounts to match.",
      "Check each pair: 8 and 10 differ; 6 and 9 differ.",
      "The pair that matches exactly is choice ___.",
    ],
    wrongFeedback: "A level balance is a matching balance. Only one pair here matches.",
  },
  {
    n: 7, type: "short",
    question: "Two pans hold 31 cubes and 29 cubes. Write the sign: 31 ___ 29.",
    answer: ">",
    hints: [
      "Compare 31 and 29, starting with the tens.",
      "Tens: 3 against 2 - the tens already decide it.",
      "31 is greater, so the sign is ___.",
    ],
    wrongFeedback: "Compare the tens carefully: 31 has 3 tens, 29 has 2 tens. 31 is greater.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana says: \"The right pan is lower, so the right side holds fewer cubes.\" Is Ana right?",
    answer: "No, the right side holds more",
    accept: [
      "No. The pan that drops lower is carrying more. A lower right pan means the right side holds more cubes, not fewer.",
      "No",
    ],
    hints: [
      "Think of carrying two bags: which arm drops, the fuller bag's or the emptier bag's?",
      "On a balance, more weight pushes its pan down.",
      "A lower right pan means the right side holds ___, so Ana is not right.",
    ],
    wrongFeedback: "Down means more on a balance. Ana has the rule backwards.",
  },
  {
    n: 9, type: "short",
    question: "Each pan holds 25 cubes. Sam adds 1 cube to the right pan. What happens to the right pan?",
    answer: "It tips down", accept: ["Tips down", "It drops lower"],
    hints: [
      "After Sam adds, how many cubes on the right?",
      "The right now holds 26 against 25 on the left.",
      "The side with more drops, so the right pan ___.",
    ],
    wrongFeedback: "Adding a cube made the right side greater. The greater side always drops.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Left pan: 46 cubes. Right pan: 64 cubes. Which pan is lower, and what sign goes between 46 and 64?",
    answer: "The right pan is lower, and 46 < 64",
    accept: [
      "The right pan is lower (64 is greater than 46), and 46 < 64.",
      "Right pan; <",
    ],
    hints: [
      "Compare the two pan counts, tens first.",
      "64 has 6 tens; 46 has 4 tens. The pan with more drops lower.",
      "The lower pan is the ___ pan, and the sign is 46 ___ 64.",
    ],
    wrongFeedback: "Two facts, one comparison: more tens means the greater number, and the greater side sits lower.",
  },
];

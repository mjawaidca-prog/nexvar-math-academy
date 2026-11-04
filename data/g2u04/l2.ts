// Lesson G2U04 L2 - transcribed from curriculum/content/G2U04-comparing-ordering.md
import type { PracticeItem } from "../u04";

export const G2U04L2_GOAL =
  "I can compare two numbers and say greater than, less than, or equal to.";

export const G2U04L2_VOCAB = [
  { term: "Compare", def: "to look at two amounts and say how they match up." },
  { term: "Greater than", def: "more than. 47 is greater than 35." },
  { term: "Less than", def: "fewer than. 35 is less than 47." },
  { term: "Equal to", def: "exactly the same amount. 24 is equal to 24." },
];

export const G2U04L2_TEACHING = {
  workedExample:
    "Compare 47 and 35. Step 1: Look at the tens first. 47 has 4 tens; 35 has 3 tens. Step 2: 4 tens is more than 3 tens, and the ones cannot change that. Step 3: 47 is greater than 35.",
  selfExplanation: {
    prompt: "Why do we look at the tens first?",
    choices: [
      "Tens tell more about the size of a number",
      "Ones are always greater",
    ],
    answer: "Tens tell more about the size of a number",
  },
  paired: "Compare 63 and 58. -> 63 is greater (6 tens beat 5 tens).",
  faded:
    "\"Compare 82 and 79. Tens: 8 and 7. So 82 is ___ than 79.\" -> greater",
};

export const G2U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compare 38 and 45. Which number is greater?",
    answer: "45",
    hints: [
      "Which place do we check first?",
      "38 has 3 tens; 45 has 4 tens.",
      "The number with more tens is ___.",
    ],
    wrongFeedback: "If you picked 38, you may have looked at the ones. Tens are checked first.",
  },
  {
    n: 2, type: "mc",
    question: "Which sentence is true?",
    choices: ["56 is less than 48", "56 is greater than 48", "56 is equal to 48"],
    answer: "56 is greater than 48",
    hints: [
      "Check the tens of 56 and 48.",
      "5 tens against 4 tens: one side clearly has more.",
      "The true sentence says 56 is ___ than 48.",
    ],
    wrongFeedback: "Read the tens, not the ones. 56 has more tens than 48.",
  },
  {
    n: 3, type: "short",
    question: "Compare 71 and 71. Say: greater than, less than, or equal to.",
    answer: "equal to", accept: ["equal"],
    hints: [
      "Check the tens: do they tie?",
      "Check the ones: do they tie too?",
      "Tens tie and ones tie, so 71 is ___ 71.",
    ],
    wrongFeedback: "Same tens and same ones means the amounts match exactly: equal to.",
  },
  {
    n: 4, type: "short",
    question: "Which number is less: 264 or 246?",
    answer: "246",
    hints: [
      "Check the hundreds first: do they tie?",
      "The hundreds tie, so check the tens: 6 tens against 4 tens.",
      "The number with fewer tens is ___.",
    ],
    wrongFeedback: "Work left to right through the places: hundreds, then tens. The tens break this tie.",
  },
  {
    n: 5, type: "short",
    question: "Class A read 128 pages. Class B read 136 pages. Which class read more pages?",
    answer: "Class B", accept: ["B"],
    hints: [
      "Compare the two page counts place by place.",
      "Hundreds tie at 1. Tens: 2 against 3.",
      "The class with the greater count is Class ___.",
    ],
    wrongFeedback: "The ones do not decide this one. After the hundreds tie, the tens decide.",
  },
  {
    n: 6, type: "mc",
    question: "Which sentence is true?",
    choices: ["309 is greater than 390", "309 is less than 390", "309 is equal to 390"],
    answer: "309 is less than 390",
    hints: [
      "Hundreds first: 3 and 3 - a tie. What comes next?",
      "Compare the tens: 0 tens against 9 tens.",
      "The true sentence says 309 is ___ than 390.",
    ],
    wrongFeedback: "The 9 ones in 309 cannot beat 9 tens in 390. Places are checked in order.",
  },
  {
    n: 7, type: "short",
    question: "Compare 90 and 89. Which number is less?",
    answer: "89",
    hints: [
      "How many tens in each number?",
      "90 has 9 tens; 89 has 8 tens and some ones.",
      "The number with fewer tens is ___.",
    ],
    wrongFeedback: "89 looks long because of its 9 ones, but 8 tens is less than 9 tens.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam says: \"47 is greater than 51, because 7 is greater than 1.\" Is Sam right?",
    answer: "No, 47 is less than 51",
    accept: [
      "No. Sam compared the ones first. Compare tens first: 4 tens is less than 5 tens, so 47 is less than 51.",
      "No",
    ],
    hints: [
      "Which place did Sam check: tens, or ones?",
      "The rule checks tens first: 47 has 4 tens, 51 has 5 tens.",
      "With tens checked first, 47 is ___ than 51, so Sam is not right.",
    ],
    wrongFeedback: "Ones only matter when the tens tie. Here the tens decide, and they say 47 is less.",
  },
  {
    n: 9, type: "short",
    question: "A red ribbon is 74 cm long. A blue ribbon is 47 cm long. Which ribbon is longer?",
    answer: "The red ribbon", accept: ["red", "The red one"],
    hints: [
      "Compare the two lengths, tens first.",
      "74 has 7 tens; 47 has 4 tens.",
      "The longer ribbon is the one with the greater length: the ___ ribbon.",
    ],
    wrongFeedback: "The lengths end in 4 and 7, but the tens come first: 7 tens beats 4 tens.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Compare 415 and 451. Which number is greater? Say how you know.",
    answer: "451",
    accept: [
      "451. The hundreds tie at 4, and the tens break the tie: 5 tens is greater than 1 ten.",
    ],
    hints: [
      "Start at the hundreds: do they tie?",
      "Hundreds tie, so move to the tens: 1 ten against 5 tens.",
      "The greater number is the one with 5 tens: ___.",
    ],
    wrongFeedback: "Both numbers start with 4, so the hundreds cannot decide. The tens are the decider here.",
  },
];

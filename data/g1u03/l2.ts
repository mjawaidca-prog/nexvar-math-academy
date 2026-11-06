// Lesson G1U03 L2 - transcribed from curriculum/content/G1U03-comparing-sharing.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U03L2_GOAL =
  "I can say the number that is one more, two more, one less, or two less than a number.";

export const G1U03L2_VOCAB = [
  { term: "More", def: "a bigger number. One more is the next number when you count." },
  { term: "Less", def: "a smaller number. One less is the number just before." },
  { term: "Number line", def: "a line of numbers in order, from 0 to 20. Your finger can hop along it." },
];

export const G1U03L2_TEACHING = {
  workedExample:
    "What is one more than 13? Step 1: Find 13 on the number line. Step 2: Hop one step forward. Step 3: You land on 14. One more than 13 is 14.",
  selfExplanation: {
    prompt: "One more means...",
    choices: [
      "The next number when counting.",
      "Two numbers later.",
      "The number just before.",
    ],
    answer: "The next number when counting.",
  },
  paired: "What is one less than 9? -> 8",
  faded:
    "\"One more than 16 is ___.\" -> 17",
  visuals: {
    workedExample: { kind: "numberLine", min: 10, max: 17, start: 13, jumps: [{ from: 13, to: 14 }], caption: "Find 13. Hop one step forward: you land on 14. One more than 13 is 14." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 5, max: 12, start: 9, jumps: [{ from: 9, to: 8 }], caption: "One less means hop back: from 9, one hop back lands on 8." } satisfies VisualSpec,
  },
};

export const G1U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is one more than 8?",
    answer: "9",
    hints: [
      "Do you hop forward or back for \"more\"?",
      "Find 8 on the number line and hop one step forward.",
      "8, then one more lands on ___.",
    ],
    wrongFeedback:
      "One more is the very next number. Count: 8, then 9.",
  },
  {
    n: 2, type: "short",
    question: "What is one less than 12?",
    answer: "11",
    hints: [
      "Do you hop forward or back for \"less\"?",
      "Find 12 on the number line and hop one step back.",
      "12, then one step back lands on ___.",
    ],
    wrongFeedback:
      "One less is the number just before. Count back: 12, then 11.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is two more than 14?",
    choices: ["15", "16", "12"], answer: "16",
    hints: [
      "How many hops does \"two more\" ask for?",
      "Start at 14 and hop forward two times, saying each landing number.",
      "14 -> 15 -> ___.",
    ],
    wrongFeedback:
      "Hop twice from 14: 15, then 16. 15 is only one hop. 12 hops the wrong way.",
  },
  {
    n: 4, type: "short",
    question: "What is two less than 10?",
    answer: "8",
    hints: [
      "How many hops back is \"two less\"?",
      "Start at 10 on the number line and hop back twice.",
      "10 -> 9 -> ___.",
    ],
    wrongFeedback:
      "Hop back twice from 10: 9, then 8.",
  },
  {
    n: 5, type: "short",
    question: "A ten frame has 6 dots. Ana puts 1 more dot on it. How many dots now?",
    answer: "7",
    visual: { kind: "tenFrame", filledA: 7, moved: 1, caption: "The frame held 6 dots. The ringed dot is the 1 more that Ana put on: now there are 7." } satisfies VisualSpec,
    hints: [
      "Is the frame getting more dots or fewer dots?",
      "Ana adds 1, so count one more from 6.",
      "6, and one more is ___.",
    ],
    wrongFeedback:
      "One more than 6 is the next number: 7.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"One less than 5 is 6.\" What is one less than 5?",
    answer: "4", accept: ["Sam went the wrong way"],
    visual: { kind: "numberLine", min: 2, max: 8, start: 5, jumps: [{ from: 5, to: 4 }], caption: "One less means hop BACK. From 5, one hop back lands on 4. Sam hopped the wrong way, to 6." } satisfies VisualSpec,
    hints: [
      "Should \"one less\" land on a bigger or a smaller number?",
      "Sam landed on 6, which is BIGGER than 5. Less goes the other way, back along the line.",
      "From 5, one step back lands on ___ - that is one less.",
    ],
    wrongFeedback:
      "Less means smaller - count back. From 5, one step back lands on 4. Sam counted forward instead.",
  },
  {
    n: 7, type: "short",
    question: "What is two more than 17?",
    answer: "19",
    hints: [
      "How many hops forward is \"two more\"?",
      "Start at 17 and hop, hop.",
      "17 -> 18 -> ___.",
    ],
    wrongFeedback:
      "Hop twice from 17: 18, then 19.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "What is one more than 19?",
    answer: "20",
    hints: [
      "What number comes right after 19 when you count?",
      "Say the end of the counting order out loud: ...17, 18, 19, ...",
      "19, and one more is ___.",
    ],
    wrongFeedback:
      "The next number after 19 is 20 - the top of our number line.",
  },
];

// Lesson ONG7U04 L2 - ON G7 C1.1 (patterns in real-life contexts; compare
// linear growing patterns by constant rates and initial values) and C1.4
// (create and describe patterns to illustrate relationships among integers).
import type { PracticeItem } from "../u04";
import type { ONG7U04LessonData } from "./index";

export const ONG7U04L2_GOAL =
  "I can describe growing, shrinking and repeating patterns, compare linear patterns by their constant rate and starting value, and extend patterns that use integers.";

export const ONG7U04L2_VOCAB = [
  { term: "Constant rate", def: "the fixed amount a linear pattern changes by from one term to the next, such as +4 each time or -3 each time." },
  { term: "Initial value", def: "the starting value of a pattern - the value before any growth or shrinking is applied (term 1 in a term list, or the starting amount in a context)." },
  { term: "Term", def: "one value in a pattern, named by its position: term 1, term 2, term 3, and so on." },
  { term: "Shrinking pattern", def: "a pattern whose terms decrease by the constant rate each time, such as 20, 16, 12, 8 with rate -4." },
];

export const ONG7U04L2_TEACHING: ONG7U04LessonData["teaching"] = {
  workedExample:
    "A community hall in Guelph rents chairs. The cost pattern for tables is: 1 table seats 5 people, and each extra table adds 4 seats: 5, 9, 13, 17, ... The initial value is 5 (the first term) and the constant rate is +4. A second hall starts at 8 and adds 3 each time: 8, 11, 14, 17, ... Comparing them: the first hall starts lower (5 < 8) but grows faster (+4 > +3), and the two patterns tie at term 4 (both 17). To find any term, start from the initial value and add the rate once for each step after the first: term 6 of the first pattern is 5 + 5 x 4 = 25.",
  selfExplanation: {
    prompt: "Why does the first hall's pattern catch up to the second hall's pattern even though it starts lower?",
    choices: [
      "Because it has the larger constant rate, so it gains more at every step",
      "Because both patterns use odd numbers in every one of their terms",
      "Because the first term is always the smallest term in any pattern",
    ],
    answer: "Because it has the larger constant rate, so it gains more at every step",
  },
  paired:
    "A pattern starts at 30 and shrinks by 5 each term: 30, 25, 20, 15, ... What is term 6? -> Start at 30 and apply the rate -5 five times (for the five steps after term 1): 30 - 25 = 5. Term 6 is 5.",
  faded:
    "A pattern has initial value 7 and constant rate +6: 7, 13, 19, ___, ... -> 25",
};

export const ONG7U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The pattern 24, 19, 14, 9, ... is best described as...",
    choices: ["A growing pattern", "A shrinking pattern", "A repeating pattern"],
    answer: "A shrinking pattern",
    hints: [
      "Are the terms getting larger, smaller, or cycling back?",
      "Each term is 5 less than the one before.",
      "The terms decrease, so it is a shrinking pattern.",
    ],
    wrongFeedback: "Each term is 5 less than the previous term (rate -5), so the terms decrease: it is a shrinking pattern.",
  },
  {
    n: 2, type: "short",
    question: "Extend the integer pattern: -8, -3, 2, 7, ___",
    answer: "12", accept: ["12 degrees", "twelve"],
    hints: [
      "Find the constant rate first: from -8 to -3 is +5.",
      "Keep adding 5, crossing zero as you go.",
      "7 + 5 = 12.",
    ],
    wrongFeedback: "The constant rate is +5: -8 + 5 = -3, -3 + 5 = 2, 2 + 5 = 7, so the next term is 7 + 5 = 12.",
  },
  {
    n: 3, type: "mc",
    question: "Pattern A: 4, 7, 10, 13, ... Pattern B: 4, 9, 14, 19, ... Both start at 4. Which pattern grows faster, and why?",
    choices: ["Pattern B, because its constant rate is +5, larger than Pattern A's +3", "Pattern A, because it reaches 13 sooner in the list", "They grow at the same rate because they start at the same value"],
    answer: "Pattern B, because its constant rate is +5, larger than Pattern A's +3",
    hints: [
      "Compare the constant rates, not the starting values - the starts are equal here.",
      "Pattern A adds 3 each time; Pattern B adds 5 each time.",
      "The larger rate grows faster: Pattern B with +5.",
    ],
    wrongFeedback: "Both patterns have initial value 4, so the comparison is decided by the rate: Pattern B adds 5 each term while Pattern A adds 3, so Pattern B grows faster.",
  },
  {
    n: 4, type: "short",
    question: "A sapling in Thunder Bay is 34 cm tall and grows 3 cm each week. How tall is it after 6 weeks of growth?",
    answer: "52 cm", accept: ["52", "52 centimetres"],
    hints: [
      "Start with the initial value 34, then add the rate 6 times.",
      "Growth = 6 x 3 = 18 cm.",
      "34 + 18 = 52 cm.",
    ],
    wrongFeedback: "Initial value 34 cm plus 6 weeks at 3 cm per week: 34 + 6 x 3 = 34 + 18 = 52 cm.",
  },
  {
    n: 5, type: "short",
    question: "Find the missing term in the integer pattern: -15, -9, ___, 3, 9",
    answer: "-3", accept: ["-3 degrees", "negative three"],
    hints: [
      "Find the constant rate: from -15 to -9 is +6.",
      "Apply +6 starting from -9.",
      "-9 + 6 = -3. Check: -3 + 6 = 3, which matches.",
    ],
    wrongFeedback: "The constant rate is +6. The missing term is -9 + 6 = -3, and it checks: -3 + 6 = 3, the next given term.",
  },
  {
    n: 6, type: "mc",
    question: "Which pattern is a repeating pattern?",
    choices: ["2, 4, 6, 8, 2, 4, 6, 8, ...", "3, 6, 9, 12, 15, ...", "20, 17, 14, 11, ..."],
    answer: "2, 4, 6, 8, 2, 4, 6, 8, ...",
    hints: [
      "A repeating pattern cycles through the same core of terms again and again.",
      "Look for a block of terms that starts over.",
      "2, 4, 6, 8 repeats as a block.",
    ],
    wrongFeedback: "A repeating pattern cycles through the same core again and again: 2, 4, 6, 8, then 2, 4, 6, 8 again. The others grow or shrink steadily without repeating.",
  },
  {
    n: 7, type: "short",
    question: "A pattern has initial value 11 and constant rate +6. What is term 5?",
    answer: "35", accept: ["35 points", "thirty-five"],
    hints: [
      "Term 5 is four steps after term 1.",
      "11 + 4 x 6 = ?",
      "11 + 24 = 35.",
    ],
    wrongFeedback: "From term 1 to term 5 there are 4 steps of +6: 11 + 4 x 6 = 11 + 24 = 35.",
  },
  {
    n: 8, type: "short",
    question: "(a) What is the constant rate of the pattern 2, 7, 12, 17, ...? (b) What is term 8?",
    answer: "(a) 5 (b) 37", accept: ["5; 37", "+5; 37", "(a) +5 (b) 37"],
    gate: true, gateLabel: "Gate - computed value",
    hints: [
      "(a) Subtract consecutive terms. (b) Term 8 is seven steps after term 1.",
      "(a) 7 - 2 = 5. (b) 2 + 7 x 5 = ?",
      "(a) 5. (b) 37.",
    ],
    wrongFeedback: "(a) Each term is 5 more than the one before, so the constant rate is +5. (b) Term 8 = 2 + 7 x 5 = 2 + 35 = 37.",
  },
  {
    n: 9, type: "short",
    question: "A tank holds 50 L and drains at a constant rate: 50, 42, 34, 26, ... What is the 5th term of this shrinking pattern?",
    answer: "18 L", accept: ["18", "18 litres"],
    hints: [
      "Find the constant rate: 42 - 50 = -8.",
      "The 5th term is one more step of -8 after 26.",
      "26 - 8 = 18 L.",
    ],
    wrongFeedback: "The constant rate is -8 L each step. Continuing from the 4th term: 26 - 8 = 18, so the 5th term is 18 L.",
  },
  {
    n: 10, type: "short",
    question: "Liam says the integer pattern -4, -1, 2, 5, ... has constant rate +3 and term 6 equal to 14. (a) Is his rate correct? Answer yes or no. (b) What is the correct term 6?",
    answer: "(a) Yes (b) 11", accept: ["yes; 11", "Yes - 11", "(a) Yes (b) 11"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: [
      "(a) Check the differences: -1 - (-4) = 3. (b) Keep adding 3: term 5, then term 6.",
      "Terms: -4, -1, 2, 5, 8, ...",
      "(a) Yes, the rate is +3. (b) Term 6 is 11, not 14.",
    ],
    wrongFeedback: "(a) The differences are +3 each time, so the rate +3 is correct: Yes. (b) Continuing: term 5 is 8 and term 6 is 11. Liam added the rate too many times - term 6 is 11.",
  },
];

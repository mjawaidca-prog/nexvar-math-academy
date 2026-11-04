// Lesson G7U01 L1 - transcribed from curriculum/content/G7U01-L1-divisibility-by-2-5-10.md
import type { PracticeItem } from "../u04";

export const G7U01L1_GOAL =
  "I can decide whether a whole number is divisible by 2, by 5, or by 10 just by looking at its last digit - and I can explain why only the last digit matters.";

export const G7U01L1_VOCAB = [
  { term: "Divisible", def: "a number is divisible by another if it divides into it exactly, with no remainder. 14 is divisible by 2; 15 is not." },
  { term: "Last digit (units digit)", def: "the digit in the ones place: in 4,386 it is 6." },
  { term: "Even number", def: "a whole number divisible by 2. It ends in 0, 2, 4, 6 or 8." },
  { term: "Factor", def: "a whole number that divides another exactly. 5 is a factor of 35." },
];

export const G7U01L1_TEACHING = {
  workedExample:
    "Is 4,386 divisible by 2? Step 1: Split the number: 4,386 = 4,380 + 6. The 4,380 part is made of hundreds and tens - every hundred and every ten is even, so that part is always divisible by 2. Step 2: Only the last digit can block divisibility. The last digit is 6. Step 3: 6 is even, so 4,386 is divisible by 2. (Check: 4,386 / 2 = 2,193.) Say it plainly: hundreds and tens are always divisible by 2, so the 2-test is a test of the last digit only.",
  selfExplanation: {
    prompt: "Why can we ignore all the digits except the last one when testing for divisibility by 2?",
    choices: [
      "Because the hundreds-and-tens part is always divisible by 2, so only the last digit can leave a remainder",
      "Because the other digits are too big to check",
    ],
    answer: "Because the hundreds-and-tens part is always divisible by 2, so only the last digit can leave a remainder",
  },
  paired: "Is 7,531 divisible by 2? -> No - the last digit, 1, is odd; the 7,530 part is fine, the 1 is left over.",
  faded:
    "\"9,204: last digit is ___, which is even, so 9,204 ___ divisible by 2\" -> 4; is",
};

export const G7U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 4,386 divisible by 2? Answer yes or no, and name the digit that decides it.",
    answer: "Yes", accept: ["Yes - the last digit, 6, is even", "Yes, the last digit 6 is even"],
    hints: [
      "Which digit does the 2-test look at?",
      "Cover all digits except the last on the place-value chart: only 6 remains to check.",
      "Last digit 6 is even, so yes, divisible by 2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Is 7,245 divisible by 5? Answer yes or no, and name the digit that decides it.",
    answer: "Yes", accept: ["Yes - the last digit, 5", "Yes, the last digit is 5"],
    hints: [
      "What last digits pass the 5-test?",
      "Counting by 5s ends in 5, 0, 5, 0... - is 5 one of the landing digits?",
      "Last digit is 5, one of the two passing digits, so yes.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 10?",
    choices: ["4,352", "4,325", "4,320", "4,305"], answer: "4,320",
    hints: [
      "What must the last digit be for the 10-test?",
      "Check each option's last digit: 2, 5, 0, 5.",
      "Only 4,320 ends in 0, so only it is divisible by 10.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Is 9,173 divisible by 2? By 5? Give both answers.",
    answer: "No; no", accept: ["No, no", "Neither", "No and no"],
    hints: [
      "What is the last digit, and which tests can a 3 pass?",
      "On the number line, counting by 2s and by 5s never lands on a number ending in 3.",
      "3 is odd (fails 2) and is not 0 or 5 (fails 5). No to both.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A juice company packs 1,250 juice boxes into crates of 10. Will every box fit exactly, with no crate partly filled? How do you know without dividing?",
    answer: "Yes", accept: ["Yes - 1,250 ends in 0, so it passes the 10-test (125 full crates)", "Yes, 125 full crates"],
    hints: [
      "Which test matches \"crates of 10\"?",
      "Look only at the last digit of 1,250.",
      "Last digit 0 -> divisible by 10 -> exact fit, 1,250 / 10 = 125 crates.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A mystery number is divisible by 2 AND by 5. What must its last digit be?",
    answer: "0",
    hints: [
      "List the last digits that pass the 2-test. Now the ones that pass the 5-test. Which digit is on both lists?",
      "2-test: 0, 2, 4, 6, 8. 5-test: 0, 5. Compare the lists.",
      "The only digit on both lists is 0.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which statement about 68,405 is TRUE?",
    choices: ["It is divisible by 2 and 5", "It is divisible by 5 but not by 2", "It is divisible by 2 but not by 5", "It is divisible by 10"], answer: "It is divisible by 5 but not by 2",
    hints: [
      "Test the last digit, 5, against each rule.",
      "5 passes the 5-test only; it is odd, so it fails the 2-test and the 10-test.",
      "Divisible by 5, not by 2 (and not by 10).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"5,310 is NOT divisible by 5, because only numbers ending in 5 are divisible by 5 - numbers ending in 0 don't count.\" Find Priya's mistake and give the correct verdict for 5,310.",
    answer: "It IS divisible by 5", accept: ["Priya forgot half the rule. Numbers ending in 0 OR 5 are divisible by 5. 5,310 ends in 0, so it IS divisible by 5 (and by 2 and by 10 as well).", "5,310 is divisible by 5"],
    hints: [
      "Count by 5s past 5,300: what are the last digits as you count?",
      "Counting by 5s alternates last digits 5, 0, 5, 0 - 0 is a landing digit.",
      "The 5-test passes last digits 0 and 5. 5,310 ends in 0, so it is divisible by 5.",
    ],
    wrongFeedback:
      "Counting by 5s lands on 5, 10, 15, 20... the last digits alternate 5, 0, 5, 0. So the 5-test passes two digits: 0 and 5.",
  },
  {
    n: 9, type: "short",
    question: "A school prints 2,468 raffle tickets and wants to bundle them in packs of 5 with none left over. Can it be done? Use a divisibility test, not long division.",
    answer: "No", accept: ["No - 2,468 ends in 8, which fails the 5-test"],
    hints: [
      "Which test decides \"packs of 5 with none left over\"?",
      "Only the last digit matters: check 8 against the 5-test's passing digits, 0 and 5.",
      "8 is not 0 or 5, so 2,468 is not divisible by 5; there would be tickets left over.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write the smallest 4-digit number that is divisible by 2, by 5, and by 10 all at once.",
    answer: "1,000", accept: ["1000"],
    hints: [
      "From Q6, what must the last digit be?",
      "The number must end in 0. Now make the first three digits as small as possible for a 4-digit number.",
      "Smallest 4-digit number ending in 0 is 1,000 - and ending in 0 passes all three tests.",
    ],
  },
];

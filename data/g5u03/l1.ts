// Lesson G5U03 L1 - transcribed from curriculum/content/G5U03-divisibility.md
import type { PracticeItem } from "../u04";

export const G5U03L1_GOAL =
  "I can decide whether a whole number is divisible by 2, by 5, or by 10 just by looking at its last digit - and I can explain why only the last digit matters.";

export const G5U03L1_VOCAB = [
  { term: "Divisible", def: "a number is divisible by another if it divides into it exactly, with no remainder. 14 is divisible by 2; 15 is not." },
  { term: "Remainder", def: "what is left over when a division does not come out exact. In 15 / 2, the remainder is 1." },
  { term: "Even number", def: "a whole number divisible by 2. It ends in 0, 2, 4, 6 or 8." },
  { term: "Factor", def: "a whole number that divides another exactly. 5 is a factor of 35." },
];

export const G5U03L1_TEACHING = {
  workedExample:
    "Is 5,284 divisible by 2? Step 1: Split the number: 5,284 = 5,280 + 4. The 5,280 part is made of thousands, hundreds and tens - every thousand, hundred and ten is even, so that part is always divisible by 2. Step 2: Only the last digit can block divisibility. The last digit is 4. Step 3: 4 is even, so 5,284 is divisible by 2. (Check: 5,284 / 2 = 2,642.) Say it plainly: thousands, hundreds and tens are always divisible by 2, so the 2-test is a test of the last digit only.",
  selfExplanation: {
    prompt: "Why can we ignore all the digits except the last one when testing for divisibility by 2?",
    choices: [
      "Because the thousands-hundreds-tens part is always divisible by 2, so only the last digit can leave a remainder",
      "Because the other digits are too big to check",
    ],
    answer: "Because the thousands-hundreds-tens part is always divisible by 2, so only the last digit can leave a remainder",
  },
  paired: "Is 7,531 divisible by 2? -> No - the last digit, 1, is odd; the 7,530 part is fine, the 1 is left over.",
  faded:
    "\"9,206: last digit is ___, which is even, so 9,206 ___ divisible by 2\" -> 6; is",
};

export const G5U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 3,486 divisible by 2? Answer yes or no, and name the digit that decides it.",
    answer: "Yes", accept: ["Yes - the last digit, 6, is even", "Yes, the last digit 6 is even"],
    hints: [
      "Which digit does the 2-test look at?",
      "Cover all digits except the last on the place-value chart: only 6 remains to check.",
      "Last digit 6 is even, so the 2-test passes.",
    ],
    wrongFeedback:
      "Do not divide the whole number. Cover every digit except the last: only 6 is left to check, and 6 is even.",
  },
  {
    n: 2, type: "short",
    question: "Is 7,215 divisible by 5? Answer yes or no, and name the digit that decides it.",
    answer: "Yes", accept: ["Yes - the last digit, 5", "Yes, the last digit is 5"],
    hints: [
      "What last digits pass the 5-test?",
      "Counting by 5s ends in 5, 0, 5, 0... - is 5 one of the landing digits?",
      "Last digit is 5, one of the two passing digits, so the 5-test passes.",
    ],
    wrongFeedback:
      "The 5-test reads only the last digit. Counting by 5s lands on numbers ending in 5 or 0 - 5 is one of them.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 10?",
    choices: ["5,432", "5,435", "5,430", "5,405"], answer: "5,430",
    hints: [
      "What must the last digit be for a multiple of 10?",
      "Check each option's last digit: 2, 5, 0, 5.",
      "Only the third option ends in 0, so only it can be a multiple of 10.",
    ],
    wrongFeedback:
      "A multiple of 10 must end in 0 - it has to pass the 2-test and the 5-test at the same time. Only one option ends in 0.",
  },
  {
    n: 4, type: "short",
    question: "Is 9,274 divisible by 2? By 5? Give both answers.",
    answer: "Yes; no", accept: ["Yes, no", "Yes and no"],
    hints: [
      "What is the last digit, and which tests can a 4 pass?",
      "On the number line, counting by 2s lands on 4-endings; counting by 5s never does.",
      "4 is even (passes 2) and is not 0 or 5 (fails 5).",
    ],
    wrongFeedback:
      "Check the tests one at a time. Last digit 4 is even, so the 2-test passes. But 4 is not 0 or 5, so the 5-test fails.",
  },
  {
    n: 5, type: "short",
    question: "A sticker company packs 1,480 stickers into sheets of 10. Will every sticker fit exactly, with no sheet partly filled? How do you know without dividing?",
    answer: "Yes", accept: ["Yes - 1,480 ends in 0, so it is divisible by 10 (148 full sheets)", "Yes, 148 full sheets"],
    hints: [
      "Which check matches \"sheets of 10\"?",
      "Look only at the last digit of 1,480.",
      "Last digit 0 -> divisible by 10 -> exact fit, 1,480 / 10 = 148 sheets.",
    ],
    wrongFeedback:
      "Sheets of 10 means the question is 'divisible by 10?' Look only at the last digit of 1,480.",
  },
  {
    n: 6, type: "short",
    question: "Using the 2-test, the 5-test and the ending-in-0 pattern: which of 2, 5, 10 divide 640?",
    answer: "All three: 2, 5 and 10", accept: ["All three", "2, 5 and 10"],
    hints: [
      "List the last digits that pass the 2-test. Now the ones that pass the 5-test. Is 0 on both lists?",
      "2-test: 0, 2, 4, 6, 8. 5-test: 0, 5. Compare with the last digit of 640.",
      "The last digit, 0, passes the 2-test and the 5-test, so 640 is divisible by 2, 5 and 10.",
    ],
    wrongFeedback:
      "640 ends in 0. Run each check on that last digit: 0 is even, and 0 is one of the 5-test's passing digits.",
  },
  {
    n: 7, type: "mc",
    question: "Which statement about 83,605 is TRUE?",
    choices: ["It is divisible by 2 and 5", "It is divisible by 5 but not by 2", "It is divisible by 2 but not by 5", "It is divisible by 10"], answer: "It is divisible by 5 but not by 2",
    hints: [
      "Test the last digit, 5, against each rule.",
      "5 passes the 5-test only; it is odd, so it fails the 2-test and cannot be a multiple of 10.",
      "Divisible by 5, not by 2 (and not by 10).",
    ],
    wrongFeedback:
      "The last digit is 5. It passes the 5-test, but 5 is odd, so it fails the 2-test - and a number that fails the 2-test cannot be divisible by 10.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam says: \"6,420 is NOT divisible by 5, because only numbers ending in 5 are divisible by 5 - numbers ending in 0 don't count.\" Find Liam's mistake and give the correct verdict for 6,420.",
    answer: "It IS divisible by 5", accept: ["Liam forgot half the rule. Numbers ending in 0 OR 5 are divisible by 5. 6,420 ends in 0, so it IS divisible by 5 (and by 2 and by 10 as well).", "6,420 is divisible by 5"],
    hints: [
      "Count by 5s past 6,400: what are the last digits as you count?",
      "Counting by 5s alternates last digits 5, 0, 5, 0 - 0 is a landing digit.",
      "The 5-test passes last digits 0 and 5. 6,420 ends in 0, so it passes the 5-test.",
    ],
    wrongFeedback:
      "Count by 5s: 5, 10, 15, 20... the last digits alternate 5, 0, 5, 0. So 0 IS a passing last digit for the 5-test. Now give the verdict for 6,420.",
  },
  {
    n: 9, type: "short",
    question: "A bakery packs muffins into boxes of 5. They baked 3,284 muffins. Can every muffin be packed with no box partly filled? Use a divisibility test, not long division.",
    answer: "No", accept: ["No - 3,284 ends in 4, which fails the 5-test"],
    hints: [
      "Which test decides \"boxes of 5 with none left over\"?",
      "Only the last digit matters: check 4 against the 5-test's passing digits, 0 and 5.",
      "4 is not 0 or 5, so 3,284 is not divisible by 5; some muffins would be left over.",
    ],
    wrongFeedback:
      "Boxes of 5 means 'divisible by 5?' Only the last digit matters: check 4 against the 5-test's passing digits, 0 and 5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write the largest 3-digit number that is divisible by 2, by 5, and by 10 all at once.",
    answer: "990",
    hints: [
      "What must the last digit be, from the Chunk B pattern?",
      "The number must end in 0. Now make the first two digits as large as possible.",
      "The largest 3-digit number ending in 0 is 990 - and ending in 0 passes all three checks.",
    ],
    wrongFeedback:
      "From the paired problem: the number must end in 0. Now make the first two digits as large as possible for a 3-digit number.",
  },
];

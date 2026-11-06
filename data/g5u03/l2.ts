// Lesson G5U03 L2 - transcribed from curriculum/content/G5U03-divisibility.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U03L2_GOAL =
  "I can decide whether a number is divisible by 3 by adding its digits - and I can use the patterns we noticed for 9, 6 and 4 while investigating, without mixing up which tests are rules.";

export const G5U03L2_VOCAB = [
  { term: "Digit sum", def: "the sum of all the digits of a number. The digit sum of 4,215 is 4 + 2 + 1 + 5 = 12." },
  { term: "Multiple", def: "a number you land on when counting by another number. 12 is a multiple of 3." },
  { term: "Divisibility test", def: "a quick check that tells whether a number is divisible by another, without doing the division." },
  { term: "Pattern", def: "something we notice happening again and again while investigating. A pattern is a clue; a generalized test is a rule we are sure of." },
];

export const G5U03L2_TEACHING = {
  workedExample:
    "Is 2,718 divisible by 3? Step 1: Here is why the trick works. 100 = 99 + 1 and 10 = 9 + 1: every hundred and every ten splits into a multiple of 3 plus 1 left over. So each digit leaves that many 1s over, and the leftovers add up to the digit sum. Step 2: Digit sum of 2,718: 2 + 7 + 1 + 8 = 18. Step 3: 18 is a multiple of 3, so 2,718 is divisible by 3. (Check: 2,718 / 3 = 906.) Say it plainly: for the 3-test, ignore the size of the number - add its digits. If the digit sum is a multiple of 3, the number is a multiple of 3.",
  selfExplanation: {
    prompt: "Why does the 3-test use the digit sum instead of the last digit?",
    choices: [
      "Because every ten and hundred leaves 1 left over when split by 3, so the leftovers are exactly the digits added together",
      "Because 3 is an odd number",
      "Because the last digit only works for divisors that divide 10",
    ],
    answer: "Because every ten and hundred leaves 1 left over when split by 3, so the leftovers are exactly the digits added together",
  },
  paired: "Is 5,431 divisible by 3? -> No - digit sum 5 + 4 + 3 + 1 = 13, and 13 is not a multiple of 3.",
  faded:
    "\"6,204: digit sum is 6 + 2 + 0 + 4 = ___, which ___ a multiple of 3, so 6,204 ___ divisible by 3\" -> 12; is; is",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "read",
      number: "2,718",
      caption:
        "2,718 on the chart — for the 3-test, no digit is ringed, because EVERY digit counts: each ten and hundred leaves 1 over when split by 3, so the leftovers are the digits themselves. Digit sum: 2 + 7 + 1 + 8 = 18, a multiple of 3 — 2,718 is divisible by 3.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "read",
      number: "5,431",
      caption:
        "5,431, all four digits in play. Digit sum: 5 + 4 + 3 + 1 = 13 — not a multiple of 3, so 5,431 is not divisible by 3.",
    } satisfies VisualSpec,
  },
};

export const G5U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use the digit-sum test: is 4,215 divisible by 3? Show the digit sum.",
    answer: "Yes", accept: ["Yes - digit sum 4 + 2 + 1 + 5 = 12, a multiple of 3", "Yes, digit sum 12"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "4,215",
      caption:
        "4,215 on the chart. The 3-test never reads one digit alone — add all four digits, then ask whether that sum is a multiple of 3.",
    },
    hints: [
      "What does the 3-test add up?",
      "Write the digits of 4,215 in a row and add them one at a time.",
      "4 + 2 + 1 + 5 = 12, and 12 is a multiple of 3.",
    ],
    wrongFeedback:
      "The 3-test never looks at the last digit alone. Add ALL the digits first, then ask: is that sum a multiple of 3?",
  },
  {
    n: 2, type: "short",
    question: "Use the digit-sum test: is 6,473 divisible by 3? Show the digit sum.",
    answer: "No", accept: ["No - digit sum 6 + 4 + 7 + 3 = 20, not a multiple of 3", "No, digit sum 20"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "6,473",
      caption:
        "6,473 on the chart. Add the digits in pairs — (6 + 4) and (7 + 3) — then hold the total up against the multiples of 3: 18, 21.",
    },
    hints: [
      "Which sum decides the 3-test?",
      "Add the digits of 6,473 in pairs: (6 + 4) and (7 + 3).",
      "The digit sum is 20; 20 sits between the multiples 18 and 21, so it is not a multiple of 3.",
    ],
    wrongFeedback:
      "Add the digits again slowly: 6 + 4 = 10, + 7 = 17, + 3 = 20. Now check 20 against the multiples of 3: 18, 21 - 20 is not one of them.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 3?",
    choices: ["5,132", "5,142", "5,152", "5,162"], answer: "5,142",
    hints: [
      "What must be true of the digit sum?",
      "The four digit sums are 11, 12, 13, 14 - find the multiple of 3.",
      "Only 12 is a multiple of 3, and it belongs to the second option.",
    ],
    wrongFeedback:
      "Run the digit sum on each option: 11, 12, 13, 14. Only one of those sums is a multiple of 3.",
  },
  {
    n: 4, type: "short",
    question: "Use divisibility tests to decide: is 3 a factor of 8,214? Is 5 a factor of 8,214?",
    answer: "3 is a factor; 5 is not", accept: ["3 is a factor (digit sum 15); 5 is not (ends in 4)", "3 yes; 5 no"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "8,214",
      caption:
        "8,214 faces two different tests: for the factor 3, every digit on the chart is added; for the factor 5, only the last digit is read. Keep the two tests separate.",
    },
    hints: [
      "Which test decides the factor 3? Which decides the factor 5?",
      "For 3: 8 + 2 + 1 + 4. For 5: last digit 4.",
      "Digit sum 15 passes the 3-test; last digit 4 fails the 5-test.",
    ],
    wrongFeedback:
      "Two different tests here. For 3, add the digits: 8 + 2 + 1 + 4. For 5, look at the last digit only.",
  },
  {
    n: 5, type: "short",
    question: "A tournament organizer puts 1,248 players into teams of 3. Will every player be on a team, with no team short a player? Use the digit-sum test.",
    answer: "Yes", accept: ["Yes - digit sum 1 + 2 + 4 + 8 = 15, a multiple of 3 (416 teams)", "Yes, 416 teams"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "1,248",
      caption:
        "Teams of 3 ask: is 1,248 divisible by 3? Add every digit on the chart — the sum, not the size of the number, decides.",
    },
    hints: [
      "Which generalized test matches \"teams of 3\"?",
      "Add the digits of 1,248: 1 + 2 + 4 + 8.",
      "The digit sum is 15, a multiple of 3, so the teams come out even.",
    ],
    wrongFeedback:
      "Teams of 3 means 'divisible by 3?' Add the digits of 1,248 and check whether the sum is a multiple of 3.",
  },
  {
    n: 6, type: "short",
    question: "While investigating, Maya noticed: when the digit sum is a multiple of 9, the number seems to be divisible by 9. Test her pattern on 7,245: what does the pattern predict, and does division confirm it?",
    answer: "Yes - the pattern predicts it and division confirms it", accept: ["Digit sum 7 + 2 + 4 + 5 = 18, a multiple of 9, so the pattern predicts yes - and 7,245 / 9 = 805 confirms it", "Yes, confirmed (805)"],
    hints: [
      "What does Maya's pattern tell you to compute first?",
      "Add the digits of 7,245, then divide 7,245 by 9 to check.",
      "Digit sum 18 is a multiple of 9, and the division comes out exact at 805.",
    ],
    wrongFeedback:
      "First do what the pattern says: add the digits. Then do the real division to check whether the pattern held this time.",
  },
  {
    n: 7, type: "short",
    question: "Our class noticed: a number divisible by both 2 and 3 seems to be divisible by 6. Test the pattern on 5,314. Does it pass both tests?",
    answer: "No", accept: ["No - 5,314 is even, but its digit sum is 13, not a multiple of 3, so it fails the 3-test and is not divisible by 6", "No, it fails the 3-test"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "5,314",
      caption:
        "5,314 under the class's 6-pattern, which needs BOTH tests: the last digit for the 2-test, and every digit added for the 3-test. One pass is not enough.",
    },
    hints: [
      "What are the two tests inside the 6-pattern?",
      "Last digit 4: even, so the 2-test passes. Now the digit sum: 5 + 3 + 1 + 4.",
      "The digit sum is 13, so the 3-test fails - the pattern needs both tests to pass.",
    ],
    wrongFeedback:
      "The 6-pattern needs BOTH tests to pass. Check the 2-test with the last digit, then the 3-test with the digit sum - one pass is not enough.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jonah says: \"4,213 is divisible by 3 because it ends in 3, and 3 is divisible by 3.\" Find Jonah's mistake and give the correct verdict for 4,213.",
    answer: "NOT divisible by 3", accept: ["Jonah used the last digit, but the 3-test uses the digit sum: 4 + 2 + 1 + 3 = 10, not a multiple of 3. 4,213 is NOT divisible by 3.", "Not divisible by 3"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "4,213",
      caption:
        "4,213 on the chart. Jonah read only its last digit — that is the 2-test's and 5-test's move, not the 3-test's. Add all four digits and judge the sum.",
    },
    hints: [
      "Jonah looked at the last digit. What should the 3-test look at instead?",
      "Add the digits of 4,213: 4 + 2 + 1 + 3.",
      "The digit sum is 10, not a multiple of 3, so the number fails the 3-test.",
    ],
    wrongFeedback:
      "Which test reads the last digit, and which test adds the digits? Jonah mixed them up. Add the digits of 4,213, then give the verdict.",
  },
  {
    n: 9, type: "short",
    question: "Our class noticed a pattern: a number seems to be divisible by 4 when its last two digits form a number divisible by 4. A rope 7,532 cm long is cut into 4 equal pieces. Does the pattern predict the cuts come out even? Confirm with division.",
    answer: "Yes", accept: ["Last two digits 32, and 32 / 4 = 8, so the pattern predicts yes - 7,532 / 4 = 1,883 confirms it", "Yes, confirmed (1,883)"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "7,532",
      caption:
        "7,532 under the class's 4-pattern, which reads only the last TWO digits — the tens and ones at the right of the chart. Divide that two-digit number by 4, then confirm with the full division.",
    },
    hints: [
      "For the 4-pattern, which digits do you look at?",
      "The last two digits are 32. Divide 32 by 4.",
      "32 / 4 = 8 exactly, so the pattern predicts yes; the full division gives 1,883.",
    ],
    wrongFeedback:
      "For the 4-pattern, look at only the last two digits: 32. Is 32 divisible by 4? Then divide 7,532 by 4 to confirm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find the missing digit: 4,7_2 is divisible by 3. Give one possible digit, and show the digit sum that proves it works.",
    answer: "2", accept: ["2 - digit sum 4 + 7 + 2 + 2 = 15, a multiple of 3", "2 (also 5 or 8)", "5", "8"],
    hints: [
      "Write the digit sum with a blank: 4 + 7 + ? + 2.",
      "The known digits total 13. Which totals - 15, 18, 21 - are multiples of 3?",
      "13 + the missing digit must be 15, 18 or 21, so the digit is 2, 5 or 8; any one of them works.",
    ],
    wrongFeedback:
      "You need 4 + 7 + the missing digit + 2 = 13 + the missing digit to be a multiple of 3. Count up from 13 to the next multiples of 3: 15, 18, 21. What digit makes each one?",
  },
];

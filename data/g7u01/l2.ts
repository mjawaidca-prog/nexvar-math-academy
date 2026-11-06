// Lesson G7U01 L2 - transcribed from curriculum/content/G7U01-L2-divisibility-by-3-and-9.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U01L2_GOAL =
  "I can test divisibility by 3 and by 9 using the sum of the digits - and I can explain, with tens and hundreds, why the digit sum works.";

export const G7U01L2_VOCAB = [
  { term: "Digit sum", def: "the sum of all the digits of a number. The digit sum of 4,218 is 4 + 2 + 1 + 8 = 15." },
  { term: "Multiple", def: "a number in a counting-by sequence: 12 is a multiple of 3 because 3 x 4 = 12." },
  { term: "Remainder", def: "what is left over after dividing as evenly as possible." },
  { term: "Divisible", def: "divides exactly, remainder 0 (from L1)." },
];

export const G7U01L2_TEACHING = {
  workedExample:
    "Is 4,215 divisible by 3? By 9? Step 1: Add the digits: 4 + 2 + 1 + 5 = 12. Step 2: Is 12 a multiple of 3? Yes (3 x 4 = 12). So 4,215 is divisible by 3. Step 3: Is 12 a multiple of 9? No. So 4,215 is NOT divisible by 9. Step 4 (sanity check): 4,215 / 3 = 1,405 exactly; 4,215 / 9 = 468.33... - matches. Say it plainly: for 3 and 9 you do not look at the last digit - you add ALL the digits and test the sum. If the sum is still big, add again: the digit sum of 999,999 is 54, and 5 + 4 = 9, a multiple of both 3 and 9.",
  selfExplanation: {
    prompt: "To test 7,632 for divisibility by 3, the first move is...",
    choices: [
      "Look at the last digit",
      "Add the digits: 7 + 6 + 3 + 2 = 18, then check if 18 is a multiple of 3",
      "Because the last digit of 7,632 is even, and even numbers pass the 3-test",
    ],
    answer: "Add the digits: 7 + 6 + 3 + 2 = 18, then check if 18 is a multiple of 3",
  },
  paired: "Is 5,106 divisible by 3? By 9? -> Digit sum 5 + 1 + 0 + 6 = 12 -> divisible by 3, not by 9.",
  faded:
    "\"8,214: digit sum = 8 + 2 + 1 + 4 = ___, so it is divisible by ___\" (one of 3/9) -> 15; 3 only (15 is a multiple of 3 but not of 9)",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "read",
      number: "4,215",
      caption: "For 3 and 9 there is no last-digit shortcut: the chart shows the digits themselves — 4, 2, 1, 5 — and those digits are the addends of the digit sum you test."
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "read",
      number: "5,106",
      caption: "Add the digits the chart shows: 5 + 1 + 0 + 6. The 0 still counts as a digit in the sum — then test that sum against 3 and against 9."
    } satisfies VisualSpec,
  },
};

export const G7U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the digit sum of 6,318, then say whether 6,318 is divisible by 3, by 9, by both, or by neither.",
    answer: "Digit sum 18; divisible by both 3 and 9", accept: ["18; both", "Digit sum 18; both", "Digit sum 18; divisible by both"],
    hints: [
      "What do you add for this test?",
      "Write the digits in a row with + signs: 6 + 3 + 1 + 8.",
      "6 + 3 + 1 + 8 = 18. 18 is a multiple of 9 (9 x 2) - and every multiple of 9 is a multiple of 3, so both.",
    ],
    wrongFeedback:
      "For the 3- and 9-tests you add ALL the digits: 6 + 3 + 1 + 8 = 18. 18 is a multiple of 9 (9 x 2) - and every multiple of 9 is also a multiple of 3 - so 6,318 is divisible by both.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "6,318",
      caption: "The digits in the chart — 6, 3, 1, 8 — are what you add. The sum, not any single digit, is then tested against 3 and against 9."
    },
  },
  {
    n: 2, type: "short",
    question: "Is 7,308 divisible by 9? Show the test.",
    answer: "Yes - digit sum 7 + 3 + 0 + 8 = 18, a multiple of 9", accept: ["Yes - digit sum 18", "Yes, 18"],
    hints: [
      "Which sum decides the 9-test?",
      "Add the digits one at a time: 7 + 3 = 10, + 0 = 10, + 8 = 18.",
      "18 = 9 x 2, so the digit sum is a multiple of 9, so 7,308 is divisible by 9 (and therefore by 3 too).",
    ],
    wrongFeedback:
      "The 9-test never looks at the last digit - it adds them all: 7 + 3 + 0 + 8 = 18, and 18 = 9 x 2. A digit sum that is a multiple of 9 means the answer is yes.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "7,308",
      caption: "Add every digit the chart shows, including the 0: 7 + 3 + 0 + 8. Then ask whether that sum is a multiple of 9."
    },
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 3?",
    choices: ["5,142", "5,143", "5,144", "5,146"], answer: "5,142",
    hints: [
      "What do you compute for each option?",
      "Digit sums: 5,142 -> 12, 5,143 -> 13, 5,144 -> 14, 5,146 -> 16.",
      "Only 12 is a multiple of 3, so only 5,142 is divisible by 3.",
    ],
    wrongFeedback:
      "Compute a digit sum for every option before choosing: 12, 13, 14, 16. Only 12 is a multiple of 3, so only 5,142 is divisible by 3.",
  },
  {
    n: 4, type: "short",
    question: "Is 1,111 divisible by 3? By 9? Give both answers with the digit sum.",
    answer: "Neither - digit sum is 4, which is a multiple of neither 3 nor 9", accept: ["Neither - digit sum 4", "Neither; 4"],
    hints: [
      "The digits are all 1s - what is their sum?",
      "1 + 1 + 1 + 1 = 4. Is 4 in the counting-by-3s or counting-by-9s sequence?",
      "4 is in neither sequence, so 1,111 is divisible by neither.",
    ],
    wrongFeedback:
      "Add the digits first: 1 + 1 + 1 + 1 = 4. It is the digit sum that must be a multiple of 3 or 9, and 4 is neither - so 1,111 is divisible by neither.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "1,111",
      caption: "Four digits, all 1s. Their sum is small — test it against the counting-by-3s and the counting-by-9s before answering either part."
    },
  },
  {
    n: 5, type: "short",
    question: "A school has 954 students. Can they be split into teams of 9 with no one left out? Use the digit-sum test, then give the number of teams.",
    answer: "Yes - 106 teams", accept: ["Yes - digit sum 9 + 5 + 4 = 18, a multiple of 9; 954 / 9 = 106 teams"],
    hints: [
      "Which test decides \"teams of 9, none left out\"?",
      "Add the digits of 954.",
      "9 + 5 + 4 = 18, a multiple of 9, so it divides exactly: 106 teams.",
    ],
    wrongFeedback:
      "Teams of 9 means the 9-test first: 9 + 5 + 4 = 18, a multiple of 9, so the split comes out exact. Then divide for the count itself: 954 / 9 = 106 teams.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "954",
      caption: "Teams of 9 are the 9-test: add the chart's digits, 9 + 5 + 4, and test the sum. The number of teams is a second step, after the test passes."
    },
  },
  {
    n: 6, type: "short",
    question: "What is the smallest digit you can write in the blank to make 4_2 divisible by 9?",
    answer: "3", accept: ["3 (432)"],
    hints: [
      "The digit sum must be a multiple of 9. What do the known digits add to?",
      "4 + 2 = 6. The digit sum is 6 + (blank). Which multiple of 9 can it reach?",
      "6 + blank must equal 9 (the smallest reachable multiple), so blank = 3.",
    ],
    wrongFeedback:
      "The known digits already sum to 4 + 2 = 6, so the blank has to lift the digit sum onto a multiple of 9. The smallest one it can reach is 9 itself: the blank is 9 - 6 = 3, giving 432.",
  },
  {
    n: 7, type: "short",
    question: "Is 27,645 divisible by 3? By 9? Give both answers.",
    answer: "By 3 only", accept: ["By 3 only - digit sum 2 + 7 + 6 + 4 + 5 = 24, a multiple of 3 but not of 9", "3 only"],
    hints: [
      "Five digits - add them in pairs to stay organized.",
      "(2 + 7) + (6 + 4) + 5 = 9 + 10 + 5 = 24.",
      "24 / 3 = 8 exactly, but 24 is not a multiple of 9. By 3 only.",
    ],
    wrongFeedback:
      "Add all five digits: 2 + 7 + 6 + 4 + 5 = 24. 24 is a multiple of 3 (3 x 8) but not of 9 - passing 9 is the stricter test - so 27,645 is divisible by 3 only.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "27,645",
      caption: "Five digits to add — pair them to stay organized: (2 + 7) + (6 + 4) + 5. Then test the sum against 3 and against 9 separately."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom adds the digits of 8,154, gets 18, and announces: \"18 is a multiple of 9, so 8,154 is divisible by 9 - but it is NOT divisible by 3, because the 3-test is a different test.\" Find Tom's mistake and give the correct verdict.",
    answer: "Divisible by BOTH 9 and 3", accept: ["Tom's second claim is impossible. Every multiple of 9 is also a multiple of 3 (9 = 3 x 3), so any number that passes the 9-test automatically passes the 3-test. 8,154 is divisible by BOTH 9 and 3.", "Both"],
    hints: [
      "If a number can be split into groups of 9, can those groups be re-split into groups of 3?",
      "Each group of 9 is exactly three groups of 3 - nothing is left over.",
      "Passing the 9-test forces a pass on the 3-test. Digit sum 18 works for both, so 8,154 is divisible by both.",
    ],
    wrongFeedback:
      "Every multiple of 9 is a multiple of 3, because 9 = 3 x 3. If a number splits evenly into 9s, it splits evenly into 3s. Passing the 9-test always passes the 3-test.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "8,154",
      caption: "Tom's digit sum, 18, comes from these digits: 8 + 1 + 5 + 4. The question is what passing the 9-test forces about the 3-test — every group of 9 re-splits into three groups of 3."
    },
  },
  {
    n: 9, type: "short",
    question: "A bakery packs muffins in trays of 9. It bakes 2,736 muffins. Will the trays come out exactly even, and if so, how many trays?",
    answer: "Yes - 304 trays", accept: ["Yes - digit sum 2 + 7 + 3 + 6 = 18, a multiple of 9; 2,736 / 9 = 304 trays"],
    hints: [
      "\"Trays of 9, exactly even\" - which test is that?",
      "Add the digits of 2,736.",
      "Digit sum 18 is a multiple of 9, so it divides exactly: 304 trays.",
    ],
    wrongFeedback:
      "Trays of 9 means the 9-test: 2 + 7 + 3 + 6 = 18, a multiple of 9, so the trays come out exactly even. The count is the division itself: 2,736 / 9 = 304 trays.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "2,736",
      caption: "Trays of 9, exactly even, is the 9-test: add the chart's digits first. Only if the sum is a multiple of 9 do the trays come out even."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Is 99,999 divisible by 9? By 3? Use the digit sum - twice if you need to.",
    answer: "Both - digit sum is 45, and 45 is a multiple of 9 (and of 3)", accept: ["Both - digit sum 45", "Both; 45"],
    hints: [
      "Five 9s - what is the digit sum?",
      "45. Is 45 a multiple of 9? Check the counting-by-9s: 9, 18, 27, 36, 45.",
      "45 = 9 x 5, so yes to 9 - and passing 9 means passing 3 as well.",
    ],
    wrongFeedback:
      "Add the digits first: 9 + 9 + 9 + 9 + 9 = 45. 45 is a multiple of 9 (9 x 5), so 99,999 passes the 9-test - and every number that passes 9 passes 3 as well. Both.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "99,999",
      caption: "Five 9s: the digit sum is 45, and if 45 still feels big, add again — 4 + 5 = 9. Test the sum against 9 first; the 3-test follows from it."
    },
  },
];

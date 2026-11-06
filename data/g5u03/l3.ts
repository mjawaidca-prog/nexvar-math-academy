// Lesson G5U03 L3 - transcribed from curriculum/content/G5U03-divisibility.md
import type { PracticeItem } from "../u04";

export const G5U03L3_GOAL =
  "I can explain, using multiplication, why dividing by zero is impossible - and I can use the generalized tests for 2, 3 and 5 to find factors of a number.";

export const G5U03L3_VOCAB = [
  { term: "Dividend", def: "the number being divided. In 12 / 3 = 4, the dividend is 12." },
  { term: "Divisor", def: "the number you divide by. In 12 / 3 = 4, the divisor is 3." },
  { term: "Quotient", def: "the answer to a division. In 12 / 3 = 4, the quotient is 4." },
  { term: "Impossible (undefined)", def: "a calculation with no possible answer. Division by zero is impossible: no quotient exists." },
];

export const G5U03L3_TEACHING = {
  workedExample:
    "What is 6 / 0? Step 1: Division is multiplication turned around. 12 / 3 = 4 because 4 x 3 = 12. So 6 / 0 asks: \"what number x 0 = 6?\" Step 2: Try candidates. 5 x 0 = 0. 100 x 0 = 0. EVERY number times 0 equals 0. Step 3: No number times 0 can ever give 6. The multiplication question has no answer, so 6 / 0 is impossible - we say it is undefined. Say it plainly: zero groups is not \"a very small share.\" Sharing 6 cookies among 0 people does not make smaller pieces - there are no groups at all, so there is nothing to count. And be careful not to flip it: 0 / 6 = 0 is perfectly fine, because 0 x 6 = 0 checks out.",
  selfExplanation: {
    prompt: "Why is 5 / 0 impossible, but 0 / 5 allowed?",
    choices: [
      "Division counts how many divisor-groups fit; with 0 groups there is nothing to count into, so nothing can check",
      "Because zero is not allowed anywhere in division",
      "Because you cannot share 5 things among 0 people, so the answer must be 0",
    ],
    answer: "Division counts how many divisor-groups fit; with 0 groups there is nothing to count into, so nothing can check",
  },
  paired: "Compute if possible: 9 / 0. -> Impossible - it asks \"what x 0 = 9?\", and every number x 0 = 0.",
  faded:
    "\"14 / 0 asks: what x 0 = ___? Since every number x 0 = ___, the division is ___\" -> 14; 0; impossible",
};

export const G5U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute if it can be computed: 0 / 7. If it cannot, write \"impossible\" and say why.",
    answer: "0", accept: ["0 - and it checks: 0 x 7 = 0"],
    hints: [
      "What multiplication question is 0 / 7 asking?",
      "You need a number x 7 to equal 0. What number does that?",
      "0 x 7 = 0, so the quotient exists and it is 0.",
    ],
    wrongFeedback:
      "Turn it into the multiplication question: what x 7 = 0? There IS an answer to this one - dividing zero itself is allowed.",
  },
  {
    n: 2, type: "short",
    question: "Compute if it can be computed: 8 / 0. If it cannot, write \"impossible\" and say why.",
    answer: "Impossible", accept: ["Impossible - it asks \"what x 0 = 8?\", and every number x 0 = 0, never 8"],
    hints: [
      "What multiplication question is 8 / 0 asking?",
      "Try three different numbers in the blank: a number x 0. What do they all give?",
      "Every number x 0 gives 0, never 8 - so no quotient exists.",
    ],
    wrongFeedback:
      "Turn it into the multiplication question: what x 0 = 8? Try 8, try 100 - every try gives 0. That is the problem.",
  },
  {
    n: 3, type: "mc",
    question: "Which calculation is impossible?",
    choices: ["0 / 6", "6 / 1", "6 / 0", "6 / 6"], answer: "6 / 0",
    hints: [
      "Which option has 0 as the DIVISOR?",
      "In the first option the zero is the dividend - check it by multiplication: what x 6 = 0?",
      "Only the third option divides by zero, and dividing by zero is the impossible one.",
    ],
    wrongFeedback:
      "Only one option DIVIDES BY zero. Dividing zero (the first option) is fine - check it with multiplication.",
  },
  {
    n: 4, type: "short",
    question: "Explain with multiplication: why is 7 / 0 impossible?",
    answer: "No number x 0 can equal 7", accept: ["7 / 0 would need a number with that number x 0 = 7, but every number x 0 = 0, so no such number exists", "Every number times 0 equals 0, never 7"],
    hints: [
      "Rewrite 7 / 0 as \"what x 0 = ?\"",
      "What is 5 x 0? What is 1,000 x 0?",
      "Every product with 0 is 0, so nothing can make 7 - that is the whole explanation.",
    ],
    wrongFeedback:
      "Start your explanation with the multiplication question 7 / 0 is asking. What does every candidate answer give when multiplied by 0?",
  },
  {
    n: 5, type: "short",
    question: "Five friends share a plate of 0 cookies. How many cookies does each friend get? Is this calculation possible?",
    answer: "0 cookies each - yes, it is possible", accept: ["0 cookies each - yes, it is possible: 0 / 5 = 0, and 0 x 5 = 0 checks it", "0 each; possible"],
    hints: [
      "Write the division for \"0 cookies shared by 5 friends.\"",
      "The zero is the amount shared, not the number of friends. Check with multiplication: what x 5 = 0?",
      "0 x 5 = 0, so each friend gets 0 - possible.",
    ],
    wrongFeedback:
      "Sharing nothing is still sharing. The division is 0 / 5 - the zero is the dividend, not the divisor. Check it: what x 5 = 0?",
  },
  {
    n: 6, type: "short",
    question: "Which of 2, 3, 5 are factors of 7,530? Use all three generalized tests.",
    answer: "All three: 2, 3 and 5", accept: ["All three", "2, 3 and 5"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "7,530",
      highlightPlace: "ones",
      caption:
        "7,530 with the last digit ringed: that 0 settles the 2-test and the 5-test at once. The 3-test remains — add every digit on the chart and judge the sum.",
    },
    hints: [
      "Start with the last digit: which two tests does it settle?",
      "Last digit 0 settles 2 and 5. Remaining: the 3-test - add 7 + 5 + 3 + 0.",
      "Digit sum 15 is a multiple of 3, so all three tests pass.",
    ],
    wrongFeedback:
      "Run the tests one by one. Last digit 0: what does that say about 2 and about 5? Now add the digits for the 3-test: 7 + 5 + 3 + 0.",
  },
  {
    n: 7, type: "mc",
    question: "Which number has 3 as a factor but NOT 5?",
    choices: ["4,215", "4,218", "4,220", "4,225"], answer: "4,218",
    hints: [
      "Which options does the 5-test eliminate immediately?",
      "The first, third and fourth options end in 5, 0, 5. Only the second ends in neither. Now confirm it with the digit sum.",
      "The second option's digit sum is 4 + 2 + 1 + 8 = 15, a multiple of 3 - so it has 3 as a factor but not 5.",
    ],
    wrongFeedback:
      "Filter with the 5-test first: A, C and D end in 5, 0, 5, so all three have 5 as a factor and are out - whatever their digit sums (12, 8, 13). Only B is left, and its digit sum 4 + 2 + 1 + 8 = 15 confirms 3 is a factor.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara says: \"0 / 0 = 1, because a number divided by itself is always 1.\" Find Sara's mistake and give the correct verdict for 0 / 0.",
    answer: "Impossible (undefined)", accept: ["The \"number divided by itself\" rule needs a multiplication question with ONE answer. 0 / 0 asks \"what x 0 = 0?\" - and EVERY number answers it (1 x 0 = 0, 7 x 0 = 0, ...), so there is no single quotient. 0 / 0 is impossible (undefined).", "0 / 0 is impossible"],
    hints: [
      "If 0 / 0 = 1, the check is 1 x 0 = 0. Now check 2 the same way: 2 x 0 = ?",
      "2 x 0 = 0 as well - and so does every number. What does a division need that this one lacks?",
      "A division needs exactly ONE quotient; here every number qualifies, so 0 / 0 has no answer.",
    ],
    wrongFeedback:
      "Test Sara's answer: if 0 / 0 = 1, then 1 x 0 should equal 0 - it does. But 2 x 0 also equals 0, and so does 9 x 0. A division must have exactly one answer. What went wrong?",
  },
  {
    n: 9, type: "short",
    question: "A school has 2,715 students. Can they be split evenly into groups of 5? Into groups of 3? Use divisibility tests.",
    answer: "Both yes", accept: ["Both yes - ends in 5 (groups of 5: 543); digit sum 2 + 7 + 1 + 5 = 15 (groups of 3: 905)", "Yes; yes"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "2,715",
      highlightPlace: "ones",
      caption:
        "2,715 with the last digit ringed: the ringed 5 is what the groups-of-5 test reads. Groups of 3 run a different test — add all four digits.",
    },
    hints: [
      "Which test matches groups of 5? Which matches groups of 3?",
      "Last digit 5 for the first; digit sum 2 + 7 + 1 + 5 for the second.",
      "Ends in 5, so divisible by 5; digit sum 15, so divisible by 3. Both splits work.",
    ],
    wrongFeedback:
      "Groups of 5: read the last digit. Groups of 3: add the digits. Run the two tests separately and answer both parts.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Is 9,405 divisible by 2, by 3, by 5? Give all three answers, naming the test you used for each.",
    answer: "By 2: no. By 3: yes. By 5: yes", accept: ["By 2: no (ends in 5, odd). By 3: yes (digit sum 9 + 4 + 0 + 5 = 18). By 5: yes (ends in 5)", "No; yes; yes"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "9,405",
      highlightPlace: "ones",
      caption:
        "9,405, three tests, three answers. The ringed last digit settles two of them; the digit sum — every digit on the chart added — settles the third. Name the test beside each verdict.",
    },
    hints: [
      "Name the three tests you will run.",
      "Last digit 5: settle 2 and 5. Digit sum: 9 + 4 + 0 + 5.",
      "Odd last digit fails 2; digit sum 18 passes 3; last digit 5 passes 5.",
    ],
    wrongFeedback:
      "Three tests, three answers. Last digit first: what does 5 tell the 2-test and the 5-test? Then add the digits for the 3-test: 9 + 4 + 0 + 5.",
  },
];

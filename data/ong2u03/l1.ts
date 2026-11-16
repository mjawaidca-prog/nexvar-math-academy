// Lesson ONG2U03 L1 - ON G2 B1.7 "recognize that one third and two sixths of
// the same whole are equal, in fair-sharing contexts."
import type { PracticeItem } from "../u04";
import type { ONG2U03LessonData } from "./index";

export const ONG2U03L1_GOAL =
  "I can show that one third and two sixths of the same whole are equal amounts when sharing fairly.";

export const ONG2U03L1_VOCAB = [
  { term: "Fair share", def: "a share where everyone gets exactly the same amount." },
  { term: "One third (1/3)", def: "one of 3 equal parts of a whole." },
  { term: "One sixth (1/6)", def: "one of 6 equal parts of a whole. A sixth is half the size of a third." },
  { term: "Equal amounts", def: "amounts that are worth the same, even if they are cut into a different number of pieces." },
];

export const ONG2U03L1_TEACHING: ONG2U03LessonData["teaching"] = {
  workedExample:
    "Three friends in Kingston share 1 pizza fairly. The pizza is cut into 3 equal slices, so each friend gets 1 slice: 1/3 of the pizza. Now picture the same pizza cut into 6 equal smaller slices instead. To share fairly among 3 friends, each friend takes 2 of the small slices: 2/6 of the pizza. Did anyone get more pizza the second time? No - each friend's 2 small slices cover exactly the same amount of pizza as 1 big slice. So 1/3 and 2/6 of the same whole are equal. Cutting a whole into more, smaller pieces does not make the amount bigger.",
  selfExplanation: {
    prompt: "Why are 1/3 and 2/6 of the same pizza the same amount?",
    choices: [
      "Because 3 and 6 are both even numbers, and even numbers always match",
      "Because the numbers 1 and 2 are both small numbers that look alike",
      "Because 2 small slices cover the same part of the pizza as 1 big slice",
    ],
    answer: "Because 2 small slices cover the same part of the pizza as 1 big slice",
  },
  paired:
    "A granola bar is shared fairly by 3 children. Cut into thirds, each child gets 1/3. Cut into sixths, each child takes 2 pieces. -> Each child gets 2/6, and 2/6 covers the same amount as 1/3.",
  faded:
    "One whole ribbon is cut into 6 equal pieces. Two of the pieces put together are the same length as ___ of the ribbon cut into thirds. -> 1/3",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        { label: "1/3", parts: 3, shaded: 1 },
        { label: "2/6", parts: 6, shaded: 2 },
      ],
      caption: "The top bar shows 1 of 3 equal parts shaded. The bottom bar shows 2 of 6 equal parts shaded. The shaded parts cover the same length, so 1/3 = 2/6.",
    },
  },
};

export const ONG2U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean to share fairly?",
    choices: [
      "The oldest person gets the biggest piece",
      "Everyone gets exactly the same amount",
      "One person gets all of it",
    ],
    answer: "Everyone gets exactly the same amount",
    hints: [
      "Think about the word fair.",
      "In a fair share, nobody gets more than anyone else.",
      "Pick the choice where all the amounts are the same.",
    ],
    wrongFeedback:
      "Sharing fairly means every person gets exactly the same amount. If one person gets a bigger piece, the sharing is not fair.",
  },
  {
    n: 2, type: "short",
    question: "Three friends share 9 marbles fairly. How many marbles does each friend get? (This is 1/3 of 9.)",
    answer: "3", accept: ["3 marbles", "three"],
    hints: [
      "Share 9 marbles into 3 equal groups.",
      "Count by 3s: how many groups of 3 make 9?",
      "9 shared into 3 equal groups gives 3 in each group.",
    ],
    wrongFeedback:
      "Sharing 9 fairly among 3 friends means 3 equal groups. 9 = 3 + 3 + 3, so each friend gets 3 marbles. That is 1/3 of 9.",
  },
  {
    n: 3, type: "mc",
    question: "A whole cake is cut into 6 equal pieces. How many of these pieces cover the same amount as 1/3 of the cake?",
    choices: ["1 piece", "2 pieces", "3 pieces"],
    answer: "2 pieces",
    hints: [
      "A third is a big piece. A sixth is half as big.",
      "It takes 2 small sixths to cover 1 bigger third.",
      "2 sixths cover the same amount as 1 third.",
    ],
    wrongFeedback:
      "Each sixth is half the size of each third, so you need 2 sixths to cover the same amount as 1 third. That is why 2/6 = 1/3.",
  },
  {
    n: 4, type: "short",
    question: "The bars show 1/3 and 2/6 of the same whole. Use the bars to help you: what is 2/6 of 12 stickers?",
    answer: "4", accept: ["4 stickers", "four"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "1/3", parts: 3, shaded: 1 },
        { label: "2/6", parts: 6, shaded: 2 },
      ],
      caption: "Two bars for the same whole: 1 of 3 parts shaded on top, 2 of 6 parts shaded below. The shaded lengths match.",
    },
    hints: [
      "First find 1/6 of 12: share 12 into 6 equal groups.",
      "12 shared into 6 groups is 2 in each group, so 1/6 of 12 is 2.",
      "2/6 means 2 of those groups: 2 x 2 = 4.",
    ],
    wrongFeedback:
      "Share 12 stickers into 6 equal groups: each group has 2 stickers, so 1/6 of 12 is 2. Then 2/6 is 2 groups: 2 x 2 = 4 stickers. Notice 1/3 of 12 is also 4 - the amounts match.",
  },
  {
    n: 5, type: "mc",
    question: "True or false: 1/3 and 2/6 of the same granola bar are the same amount.",
    choices: ["True", "False"],
    answer: "True",
    hints: [
      "Picture the bar cut into 3 big pieces, then into 6 small pieces.",
      "Two small pieces cover one big piece.",
      "The amounts cover the same part of the bar, so the statement is true.",
    ],
    wrongFeedback:
      "True. Cutting the same bar into sixths makes smaller pieces, but 2 of those small pieces cover exactly the same amount as 1 third. Same whole, same amount.",
  },
  {
    n: 6, type: "short",
    question: "Three friends share 1 sandwich fairly. The sandwich is cut into 6 equal pieces. How many pieces does each friend take?",
    answer: "2", accept: ["2 pieces", "two"],
    hints: [
      "Share 6 pieces fairly among 3 friends.",
      "6 pieces in 3 equal groups - how many in each group?",
      "6 shared by 3 is 2 pieces each.",
    ],
    wrongFeedback:
      "There are 6 pieces and 3 friends. 6 shared into 3 equal groups is 2 pieces per friend. Each friend's 2 pieces are 2/6 of the sandwich - the same as 1/3.",
  },
  {
    n: 7, type: "mc",
    question: "What is 1/3 of 6 counters, and what is 2/6 of 6 counters?",
    choices: [
      "1/3 of 6 is 2, and 2/6 of 6 is 2",
      "1/3 of 6 is 3, and 2/6 of 6 is 1",
      "1/3 of 6 is 2, and 2/6 of 6 is 6",
    ],
    answer: "1/3 of 6 is 2, and 2/6 of 6 is 2",
    hints: [
      "For 1/3 of 6, share 6 into 3 equal groups.",
      "For 2/6 of 6, share 6 into 6 groups of 1, then take 2 groups.",
      "Both ways give 2 - the amounts are equal.",
    ],
    wrongFeedback:
      "1/3 of 6: 6 shared into 3 groups is 2 in each group. 2/6 of 6: 6 shared into 6 groups is 1 in each group, and 2 groups make 2. Both give 2, which shows 1/3 and 2/6 are equal amounts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "What is 2/6 of 18 grapes?",
    answer: "6", accept: ["6 grapes", "six"],
    hints: [
      "Share 18 grapes into 6 equal groups first.",
      "18 shared into 6 groups is 3 grapes in each group, so 1/6 of 18 is 3.",
      "2/6 is 2 groups: 2 x 3 = 6.",
    ],
    wrongFeedback:
      "Share 18 into 6 equal groups: 18 = 6 groups of 3, so each group (1/6) is 3 grapes. 2/6 is 2 groups: 2 x 3 = 6 grapes. Check: 1/3 of 18 is also 6.",
  },
  {
    n: 9, type: "mc",
    question: "Which pair of fractions shows the same amount of the same whole?",
    choices: [
      "1/3 and 1/6",
      "1/3 and 2/6",
      "2/6 and 5/6",
    ],
    answer: "1/3 and 2/6",
    hints: [
      "Only one pair covers the same part of a whole.",
      "2 small sixths cover 1 bigger third.",
      "1/3 and 2/6 cover the same amount.",
    ],
    wrongFeedback:
      "1/6 is only half of 1/3, and 5/6 is much more than 2/6. The equal pair is 1/3 and 2/6: 2 sixths cover exactly the same amount as 1 third of the same whole.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Nia says: '2/6 is bigger than 1/3, because 2 is bigger than 1 and 6 is bigger than 3.' Is Nia correct?",
    choices: [
      "Yes, she is correct",
      "No - 1/3 and 2/6 of the same whole are equal",
    ],
    answer: "No - 1/3 and 2/6 of the same whole are equal",
    hints: [
      "Bigger numbers in a fraction do not always mean a bigger amount.",
      "Sixths are smaller pieces than thirds. How many sixths cover one third?",
      "2 sixths cover exactly 1 third, so the amounts are equal, not bigger.",
    ],
    wrongFeedback:
      "Nia is not correct. Sixths are smaller pieces than thirds, and 2 of those smaller pieces cover exactly the same amount as 1 third of the same whole. So 2/6 is equal to 1/3, not bigger.",
  },
];

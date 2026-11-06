// Lesson G3U11 L1 - transcribed from curriculum/content/G3U11-sequences.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U11L1_GOAL =
  "I can tell whether a number is even or odd by pairing it up and by looking at its last digit, and I can name the position of a term in a sequence with ordinal numbers like 1st, 2nd, 3rd and 4th.";

export const G3U11L1_VOCAB = [
  { term: "Sequence", def: "a list of numbers written in a certain order. Each number in the list follows the one before it." },
  { term: "Term", def: "one number in a sequence. In 3, 6, 9, the number 6 is a term." },
  { term: "Even number", def: "a number whose counters pair up with none left over. Even numbers end in 0, 2, 4, 6 or 8." },
  { term: "Odd number", def: "a number whose counters pair up with one left over. Odd numbers end in 1, 3, 5, 7 or 9." },
];

export const G3U11L1_TEACHING = {
  workedExample:
    "Is 14 even or odd? Is 15? Step 1: Pair the counters. 14 counters make 7 pairs with none left over, so 14 is even. Step 2: 15 counters make 7 pairs with 1 left over, so 15 is odd. Step 3: Check the last digits. 14 ends in 4 - an even digit. 15 ends in 5 - an odd digit. The last digit always gives the same answer as pairing. Number-line picture: the even numbers are every second landing when you count by 2s from 0: 0, 2, 4, 6, 8, 10 ... The odd numbers are the landings in between. Say it plainly: only the LAST digit decides even or odd. The other digits do not matter.",
  selfExplanation: {
    prompt: "Why is 23 odd?",
    choices: [
      "It ends in 3 - an odd digit, so its counters leave one left over",
      "Because both of its digits are odd",
    ],
    answer: "It ends in 3 - an odd digit, so its counters leave one left over",
  },
  paired: "Is 38 even or odd? Say how you know. -> Even - it ends in 8, and its counters make 19 pairs with none left over",
  faded:
    "\"A number ends in 7. Its counters pair up with ___ left over, so the number is ___.\" -> 1; odd",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: -2, max: 12, step: 2, start: 0,
      points: [
        { value: 0, label: "0" },
        { value: 2, label: "2" },
        { value: 4, label: "4" },
        { value: 6, label: "6" },
        { value: 8, label: "8" },
        { value: 10, label: "10" },
      ],
      jumps: [{ from: 0, to: 10, label: "count by 2s", hops: 5 }],
      caption: "Counting by 2s from 0 lands only on the even numbers: 0, 2, 4, 6, 8, 10. The odd numbers are the landings in between — and pairing agrees: 14 makes 7 pairs with none left over, 15 leaves 1 over.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 32, max: 42, step: 2,
      points: [
        { value: 34, label: "34" },
        { value: 36, label: "36" },
        { value: 38, label: "38", tone: "a" },
        { value: 40, label: "40" },
      ],
      jumps: [{ from: 34, to: 40, hops: 3 }],
      caption: "38 is a landing when you count by 2s, so 38 is even — it ends in 8, and its counters make 19 pairs with none left over.",
    } satisfies VisualSpec,
  },
};

export const G3U11L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the next two terms of this even-number sequence: 12, 14, 16, ___, ___.",
    answer: "18, 20",
    visual: {
      kind: "numberLine",
      min: 10, max: 22, step: 2,
      points: [
        { value: 12, label: "12" },
        { value: 14, label: "14" },
        { value: 16, label: "16" },
        { value: 18, label: "?", tone: "attention" },
        { value: 20, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 12, to: 16, hops: 2 }],
      caption: "The even numbers grow by 2 each time. The next two landings are marked ?.",
    },
    hints: [
      "How does this sequence grow - what is added each time?",
      "Each term is 2 more than the one before; on the number line the jumps are all +2.",
      "After 16 comes 16 + 2, then add 2 once more.",
    ],
    wrongFeedback:
      "The even numbers grow by 2 each time. Land on every second number: after 16 comes 18, then 20.",
  },
  {
    n: 2, type: "short",
    question: "Is 47 even or odd? Tell how the last digit decides.",
    answer: "Odd - 47 ends in 7, and numbers ending in 1, 3, 5, 7, 9 are odd", accept: ["Odd", "odd (ends in 7)"],
    hints: [
      "Which digit decides even or odd - the first digit or the last digit?",
      "Look at the ones place: 47 ends in 7, and 7 is an odd digit.",
      "Numbers ending in 1, 3, 5, 7, 9 are odd, and 47 ends in 7, so 47 is ___.",
    ],
    wrongFeedback:
      "Only the last digit (the ones place) decides. Do not look at the 4 - look at the 7.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is odd?",
    choices: ["26", "40", "33", "58"], answer: "33",
    hints: [
      "Check the last digit of each choice.",
      "Even numbers end in 0, 2, 4, 6, 8 - cross out every choice ending in one of those.",
      "26, 40 and 58 end in even digits; only one choice ends in 3.",
    ],
    wrongFeedback:
      "Check the last digit of each choice. 26, 40 and 58 end in even digits; only one choice ends in an odd digit, 3.",
  },
  {
    n: 4, type: "short",
    question: "Write the next odd number after 39.",
    answer: "41",
    visual: {
      kind: "numberLine",
      min: 37, max: 43,
      points: [
        { value: 39, label: "39 — odd", tone: "a" },
        { value: 40, label: "40 — even" },
        { value: 41, label: "?", tone: "attention" },
      ],
      caption: "Odd and even take turns: 39 is odd, 40 is even, so the next odd number skips over 40 — it is marked ?.",
    },
    hints: [
      "Is 39 odd, and what number comes right after it as you count?",
      "Odd numbers are every second number: 39 is odd, 40 is even, so the next odd number skips over 40.",
      "The next odd number after 39 is 39 + 2.",
    ],
    wrongFeedback:
      "39 is odd and 40 is even. Odd numbers come every second number, so skip over 40.",
  },
  {
    n: 5, type: "short",
    question: "Mia pairs up her 17 pencils. One pencil is left without a partner. Is 17 even or odd?",
    answer: "Odd", accept: ["odd"],
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [2, 2, 2, 2, 2, 2, 2, 2],
      leftover: 1,
      caption: "Mia's 17 pencils in pairs: 8 pairs, and 1 pencil left over in the dashed box. One left over means odd.",
    },
    hints: [
      "When counters pair up with 1 left over, is the number even or odd?",
      "Picture the pencils: 8 pairs and 1 single pencil left over.",
      "A number with one left over after pairing is odd, so 17 is ___.",
    ],
    wrongFeedback:
      "If pairing leaves one left over, the number is odd. 17 makes 8 pairs with 1 left over.",
  },
  {
    n: 6, type: "short",
    question: "In the sequence 9, 18, 27, 36, 45, what is the 4th term?",
    answer: "36",
    hints: [
      "Count the terms one by one and label their positions as you go.",
      "9 is the 1st term, 18 is the 2nd, 27 is the 3rd - keep counting positions.",
      "The term right after the 3rd (27) is in the 4th position.",
    ],
    wrongFeedback:
      "Label the positions as you count: 9 is 1st, 18 is 2nd, 27 is 3rd, and the next term is the 4th.",
  },
  {
    n: 7, type: "mc",
    question: "In the sequence 10, 20, 30, 40, 50, the 3rd term is:",
    choices: ["20", "30", "40", "3"], answer: "30",
    hints: [
      "The answer is a term from the list, not a count - label each term with its position first.",
      "10 is the 1st term and 20 is the 2nd, so find the term carrying the label \"3rd.\"",
      "Count: 1st = 10, 2nd = 20, 3rd = the next term in line.",
    ],
    wrongFeedback:
      "The question asks for a TERM, not the number 3. Count terms: 10 (1st), 20 (2nd), 30 (3rd). Option D is the position, not the term.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jay says 30 is odd because 3 is odd. Find Jay's mistake.",
    answer: "Even and odd are decided by the LAST digit, not the first digit. 30 ends in 0, so 30 is even.",
    accept: ["The last digit decides; 30 ends in 0, so 30 is even", "30 is even"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 15, cols: 2,
      caption: "30 counters pair up into 15 pairs with none left over — 30 is even. The last digit agrees: 30 ends in 0. Jay read the FIRST digit; only the last digit decides.",
    },
    hints: [
      "Jay looked at the 3 in 30. Which digit SHOULD decide even or odd?",
      "Test 30 with pairs: 30 counters make 15 pairs with none left over.",
      "The last digit of 30 is 0, and numbers ending in 0 are always even - Jay's claim fails on the ones place.",
    ],
    wrongFeedback:
      "Jay read the first digit. Pair 30 counters: they make 15 pairs with none left over - that is the test, and the last digit 0 agrees.",
  },
  {
    n: 9, type: "short",
    question: "Five runners finish in this order: Sam, Kim, Lee, Pat, Jo. Who finished in 4th place?",
    answer: "Pat", accept: ["pat"],
    hints: [
      "Count the runners in finishing order and give each one a position word.",
      "Sam is 1st, Kim is 2nd, Lee is 3rd - the next name gets the next position.",
      "The runner right after the 3rd (Lee) finished 4th.",
    ],
    wrongFeedback:
      "Give each runner a position word in order: Sam 1st, Kim 2nd, Lee 3rd, and the next runner is 4th.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Look at the sequence 6, 12, 18, 24, 30. (a) Is every term even or odd? (b) What is the 5th term? (c) The number 18 is in which position?",
    answer: "(a) Every term is even (b) 30 (c) 3rd",
    accept: ["Even; 30; 3rd", "even, 30, 3rd", "(a) even (b) 30 (c) 3rd"],
    visual: {
      kind: "numberLine",
      min: 4, max: 32,
      points: [
        { value: 6, label: "6" },
        { value: 12, label: "12" },
        { value: 18, label: "18" },
        { value: 24, label: "24" },
        { value: 30, label: "30" },
      ],
      jumps: [{ from: 6, to: 30, label: "+6", hops: 4 }],
      caption: "Count the landings in order — each landing is one term, so the 5th landing is the 5th term. Every landing here is a multiple of 6.",
    },
    hints: [
      "Do the parts in order: first check every last digit, then count positions.",
      "Every term ends in an even digit (6, 2, 8, 4, 0). For (c), label the terms: 6 is 1st, 12 is 2nd.",
      "(b) The 5th term is the last one written. (c) Keep labelling - the label you reach at 18 is its position.",
    ],
    wrongFeedback:
      "(a) Check the last digits: 6, 2, 8, 4, 0 - all even. (b) Count five terms along. (c) Label as you go: 6 is 1st, 12 is 2nd, 18 is next.",
  },
];

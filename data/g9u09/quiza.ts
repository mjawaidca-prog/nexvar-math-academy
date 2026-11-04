// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U09-probability-events.md (outcome AB-G9-9PR1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "One roll of a die. Let A = multiples of 2 and B = numbers greater than 3. List A ∩ B and A ∪ B.",
    answer: "A ∩ B = {4, 6}; A ∪ B = {2, 4, 5, 6}", accept: ["{4, 6}; {2, 4, 5, 6}"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "One roll of a die. Let A = roll a 1 or a 2, and B = roll a 5 or a 6. Are A and B mutually exclusive? Justify your answer.",
    answer: "Yes", accept: ["Yes - A = {1, 2} and B = {5, 6} share no outcome, A ∩ B = ∅, so they cannot occur together on one roll"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The notation A^c denotes:",
    choices: ["the union of A with itself", "the set of all outcomes NOT in A", "the intersection of A and B", "the empty set"], answer: "the set of all outcomes NOT in A",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A survey of 36 students finds: 20 are in chess club, 14 are in robotics, and 6 are in both. How many students are in neither club?",
    answer: "8", accept: ["8 students"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "If P(A) = 7/15, find P(A^c).",
    answer: "8/15",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A set of 20 cards is numbered 1 to 20. One card is drawn at random. Let A = the card is a multiple of 5 and B = the card is a multiple of 7. Using the addition rule for mutually exclusive events, find P(A ∪ B). (First confirm the events are mutually exclusive.)",
    answer: "3/10", accept: ["6/20 = 3/10", "6/20"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "In a class of 40 students, 23 take art, 19 take music, and 8 take both. A student is chosen at random. Find P(art or music).",
    answer: "17/20", accept: ["34/40 = 17/20", "34/40"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "One roll of a die: A = odd = {1, 3, 5} and B = less than 4 = {1, 2, 3}. Sana writes: \"P(A or B) = P(A) + P(B) = 3/6 + 3/6 = 1.\" Find her error and give the correct probability.",
    answer: "2/3", accept: ["Sana added the probabilities without repairing a double count. A and B overlap: A ∩ B = {1, 3}, so P(A ∩ B) = 2/6 was counted twice. Correct: P(A ∪ B) = 3/6 + 3/6 - 2/6 = 4/6 = 2/3.", "4/6 = 2/3", "4/6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A gym surveys its 90 members: 52 use the pool, 45 use the weights room, and 28 use both. A member is chosen at random. Find P(pool or weights) and P(neither).",
    answer: "P(pool or weights) = 23/30; P(neither) = 7/30", accept: ["69/90 = 23/30; 21/90 = 7/30", "23/30; 7/30"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Given P(A) = 0.55, P(B) = 0.35 and P(A ∩ B) = 0.15: (a) find P(A ∪ B); (b) find P((A ∪ B)^c); (c) are A and B mutually exclusive? How do you know?",
    answer: "(a) 0.75 (b) 0.25 (c) No", accept: ["(a) 0.75. (b) 0.25. (c) No: P(A ∩ B) = 0.15 ≠ 0, so the events can occur together; mutually exclusive events have an empty intersection."],
    hints: ["", "", ""],
  },
];

// Lesson G9U01 L2 - transcribed from curriculum/content/G9U01-real-numbers-sets.md
import type { PracticeItem } from "../u04";

export const G9U01L2_GOAL =
  "I can use the symbols ∈, ∉, ⊆ and ∅ correctly, list the elements of a set written in set-builder notation, and write a described set in set-builder notation.";

export const G9U01L2_VOCAB = [
  { term: "Element", def: "one object in a set. Membership is written with ∈: 4 ∈ A means \"4 is an element of A\"; 5 ∉ A means \"5 is not an element of A.\"" },
  { term: "Subset", def: "set A is a subset of set B, written A ⊆ B, when EVERY element of A is also an element of B." },
  { term: "Empty set", def: "the set with no elements, written ∅ or { }. It is not the same as {0}, which has one element." },
  { term: "Set-builder notation", def: "a rule for building a set: {x | condition on x} reads \"the set of all x such that the condition holds.\"" },
];

export const G9U01L2_TEACHING = {
  workedExample:
    "Let A = {2, 4, 6, 8}. Step 1: Membership: 4 ∈ A (4 is listed); 5 ∉ A (5 is not listed). Step 2: A is a finite set - it has exactly 4 elements. The set of all even natural numbers is infinite - the listing never ends: {2, 4, 6, 8, ...}. Step 3: Subset test: is {2, 6} ⊆ A? Check EVERY element: 2 ∈ A and 6 ∈ A, so yes. Is {2, 10} ⊆ A? 10 ∉ A, so no - one failing element is enough to fail the test. Step 4: Equality: {2, 4, 6} and {6, 2, 4} are the SAME set - order does not matter, and each element is listed once even if a roster writes it twice.",
  selfExplanation: {
    prompt: "Why is {0} not the empty set?",
    choices: [
      "Because {0} contains one element - the number 0 - while ∅ contains nothing at all",
      "Because 0 is not a real number",
    ],
    answer: "Because {0} contains one element - the number 0 - while ∅ contains nothing at all",
  },
  paired: "For B = {1, 3, 5, 7, 9}: is 7 ∈ B? Is B finite or infinite? -> 7 ∈ B; B is finite (5 elements).",
  faded:
    "\"The set of all even natural numbers is ______ (finite / infinite), because its listing ______.\" -> infinite; never ends",
};

export const G9U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Let A = {3, 6, 9, 12}. Fill in ∈ or ∉: (a) 6 __ A (b) 10 __ A",
    answer: "(a) ∈ (b) ∉", accept: ["6 ∈ A; 10 ∉ A", "in; not in"],
    hints: [
      "Read A's roster out loud - which of the two numbers do you actually say?",
      "Membership is decided by the list {3, 6, 9, 12} only.",
      "6 is in the list; 10 is not in the list, whatever pattern it might fit.",
    ],
    wrongFeedback:
      "Just check the roster: 6 is listed, 10 is not. Membership is about THIS set's list, not about patterns - 10 fits the 'multiples' pattern but is not an element.",
  },
  {
    n: 2, type: "short",
    question: "List all elements of {x | x ∈ N, x ≤ 4}.",
    answer: "{1, 2, 3, 4}", accept: ["1, 2, 3, 4"],
    hints: [
      "What is the first natural number?",
      "N = {1, 2, 3, ...}; now stop as soon as the rule x ≤ 4 cuts you off.",
      "The naturals up to and including 4 are 1, 2, 3, 4.",
    ],
    wrongFeedback:
      "Apply both parts: naturals (start at 1) AND x ≤ 4 - the ≤ includes 4 itself. Starting at 0 would be the whole numbers, not N.",
  },
  {
    n: 3, type: "mc",
    question: "Which set is EQUAL to {5, 10, 15}?",
    choices: ["{5, 10, 14}", "{5, 10}", "{10, 15, 5}", "{5, 10, 15, 20}"], answer: "{10, 15, 5}",
    hints: [
      "Forget order - compare only WHICH elements appear.",
      "Cross out options with an element changed (14), dropped, or added (20).",
      "One option has exactly {5, 10, 15} in a different order - that is the same set.",
    ],
    wrongFeedback:
      "Order never matters in a set. A swaps in a wrong element (14), B drops one, D adds one. Only C has exactly the same elements.",
  },
  {
    n: 4, type: "short",
    question: "Is {1, 2} ⊆ {0, 1, 2, 3}? Justify your answer.",
    answer: "Yes", accept: ["Yes - every element of {1, 2} (both 1 and 2) is an element of {0, 1, 2, 3}"],
    hints: [
      "The subset test: pick up each element of {1, 2} and look for it in {0, 1, 2, 3}.",
      "1 is there; 2 is there.",
      "Every element passed, so ⊆ holds.",
    ],
    wrongFeedback:
      "The subset test checks EVERY element of the smaller set. If even one is missing from the big set, the answer is no - here none is missing.",
  },
  {
    n: 5, type: "short",
    question: "A club roster is C = {Ana, Ben, Cy, Dee}. The chess team is T = {Ben, Dee}. Is T ⊆ C? Is C ⊆ T?",
    answer: "T ⊆ C: yes. C ⊆ T: no", accept: ["Yes; no", "T ⊆ C yes; C ⊆ T no - Ana ∈ C but Ana ∉ T"],
    hints: [
      "For T ⊆ C, check Ben and Dee against the roster.",
      "For C ⊆ T, hunt for a roster name missing from the team list.",
      "Ana is on the roster but not the team - one counterexample settles the second question.",
    ],
    wrongFeedback:
      "T ⊆ C because both Ben and Dee are on the roster. For C ⊆ T, find one roster member not on the team - Ana (or Cy) is a counterexample.",
  },
  {
    n: 6, type: "short",
    question: "List all elements of {x | x ∈ Z, -3 < x < 2}.",
    answer: "{-2, -1, 0, 1}", accept: ["-2, -1, 0, 1"],
    hints: [
      "Strict inequalities exclude their endpoints - which integers are left?",
      "Mark -3 and 2 as excluded boundary posts; take everything strictly between.",
      "The integers strictly between -3 and 2 are -2, -1, 0, 1.",
    ],
    wrongFeedback:
      "Both inequalities are strict: -3 and 2 are EXCLUDED. List the integers strictly between them.",
  },
  {
    n: 7, type: "mc",
    question: "Which set is empty?",
    choices: ["The natural numbers less than 1", "The integers less than 1", "The whole numbers less than 1", "{0}"], answer: "The natural numbers less than 1",
    hints: [
      "For each option, try to name ONE element. The empty one is the one where you can't.",
      "B has 0; C has 0; D has 0.",
      "Naturals start at 1, so 'natural and less than 1' names nothing - that's the empty set.",
    ],
    wrongFeedback:
      "B contains 0, -1, -2, ...; C contains 0; D contains one element. No natural number is less than 1, so A has nothing in it - that is ∅.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina writes {x | x ∈ Z, x > 5} = {5, 6, 7, ...}. Find Mina's mistake and write the correct listing.",
    answer: "Mistake: x > 5 is strict - 5 does not satisfy it. Correct: {6, 7, 8, ...}", accept: ["{6, 7, 8, ...}", "5 is excluded; the set starts at 6"],
    hints: [
      "Test the boundary: does x = 5 satisfy x > 5?",
      "'>' is strict; the first integer that satisfies it is 6.",
      "Mina included the boundary value that the strict symbol excludes.",
    ],
    wrongFeedback:
      "Read the symbol literally: 'greater than 5' starts at the next integer, 6. Including 5 would need x ≥ 5. Check the boundary element first - that is where strict/non-strict errors live.",
  },
  {
    n: 9, type: "short",
    question: "Write in set-builder notation: the set of all integers greater than or equal to -2.",
    answer: "{x | x ≥ -2, x ∈ Z}", accept: ["{x | x ∈ Z, x ≥ -2}", "{x | x >= -2, x in Z}", "{x | x ∈ Z, x >= -2}"],
    hints: [
      "Set-builder needs a domain and a rule - what are they here?",
      "Domain: integers (Z). Rule: 'greater than or equal to' is ≥.",
      "{x | x ≥ -2, x ∈ Z} - check that -2 itself is included by the ≥.",
    ],
    wrongFeedback:
      "You need both parts: the domain (x ∈ Z) and the rule (x ≥ -2, non-strict because 'or equal to' was stated).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Let D = {x | x ∈ N, x is a multiple of 3, x < 20}. (a) List D. (b) Is 12 ∈ D? (c) Is {3, 6} ⊆ D?",
    answer: "(a) D = {3, 6, 9, 12, 15, 18} (b) Yes (c) Yes", accept: ["D = {3, 6, 9, 12, 15, 18}; yes; yes", "(a) {3, 6, 9, 12, 15, 18} (b) Yes (c) Yes - both 3 and 6 are elements of D"],
    hints: [
      "Build D one condition at a time: naturals -> multiples of 3 -> below 20.",
      "Multiples of 3 run 3, 6, 9, 12, 15, 18, 21... - cut the list where x < 20 bites.",
      "D has six elements; 12 is one of them, and {3, 6} passes the every-element test.",
    ],
    wrongFeedback:
      "Apply all three conditions: natural, multiple of 3, AND below 20 - 21 is a multiple of 3 but fails x < 20. For (c), run the every-element test on {3, 6}.",
  },
];

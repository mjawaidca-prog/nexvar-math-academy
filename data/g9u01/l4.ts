// Lesson G9U01 L4 - transcribed from curriculum/content/G9U01-real-numbers-sets.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G9U01L4_GOAL =
  "I can compute the union and intersection of two sets, graph a set of integers or reals on a number line, and describe a graphed set in set-builder notation.";

export const G9U01L4_VOCAB = [
  { term: "Union", def: "A ∪ B is the set of elements that are in A, in B, or in both. Each element is listed ONCE, even if it appears in both sets." },
  { term: "Intersection", def: "A ∩ B is the set of elements that are in BOTH A and B." },
  { term: "Disjoint sets", def: "two sets whose intersection is empty: A ∩ B = ∅. They share nothing." },
  { term: "Number-line graph of a set", def: "a picture of a set: separate dots for a set of integers; a solid segment for a set of real numbers (every point in between is included)." },
];

export const G9U01L4_TEACHING = {
  workedExample:
    "Let A = {1, 2, 3, 4} and B = {3, 4, 5, 6}. Step 1: The intersection is the overlap: elements in BOTH: A ∩ B = {3, 4}. Step 2: The union is everything from either set, each listed once: A ∪ B = {1, 2, 3, 4, 5, 6}. Note 3 and 4 appear in both sets but are written ONCE in the union. Step 3: Check the sizes: |A ∪ B| = |A| + |B| - |A ∩ B| = 4 + 4 - 2 = 6. Say it plainly: ∪ reads \"or\" (in A or B or both); ∩ reads \"and\" (in A and B).",
  selfExplanation: {
    prompt: "Why is 3 written only once in A ∪ B?",
    choices: [
      "Because a set lists each element once - being in both sets doesn't make two copies of 3",
      "Because 3 is in the intersection, and intersections are removed from unions",
      "Because 3 belongs to two sets, so it must be written in both places",
    ],
    answer: "Because a set lists each element once - being in both sets doesn't make two copies of 3",
  },
  paired: "C = {2, 4, 6}, D = {4, 5, 6}: find C ∪ D and C ∩ D -> C ∪ D = {2, 4, 5, 6}; C ∩ D = {4, 6}.",
  faded:
    "\"For A = {1, 2, 3} and B = {3, 4, 5}: A ∩ B = {___} and A ∪ B = {___, ___, ___, ___, ___}.\" -> {3}; {1, 2, 3, 4, 5}",
  visuals: {
    workedExample: {
      kind: "venn",
      leftLabel: "A",
      rightLabel: "B",
      leftOnly: "1, 2",
      overlap: "3, 4",
      rightOnly: "5, 6",
      caption:
        "The picture behind the words: A and B as overlapping circles. The overlap in the middle holds 3 and 4 — they are in BOTH sets, and that overlap is the intersection, A ∩ B = {3, 4}. The rest of A holds 1 and 2; the rest of B holds 5 and 6. The union is everything inside either circle — {1, 2, 3, 4, 5, 6} — with the overlapped 3 and 4 still written only once.",
    } satisfies VisualSpec,
    paired: {
      kind: "venn",
      leftLabel: "C",
      rightLabel: "D",
      leftOnly: "2",
      overlap: "4, 6",
      rightOnly: "5",
      caption:
        "C and D as overlapping circles: the overlap holds 4 and 6, the elements in both sets — C ∩ D = {4, 6}. 2 sits in C only and 5 sits in D only. Everything inside either circle is the union: C ∪ D = {2, 4, 5, 6}, each element once.",
    } satisfies VisualSpec,
  },
};

export const G9U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Let A = {2, 4, 6, 8} and B = {4, 8, 12}. Find (a) A ∪ B (b) A ∩ B.",
    answer: "(a) {2, 4, 6, 8, 12} (b) {4, 8}", accept: ["A ∪ B = {2, 4, 6, 8, 12}; A ∩ B = {4, 8}", "{2, 4, 6, 8, 12} and {4, 8}"],
    hints: [
      "First circle the elements that appear in BOTH lists.",
      "Those two circled numbers are the ∩ answer; the ∪ answer is every number from both lists with the circled ones written once.",
      "Overlap = {4, 8}; merged list has 4 + 3 - 2 = 5 elements.",
    ],
    wrongFeedback:
      "∩ takes only the shared elements (4 and 8). ∪ takes everything, but 4 and 8 are still written once - if your union has 7 entries, you double-counted the overlap.",
  },
  {
    n: 2, type: "short",
    question: "Let A = {1, 3, 5} and B = {2, 4, 6}. Find A ∩ B. Are A and B disjoint?",
    answer: "A ∩ B = ∅; yes, A and B are disjoint", accept: ["∅; yes", "Empty set; yes, disjoint"],
    hints: [
      "Compare the lists element by element - does ANY number appear in both?",
      "Odds {1, 3, 5} versus evens {2, 4, 6}: no match anywhere.",
      "No shared elements means the intersection is ∅ - the definition of disjoint.",
    ],
    wrongFeedback:
      "No element appears in both lists, so the intersection is the empty set - that is exactly what 'disjoint' means. An empty intersection is a valid answer, not a mistake.",
  },
  {
    n: 3, type: "mc",
    question: "A = {a, b, c} and B = {b, c, d}. How many elements does A ∪ B have?",
    choices: ["6", "5", "4", "2"], answer: "4",
    hints: [
      "Write the union out fully before counting.",
      "{a, b, c} ∪ {b, c, d} = {a, b, c, d} - b and c merge into single entries.",
      "Count the merged set: four distinct letters.",
    ],
    wrongFeedback:
      "A) adds the two sizes and counts b and c twice. D) is the size of the intersection. Union = all distinct elements: a, b, c, d - four.",
  },
  {
    n: 4, type: "short",
    question: "A number line shows dots at -2, -1, 0, 1 and 2, and nothing else. Write the set in set-builder notation.",
    answer: "{x | -2 ≤ x ≤ 2, x ∈ Z}", accept: ["{x | x ∈ Z, -2 ≤ x ≤ 2}", "{x | -2 <= x <= 2, x in Z}"],
    visual: {
      kind: "numberLine",
      min: -3, max: 3, step: 1,
      points: [{ value: -2, label: "-2" }, { value: -1, label: "-1" }, { value: 0, label: "0" }, { value: 1, label: "1" }, { value: 2, label: "2" }],
      caption:
        "The line the question describes: five separate dots at -2, -1, 0, 1 and 2, and nothing between them. Separate dots — not a solid segment — are what the picture claims; write that claim in set-builder notation.",
    },
    hints: [
      "Dots (not shading) tell you the domain letter - Z or R?",
      "Endpoints -2 and 2 both have dots, so both are included.",
      "Integers from -2 to 2 inclusive: {x | -2 ≤ x ≤ 2, x ∈ Z}.",
    ],
    wrongFeedback:
      "Separate dots mean integers (Z), not all reals. Both endpoints have dots, so both are included: -2 ≤ x ≤ 2.",
  },
  {
    n: 5, type: "short",
    question: "The art club is A = {Ivy, Jay, Kim, Lee} and the band is B = {Jay, Kim, Mo}. (a) Who is in A ∪ B? (b) Who is in A ∩ B?",
    answer: "(a) {Ivy, Jay, Kim, Lee, Mo} (b) {Jay, Kim}", accept: ["A ∪ B = {Ivy, Jay, Kim, Lee, Mo}; A ∩ B = {Jay, Kim}"],
    hints: [
      "For (a), merge the two rosters; for (b), find the names on both.",
      "Jay and Kim appear twice in the rosters - they are the overlap.",
      "Merged roster has 5 people; the overlap has 2.",
    ],
    wrongFeedback:
      "∪ = in either activity or both (list each person once - Jay and Kim don't appear twice). ∩ = in both activities: only Jay and Kim.",
  },
  {
    n: 6, type: "short",
    question: "Let A = {x | x ∈ N, x < 5} and B = {x | x ∈ N, x is even, x < 8}. Find A ∩ B.",
    answer: "{2, 4}", accept: ["2, 4"],
    hints: [
      "List A and B separately before doing anything else.",
      "A = {1, 2, 3, 4}; B = {2, 4, 6}.",
      "The intersection keeps only numbers in both lists: 2 and 4.",
    ],
    wrongFeedback:
      "List each set FIRST, then intersect. B includes 6, but 6 fails A's rule x < 5, so 6 drops out of the intersection.",
  },
  {
    n: 7, type: "mc",
    question: "Which statement about the graph of {x | x ∈ R, -1 ≤ x ≤ 2} is TRUE?",
    choices: ["Dots at -1, 0, 1, 2 only", "A solid segment from -1 to 2 containing every real number between", "Dots at every integer", "An empty graph"], answer: "A solid segment from -1 to 2 containing every real number between",
    hints: [
      "What does the domain R force into the set between -1 and 2?",
      "Numbers like -0.5, 0.73, 1.999 are all in the set - dots can't show them.",
      "Only a solid segment represents every real in the interval.",
    ],
    wrongFeedback:
      "The domain is R - ALL real numbers between -1 and 2, including -0.5 and 1.73. A set like that can't be dots; it shades solid.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya writes: for A = {2, 4, 6} and B = {6, 7, 8}, A ∪ B = {2, 4, 6, 6, 7, 8}. Find Priya's mistake and write the correct union.",
    answer: "A ∪ B = {2, 4, 6, 7, 8}", accept: ["{2, 4, 6, 7, 8}", "A ∪ B = {2, 4, 6, 7, 8}", "Mistake: 6 is listed twice. A set lists each element once. Correct: A ∪ B = {2, 4, 6, 7, 8}"],
    hints: [
      "Scan Priya's union for a repeated entry.",
      "The 6 came from both sets - but a set never lists an element twice.",
      "Delete the extra 6: five elements remain.",
    ],
    wrongFeedback:
      "Belonging to both sets does not create two copies of an element. Whenever you build a union, scan for duplicates and delete the extras.",
  },
  {
    n: 9, type: "short",
    question: "Let A = {x | x ∈ Z, -3 ≤ x ≤ 0}. List A, and state whether A is finite or infinite.",
    answer: "A = {-3, -2, -1, 0}; finite", accept: ["{-3, -2, -1, 0}, finite", "Finite: {-3, -2, -1, 0}"],
    hints: [
      "≤ at both ends - are -3 and 0 in or out?",
      "Both are in; list every integer from -3 up to 0.",
      "The list {-3, -2, -1, 0} stops, so the set is finite.",
    ],
    wrongFeedback:
      "Both endpoints are included (≤ on both sides): start at -3 and stop at 0. A list that ends is finite.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Let A = {2, 3, 5, 7} and B = {3, 5, 9}. (a) Find A ∪ B. (b) Find A ∩ B. (c) Is A ∩ B ⊆ A?",
    answer: "(a) {2, 3, 5, 7, 9} (b) {3, 5} (c) Yes", accept: ["{2, 3, 5, 7, 9}; {3, 5}; yes", "(a) {2, 3, 5, 7, 9} (b) {3, 5} (c) Yes - both elements of A ∩ B (3 and 5) are elements of A"],
    hints: [
      "Overlap first: which of B's elements are also in A?",
      "3 and 5 are shared; 9 is not in A.",
      "For (c), test each overlap element against A - both pass, so ⊆ holds.",
    ],
    wrongFeedback:
      "(c) is the every-element subset test from L2: check 3 ∈ A and 5 ∈ A. In fact an intersection is ALWAYS a subset of each of its sets - worth remembering for 9PR1.",
  },
];

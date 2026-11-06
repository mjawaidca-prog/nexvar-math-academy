// Lesson G2U05 L2 - transcribed from curriculum/content/G2U05-add-subtract-100.md
// NOTE: Q2, Q6 and Q10 are open "compose a sum" items in the source (canonical
// exemplar + acceptance rules, no single checkable answer). Per the OPEN-ITEM
// RULE they are converted to MC below: the correct choice is the source's own
// canonical exemplar; every distractor is an expression taken from this
// lesson's own material (worked examples, paired/faded, other scored items)
// that violates the source's acceptance rule (wrong total, or - for the Q10
// gate - not two different ways / no three-addend way). Source hint ladders
// and wrong-answer feedback are preserved verbatim.
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U05L2_GOAL =
  "I can build the same sum in many ways.";

export const G2U05L2_VOCAB = [
  { term: "Compose", def: "to build a number from parts. We compose 14 from 7 and 7." },
  { term: "Addend", def: "a number we add. A sum can have two, three, or more addends." },
  { term: "Sum", def: "the answer to an addition. Every way in this lesson reaches the same sum." },
  { term: "Rearrange", def: "to move addends into a new order. The sum stays the same." },
];

export const G2U05L2_TEACHING = {
  workedExample:
    "Make 14 with two addends. Way 1 - DOUBLE: 7 + 7 = 14. Way 2 - NEAR DOUBLE: 8 + 6 = 14. Way 3 - MAKE TEN: 10 + 4 = 14. Way 4: 9 + 5 = 14. Say it plainly: one sum can be composed in many ways. The parts change; the total stays 14.",
  selfExplanation: {
    prompt: "Why can 14 be made in many ways?",
    choices: [
      "Many pairs of addends join to make the same total",
      "14 is an even number",
      "14 is a big number, so it has more ways",
    ],
    answer: "Many pairs of addends join to make the same total",
  },
  paired: "Write two ways to make 12 with two addends. -> 6 + 6 and 10 + 2 (any two correct pairs)",
  faded: "Make 16: 8 + ___ and 10 + ___ -> 8; 6",
  visuals: {
    workedExample: { kind: "array", layout: "groups", clusters: [{ dots: [{ tone: "a", count: 7 }] }, { dots: [{ tone: "b", count: 7 }] }], joiner: "+", caption: "One way to make 14 — the double: 7 + 7 = 14. The lesson names more ways: near double 8 + 6, make ten 10 + 4, and 9 + 5. The parts change; the total stays 14." } satisfies VisualSpec,
    paired: { kind: "array", layout: "groups", clusters: [{ dots: [{ tone: "a", count: 6 }] }, { dots: [{ tone: "b", count: 6 }] }], joiner: "+", caption: "One way to make 12: the double 6 + 6." } satisfies VisualSpec,
  },
};

export const G2U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "5 + 5 + 5 = ___",
    answer: "15",
    hints: [
      "How many addends are there? Can two of them join first?",
      "Two 5s make 10.",
      "5 + 5 = 10; now add the last 5.",
    ],
    wrongFeedback: "Join two 5s first to make 10, then add the last 5.",
  },
  {
    // OPEN-ITEM CONVERSION (source Q2, short answer): "Write two addends that
    // make 18." Canonical exemplar 9 + 9; acceptance rule: any two addends
    // that sum to 18. Distractors are two-addend expressions from this
    // lesson's own teaching (10 + 4 and 9 + 5 make 14; 8 + 8 makes 16).
    n: 2, type: "mc",
    question: "Which two addends make 18?",
    choices: ["10 + 4", "9 + 5", "9 + 9", "8 + 8"], answer: "9 + 9",
    hints: [
      "If your first addend is 9, what partner reaches 18?",
      "18 is the double of 9.",
      "Count on from your first addend to 18; the count is your second addend.",
    ],
    wrongFeedback: "Pick a first addend, then count on to 18 to find its partner.",
  },
  {
    n: 3, type: "mc",
    question: "Which addends make 20?",
    choices: ["10 + 5 + 4", "12 + 5 + 3", "9 + 9 + 9", "15 + 3 + 3"], answer: "12 + 5 + 3",
    hints: [
      "Add each set of addends. Which total are you hunting for?",
      "In set B, 12 + 5 is 17 - what does the 3 do?",
      "Sets A, C, and D land on 19, 27, and 21. One set lands on 20.",
    ],
    wrongFeedback: "Add each set. Three of the sets land near 20 but miss it.",
  },
  {
    n: 4, type: "short",
    question: "6 + 4 + 7 = ___",
    answer: "17",
    hints: [
      "Which two addends make 10?",
      "6 + 4 = 10.",
      "Now add the last addend to 10.",
    ],
    wrongFeedback: "6 and 4 make 10. Start there, then add 7.",
  },
  {
    n: 5, type: "short",
    question: "Mia picks 5 apples, then 5 more, then 3 more. How many apples in all?",
    answer: "13 apples", accept: ["13"],
    hints: [
      "How many groups of apples did Mia pick?",
      "The groups are 5, 5, and 3. Two of them make 10.",
      "5 + 5 = 10; now add the last group.",
    ],
    wrongFeedback: "Three groups join: 5 + 5 + 3. Make 10 with the two 5s first.",
  },
  {
    // OPEN-ITEM CONVERSION (source Q6, short answer): "Write one way to make
    // 15 with three addends." Canonical exemplar 7 + 5 + 3; acceptance rule:
    // any three addends that sum to 15. Distractors are three-addend
    // expressions from this lesson's own items/teaching that miss 15
    // (6 + 4 + 7 = 17, 5 + 5 + 3 = 13, 7 + 6 + 3 = 16).
    n: 6, type: "mc",
    question: "Which three addends make 15?",
    choices: ["6 + 4 + 7", "7 + 5 + 3", "5 + 5 + 3", "7 + 6 + 3"], answer: "7 + 5 + 3",
    hints: [
      "Rearrange if you like: find any two addends that make 10.",
      "If the first two make 10, the third must be 5.",
      "Pick any pair for 10 - like 7 and 3 - and finish with 5.",
    ],
    wrongFeedback: "Start with two addends that make 10, then choose the third to reach 15.",
  },
  {
    n: 7, type: "mc",
    question: "4 + 9 + 6 = ___",
    choices: ["18", "19", "20", "21"], answer: "19",
    hints: [
      "Rearranging is allowed. Which pair makes 10?",
      "4 and 6 are partners to 10.",
      "4 + 6 = 10; now add 9.",
    ],
    wrongFeedback: "Rearrange: 4 and 6 make 10, then add 9.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben says 6 + 6 + 6 is the ONLY way to make 18. Is Ben right? Name another pair of addends that makes 18.",
    answer: "9 + 9",
    accept: ["10 + 8", "9+9", "10+8", "No, 9 + 9", "No, 10 + 8"],
    hints: [
      "Did Ben find a way that works, or the only way?",
      "Try a double: what number doubled makes 18?",
      "9 + 9 reaches 18 too - so Ben's \"only\" already fails.",
    ],
    wrongFeedback:
      "Ben found one way. One way is never the only way - change the parts and keep the total.",
  },
  {
    n: 9, type: "short",
    question: "A class plants 8 roses, 4 tulips, and 8 daisies. How many flowers in all?",
    answer: "20 flowers", accept: ["20"],
    hints: [
      "How many groups are planted?",
      "The groups are 8, 4, and 8. Join the two equal groups first.",
      "8 + 8 = 16; now add the group of 4.",
    ],
    wrongFeedback: "Add all three groups: 8 + 4 + 8. The two 8s make 16 first.",
  },
  {
    // OPEN-ITEM CONVERSION (source Q10, GATE must-pass, short answer):
    // "Write TWO different ways to make 24. Use three addends in one of your
    // ways." Canonical: 12 + 12 and 10 + 8 + 6; acceptance rules: two
    // DIFFERENT ways, both landing exactly on 24, one with three addends.
    // Distractors are built only from the canonical's own numbers, each
    // breaking one rule: 10 + 8 + 5 = 23 (wrong total); 11 + 12 = 23 (wrong
    // total); 14 + 10 (both ways land on 24 but neither uses three addends).
    // Gate status preserved.
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which shows TWO different ways to make 24, with three addends in one of the ways?",
    choices: [
      "12 + 12 and 10 + 8 + 5",
      "12 + 12 and 10 + 8 + 6",
      "11 + 12 and 10 + 8 + 6",
      "12 + 12 and 14 + 10",
    ],
    answer: "12 + 12 and 10 + 8 + 6",
    hints: [
      "For the two-addend way, what is half of 24?",
      "A double works: 12 and 12.",
      "For the three-addend way, start with 10, then split the other 14 into two parts.",
    ],
    wrongFeedback: "Check each way by adding it. Both ways must land exactly on 24.",
  },
];

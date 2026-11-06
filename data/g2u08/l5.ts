// Lesson G2U08 L5 - transcribed from curriculum/content/G2U08-measuring-length.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U08L5_GOAL =
  "I can measure lengths on the land with a stick, a span, or a step, and say which unit I used.";

export const G2U08L5_VOCAB = [
  { term: "Land referent", def: "a known length from the land or your body - a straight stick, a hand span, a step - used to measure or estimate." },
  { term: "Self-created tool", def: "a measuring tool you make yourself, like one straight stick you iterate along a path." },
  { term: "Step", def: "the length from one of your footprints to the next, used as a unit on the land." },
  { term: "Hand span", def: "the length from your thumb tip to your little-finger tip, with your hand stretched wide." },
];

export const G2U08L5_TEACHING = {
  workedExample:
    "A class measures a garden row with one straight stick - a self-created tool. Step 1 - CHOOSE AND CHECK: the stick is straight, and it will be the only unit. Step 2 - ITERATE: the stick is laid at one end of the row, its end is marked in the dirt, and it is moved to the mark. Lay, mark, move. Step 3 - COUNT: the stick is laid down 7 times in all. The row is 7 stick lengths long. Say it plainly: people have always measured on the land with what is around them - sticks, spans, and steps. First Nations, Métis, and Inuit travellers used the land and their own bodies to describe lengths and distances long before rulers.",
  selfExplanation: {
    prompt: "Why does the class mark the dirt each time the stick moves?",
    choices: [
      "So the class can count the marks later",
      "So the stick starts exactly where it ended - no gaps and no overlaps",
      "The marks show where the stick will go next week",
    ],
    answer: "So the stick starts exactly where it ended - no gaps and no overlaps",
  },
  paired: "A path is measured by iterating one straight branch. The branch is laid down 5 times in all. How long is the path? -> 5 branch lengths",
  faded:
    "\"Iterating a stick means: lay it down, ___ where it ends, then ___ it along.\" -> mark; move",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 8, start: 0, jumps: [{ from: 0, to: 7, hops: 7 }], caption: "One straight stick, iterated: lay it down, mark where it ends, move it to the mark. 7 stick lengths cover the garden row." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 0, max: 6, start: 0, jumps: [{ from: 0, to: 5, hops: 5 }], caption: "The branch is moved 5 times: the path is 5 branch lengths." } satisfies VisualSpec,
  },
};

export const G2U08L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A path is tiled with straight sticks, end to end, no gaps. It takes 9 sticks. How long is the path?",
    answer: "9 stick lengths", accept: ["9 sticks", "9"],
    hints: [
      "The sticks are laid end to end, no gaps. What does the count tell you?",
      "This is tiling with a land unit.",
      "The number of sticks is the length, in stick lengths.",
    ],
    wrongFeedback:
      "Tiling: many copies end to end. The count of sticks is the length in stick lengths.",
  },
  {
    n: 2, type: "mc",
    question: "Which could be a unit from the land?",
    choices: ["A centimetre ruler", "A plastic tile", "A fallen straight stick", "A centimetre cube"], answer: "A fallen straight stick",
    hints: [
      "Which option grows or lies in nature?",
      "Cross out the tools people make in factories.",
      "One option is a natural object found on the ground.",
    ],
    wrongFeedback:
      "A unit from the land comes from nature. A ruler, tile, and cube are made tools, not land units.",
  },
  {
    n: 3, type: "short",
    question: "A twig starts at 0 on a ruler. It ends at the 13 mark. How long is the twig?",
    answer: "13 cm", accept: ["13"],
    visual: { kind: "numberLine", min: 0, max: 15, step: 1, points: [{ value: 13, label: "twig ends here — 13 cm", tone: "a" }], caption: "The twig starts at 0 on the ruler and ends at the 13 mark: 13 cm." },
    hints: [
      "Where does the twig start on the ruler?",
      "It starts at 0, so the far mark is the length.",
      "Read the mark at the twig's far end.",
    ],
    wrongFeedback:
      "Start at 0 and read the far mark.",
  },
  {
    n: 4, type: "short",
    question: "A leaf is about 8 fingernail widths long. About how long is the leaf, in centimetres?",
    answer: "About 8 cm", accept: ["8 cm", "8"],
    hints: [
      "What does one fingernail width stand for?",
      "About 1 cm. The leaf fits 8 widths.",
      "Turn the count of widths into an \"about\" length in centimetres.",
    ],
    wrongFeedback:
      "Each fingernail width is about 1 cm, so 8 widths make about 8 cm.",
  },
  {
    n: 5, type: "short",
    question: "Ana counts 14 of her steps across the yard. Her dad counts 9 of his steps across the same yard. Whose steps are longer?",
    answer: "Her dad's steps", accept: ["her dad's", "Dad's steps", "her dad"],
    visual: { kind: "graph", xRange: [0, 0], yRange: [0, 16], bars: [{ label: "Ana's steps", value: 14 }, { label: "Dad's steps", value: 9 }], caption: "The same yard: Ana counts 14 of her steps, her dad counts 9 of his. Fewer steps to cover the same yard means longer steps — Dad's steps are longer." },
    hints: [
      "Both crossed the same yard. Who used fewer units?",
      "Fewer copies over the same length means longer units.",
      "Compare 14 and 9; the walker with 9 has the longer step.",
    ],
    wrongFeedback:
      "Same yard, two units. Fewer copies means a bigger unit: 9 steps beats 14, so his steps are longer.",
  },
  {
    n: 6, type: "short",
    question: "A log is 5 big sticks long. The same log is 10 little sticks long. Which stick is the smaller unit?",
    answer: "The little sticks", accept: ["little sticks"],
    hints: [
      "Which stick needed more copies for the same log?",
      "More copies means each copy covers less.",
      "The stick with count 10 is the smaller unit.",
    ],
    wrongFeedback:
      "More copies (10) are needed, so each little stick covers less length.",
  },
  {
    n: 7, type: "mc",
    question: "Why must sticks used as one unit all be the same length?",
    choices: ["So they are the same colour", "So the count tells the true length", "They can be any length", "So the sticks look the same"], answer: "So the count tells the true length",
    hints: [
      "If the sticks were all different lengths, what would the count mean?",
      "A count tells a length only for equal units - that is the rule from Lesson 1.",
      "Pick the option about the count being true or fair.",
    ],
    wrongFeedback:
      "A count means a length only when every copy of the unit is equal. Mixed lengths make the count unfair.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eli iterates 1 stick along a branch. He does not mark where the stick ends. He counts 4 moves. Why might his count be wrong?",
    answer: "Without marks, each new lay can overlap the last part or leave a gap, so the 4 moves may not cover the branch exactly. Iterating needs a mark at each end point.", accept: ["No marks - overlaps or gaps, so the count may not match the length", "He did not mark the ends - overlaps or gaps", "He did not mark where the stick ended", "No marks, so gaps or overlaps", "Without marks he can overlap or leave gaps"],
    hints: [
      "What job does the mark do when you iterate?",
      "The mark fixes the exact end of each lay. Without it, lays can overlap or gap.",
      "Eli's moves may not add up to the branch's length - say why, using gaps or overlaps.",
    ],
    wrongFeedback:
      "Ask what the mark does: it shows exactly where the stick ended, so the next lay starts in the right spot.",
  },
  {
    n: 9, type: "short",
    question: "You guess the sandbox edge is about 20 hand spans. You measure it: 18 spans. Was your guess close? Tell why.",
    answer: "Yes. The gap is 20 - 18 = 2 spans, and within 2 counts as close.", accept: ["Yes - gap of 2 spans"],
    hints: [
      "Find the gap between the guess (20) and the measure (18).",
      "Close means a gap of 2 or less in this unit.",
      "A gap of exactly 2 still counts as close.",
    ],
    wrongFeedback:
      "Find the gap between the guess and the measure, then compare it with 2.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rope lying on the land is measured 2 ways. With big steps: 6 steps. With little steps: 12 steps. (a) Which step is the bigger unit? (b) Why do both counts describe the same rope?",
    answer: "(a) The big steps. (b) The rope never changed; little steps are smaller units, so more of them are needed to cover the same length.", accept: ["The big steps; the rope never changed - smaller units need more copies", "(a) big steps (b) same rope; smaller units need more copies", "Big steps; smaller units need more copies", "Big steps. The rope never changed", "The big steps; same rope", "Big steps; the rope is the same"],
    visual: { kind: "graph", xRange: [0, 0], yRange: [0, 14], bars: [{ label: "big steps", value: 6 }, { label: "little steps", value: 12 }], caption: "One rope, two counts: 6 big steps or 12 little steps. The rope never changed — little steps are smaller units, so more of them are needed." },
    hints: [
      "(a) Which count is smaller, 6 or 12? (b) Did the rope change between measures?",
      "(a) Fewer copies -> bigger unit. (b) Only the unit changed size.",
      "(a) Name the step with the smaller count. (b) Say: same rope, smaller unit, more copies.",
    ],
    wrongFeedback:
      "(a) Fewer copies (6) means each copy is bigger. (b) Counts differ when units differ; the length itself stays the same.",
  },
];

// Lesson G2U06 L3 - transcribed from curriculum/content/G2U06-unit-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U06L3_GOAL =
  "I can compare unit fractions of the same whole: more equal parts means each part is smaller.";

export const G2U06L3_VOCAB = [
  { term: "Compare", def: "to look at two amounts and say which is bigger or smaller." },
  { term: "Bigger part", def: "the part that has more of the whole." },
  { term: "Smaller part", def: "the part that has less of the whole." },
  { term: "Same whole", def: "wholes that are the same size, so their parts can be compared fairly." },
];

export const G2U06L3_TEACHING = {
  workedExample:
    "Two pies are the same size. One pie is split into 2 equal parts. The other is split into 4 equal parts. Which is bigger: 1/2 or 1/4? Step 1: The wholes are the same size, so the comparison is fair. Step 2: The 2-part pie shares the whole between fewer parts - each part gets more. Step 3: 1/2 is bigger than 1/4. More equal parts in the whole means each part is smaller.",
  selfExplanation: {
    prompt: "A whole split into more equal parts makes each part smaller because:",
    choices: [
      "the parts are cut thinner to fit",
      "the same whole is shared more ways, so each part gets less",
      "big numbers make big parts",
    ],
    answer: "the same whole is shared more ways, so each part gets less",
  },
  paired: "Two cakes are the same size. One is split into 3 equal parts, one into 6. Which is smaller: 1/3 or 1/6? -> 1/6",
  faded:
    "\"Same-size wholes: 1/5 and 1/9. The whole in ___ parts makes smaller parts, so ___ is smaller.\" -> 9; 1/9",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "1/2", parts: 2, shaded: 1 }, { label: "1/4", parts: 4, shaded: 1 }], caption: "Two pies, the same size. The 2-part pie shares the whole between fewer parts, so each part is bigger: 1/2 is bigger than 1/4. More equal parts in the whole means each part is smaller." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "1/3", parts: 3, shaded: 1 }, { label: "1/6", parts: 6, shaded: 1 }], caption: "Same-size cakes: 1 part of 3 against 1 part of 6. The 6-part cake's parts are smaller: 1/6 is smaller." } satisfies VisualSpec,
  },
};

export const G2U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "2 melons are the same size. One is in 3 parts. One is in 6 parts. Which part is bigger: 1/3 or 1/6?",
    answer: "1/3", accept: ["one third"],
    hints: [
      "Are the two melons the same size?",
      "Picture the parts: the 3-part melon has fewer, fatter parts.",
      "The part from the melon split into fewer parts is bigger: 1/__.",
    ],
    wrongFeedback:
      "Same-size wholes: the melon in 3 parts shares the whole between fewer parts, so each part is bigger. 1/3 is bigger than 1/6.",
  },
  {
    n: 2, type: "short",
    question: "2 wholes are the same size. Which part is smaller: 1/3 or 1/5?",
    answer: "1/5", accept: ["one fifth"],
    visual: { kind: "fraction", bars: [{ label: "1/3", parts: 3, shaded: 1 }, { label: "1/5", parts: 5, shaded: 1 }], caption: "Same-size wholes: 1/3 against 1/5. More parts means smaller parts — 1/5 is smaller." },
    hints: [
      "Which whole is split into more parts?",
      "More parts in the same whole means each part is cut smaller.",
      "The smaller part is the one from the whole in ___ parts.",
    ],
    wrongFeedback:
      "More equal parts in the whole means each part is smaller. 5 parts make smaller parts than 3 parts, so 1/5 is smaller.",
  },
  {
    n: 3, type: "mc",
    question: "A whole split into more equal parts makes each part:",
    choices: ["bigger", "smaller", "the same size"], answer: "smaller",
    hints: [
      "Does the whole get bigger when you cut it into more parts?",
      "The same whole, shared more ways - each share gets more or less?",
      "Shared into more parts, each part is ___.",
    ],
    wrongFeedback:
      "The whole does not grow - it is shared into more parts, so each part gets less. Each part is smaller.",
  },
  {
    n: 4, type: "short",
    question: "Put in order, biggest first: 1/2, 1/6, 1/3.",
    answer: "1/2, 1/3, 1/6", accept: ["one half, one third, one sixth"],
    visual: { kind: "fraction", bars: [{ label: "1/2", parts: 2, shaded: 1 }, { label: "1/3", parts: 3, shaded: 1 }, { label: "1/6", parts: 6, shaded: 1 }], caption: "Biggest part first: 1/2, then 1/3, then 1/6. Watch the shaded part shrink as the whole is split into more parts." },
    hints: [
      "Which fraction comes from the whole with the fewest parts?",
      "Fewest parts = biggest parts. Order the counts: 2, 3, 6.",
      "Biggest first: 1/2, then 1/__, then 1/__.",
    ],
    wrongFeedback:
      "Fewest parts first: 2 parts make the biggest parts, then 3 parts, then 6 parts. Biggest first: 1/2, 1/3, 1/6.",
  },
  {
    n: 5, type: "short",
    question: "2 cakes are the same size. Cake 1 is cut into 3 parts. Cake 2 is cut into 6 parts. Kim gets 1 part of Cake 1. Lee gets 1 part of Cake 2. Who gets more cake?",
    answer: "Kim",
    hints: [
      "Whose cake is split into fewer parts?",
      "Fewer parts means each part is a bigger share of the same-size cake.",
      "The child with 1 part of the ___-part cake gets more.",
    ],
    wrongFeedback:
      "Kim's cake is shared into 3 parts, Lee's into 6 parts. Fewer parts means bigger parts, so Kim's 1/3 is more cake.",
  },
  {
    n: 6, type: "short",
    question: "2 wholes are the same size. Which part is bigger: 1/8 or 1/10?",
    answer: "1/8", accept: ["one eighth"],
    visual: { kind: "fraction", bars: [{ label: "1/8", parts: 8, shaded: 1 }, { label: "1/10", parts: 10, shaded: 1 }], caption: "1/8 against 1/10 of the same-size whole: fewer parts, bigger part — 1/8 is bigger." },
    hints: [
      "Both wholes are the same size. Which is split into fewer parts?",
      "Fewer parts means bigger parts - compare 8 parts with 10 parts.",
      "The bigger part is 1/__.",
    ],
    wrongFeedback:
      "Both are 1 part, but the 8-part whole makes bigger parts than the 10-part whole. 1/8 is bigger than 1/10.",
  },
  {
    n: 7, type: "mc",
    question: "Which is more: 1/2 of a big melon or 1/2 of a small melon?",
    choices: ["1/2 of the big melon", "1/2 of the small melon", "They are the same amount"], answer: "1/2 of the big melon",
    hints: [
      "Both parts are halves. What is different: the parts or the wholes?",
      "A half copies the size of its whole: half of a big whole is a big amount.",
      "More melon comes from 1/2 of the ___ melon.",
    ],
    wrongFeedback:
      "Both parts are halves, but the big melon's whole is bigger, so its half is a bigger amount.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay says: \"1/4 is bigger than 1/2 because 4 is bigger than 2.\" Is Jay right?",
    answer: "No - 1/2 is bigger", accept: ["No. 1/2 is bigger", "1/2 is bigger", "No, 1/2"],
    hints: [
      "Jay looked at the numbers 4 and 2. What should he look at instead?",
      "Draw both wholes in your mind: a whole in 4 parts has smaller parts than a whole in 2.",
      "Jay is wrong: the bigger part is 1/__.",
    ],
    wrongFeedback:
      "Jay compared the counts, not the parts. A whole in 4 parts makes smaller parts than a whole in 2 parts. 1/2 is the bigger part.",
  },
  {
    n: 9, type: "short",
    question: "2 ribbons are the same size. One is cut into 5 parts. One is cut into 8 parts. Which single part is longer: 1/5 or 1/8?",
    answer: "1/5", accept: ["one fifth"],
    visual: { kind: "fraction", bars: [{ label: "1/5", parts: 5, shaded: 1 }, { label: "1/8", parts: 8, shaded: 1 }], caption: "Two ribbons, the same size. One part of 5 is longer than one part of 8: 1/5 is longer." },
    hints: [
      "The ribbons are the same size. Which ribbon is cut into fewer parts?",
      "Fewer cuts make longer parts. Compare 5 parts with 8 parts.",
      "The longer single part is 1/__.",
    ],
    wrongFeedback:
      "The ribbons match in size. The 5-part ribbon has fewer, longer parts. 1/5 is longer than 1/8.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "2 pies are the same size. Which part is bigger: 1/3 or 1/7?",
    answer: "1/3", accept: ["one third"],
    visual: { kind: "fraction", bars: [{ label: "1/3", parts: 3, shaded: 1 }, { label: "1/7", parts: 7, shaded: 1 }], caption: "Same-size pies: 1/3 against 1/7. The part from the pie cut into fewer pieces is bigger." },
    hints: [
      "The pies match in size. Which pie is split into fewer parts?",
      "Fewer parts = bigger parts. 3 parts or 7 parts - which makes the bigger part?",
      "The bigger part is 1/__.",
    ],
    wrongFeedback:
      "Same-size pies: 3 parts are bigger than 7 parts, because the whole is shared fewer ways. 1/3 is bigger than 1/7.",
  },
];

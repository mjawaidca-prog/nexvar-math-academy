// Lesson G1U12 L2 - transcribed from curriculum/content/G1U12-patterns-cycles.md
import type { PracticeItem } from "../u04";

export const G1U12L2_GOAL =
  "I can keep a pattern going. I can say what comes next.";

export const G1U12L2_VOCAB = [
  { term: "Extend", def: "to keep a pattern going." },
  { term: "Next", def: "the part that comes right after." },
  { term: "After", def: "following; the one that comes later." },
];

export const G1U12L2_TEACHING = {
  workedExample:
    "Pattern: red, blue, red, blue, red, ___. Step 1: Find the core: red, blue. Step 2: Walk the core over the pattern: red, blue - red, blue - red, ... Step 3: The next spot is the core's second part: blue. Say it: the next part is blue. Say it plainly: do not guess. Walk the core, one part at a time.",
  selfExplanation: {
    prompt: "How do you find what comes next?",
    choices: [
      "Walk the core part by part",
      "Pick a part I like",
    ],
    answer: "Walk the core part by part",
  },
  paired: "Pattern: big, small, big, small, big, ___. What comes next? -> Small",
  faded:
    "\"Pattern: 1, 2, 1, 2, 1, ___. The core is 1, 2. The next number is ___.\" -> 2",
};

export const G1U12L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Pattern: red, blue, red, blue, red, ___. What comes next?",
    answer: "Blue", accept: ["blue"],
    hints: [
      "What is the core?",
      "The core is red, blue. The last part shown is red.",
      "Red is place 1 of the core. Place 2 comes next - which colour is it?",
    ],
    wrongFeedback:
      "Walk the core: red, blue, red, blue, red - the core's next part is blue.",
  },
  {
    n: 2, type: "short",
    question: "Pattern: 1, 2, 1, 2, 1, 2, ___, ___. What two numbers come next?",
    answer: "1, 2",
    hints: [
      "What is the core?",
      "The core is 1, 2, and it has just finished.",
      "A new core starts: its first number, then its second number.",
    ],
    wrongFeedback:
      "The core is 1, 2. After a full core, the core starts again: 1, then 2.",
  },
  {
    n: 3, type: "mc",
    question: "Pattern: leaf, leaf, acorn, leaf, leaf, ___. What comes next?",
    choices: ["Leaf", "Acorn", "Stone"], answer: "Acorn",
    hints: [
      "What is the core, and how many parts does it have?",
      "The core is leaf, leaf, acorn. The shown pattern ends with leaf, leaf.",
      "Leaf is place 1, leaf is place 2 - place 3 comes next. What is in place 3?",
    ],
    wrongFeedback:
      "Count the places in the core: leaf(1), leaf(2), acorn(3). The pattern shows leaf, leaf - place 3 is next.",
  },
  {
    n: 4, type: "short",
    question: "Pattern: big, small, big, small, big, small, big, ___. What comes next?",
    answer: "Small", accept: ["small"],
    hints: [
      "What is the core?",
      "The core is big, small. The last part shown is big.",
      "Big is place 1. The next part is place 2 - big or small?",
    ],
    wrongFeedback:
      "The core is big, small. The last part shown is big - place 1 - so place 2 comes next.",
  },
  {
    n: 5, type: "short",
    question: "A necklace pattern goes: bead, bead, star, bead, bead, star, bead, ___, ___. What comes next, and what comes after that?",
    answer: "Bead, star", accept: ["bead, star"],
    hints: [
      "What is the core of the necklace pattern?",
      "The core is bead, bead, star. Count the shown parts: two full cores, then one bead.",
      "One bead is place 1. Say place 2, then place 3.",
    ],
    wrongFeedback:
      "The core is bead, bead, star. One bead of the new core is shown, so place 2 (bead) and place 3 (star) come next.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Pattern: hop, hop, skip, hop, hop, skip, hop, ___. Tom says the next part is \"skip,\" because skip comes right after hop. Why is Tom wrong?",
    answer: "The core is hop, hop, skip. After one hop comes a second hop, not the skip. The next part is hop.", accept: ["The core is hop, hop, skip. The next part is hop", "The next part is hop"],
    hints: [
      "Say the whole core out loud. How many hops are in it?",
      "The core is hop, hop, skip - two hops. The shown pattern ends with just one hop.",
      "After ONE hop in this core, the next part is another ___ - not the skip yet.",
    ],
    wrongFeedback:
      "Tom used only the last hop. The core has two hops before the skip - count both hops first.",
  },
  {
    n: 7, type: "short",
    question: "Pattern: A, A, B, B, A, A, B, ___. What comes next?",
    answer: "B",
    hints: [
      "What is the core? How many parts?",
      "The core is A, A, B, B. The new core shows A, A, B.",
      "Three places are filled. Place 4 comes next - which letter is in place 4?",
    ],
    wrongFeedback:
      "The core is A, A, B, B (4 parts). Three parts of the new core are shown: A, A, B - place 4 is next.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Pattern: sun, star, moon, sun, star, moon, sun, ___, ___, ___. What three parts come next?",
    answer: "Star, moon, sun", accept: ["star, moon, sun"],
    hints: [
      "What is the core?",
      "The core is sun, star, moon. A sun is shown at the start of a new core.",
      "Finish this core first (two parts), then start the next core (one part). Say all three in order.",
    ],
    wrongFeedback:
      "The core is sun, star, moon. One sun of the new core is shown, so star and moon finish this core, then sun starts the next one.",
  },
];

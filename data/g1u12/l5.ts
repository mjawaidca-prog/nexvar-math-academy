// Lesson G1U12 L5 - transcribed from curriculum/content/G1U12-patterns-cycles.md
import type { PracticeItem } from "../u04";

export const G1U12L5_GOAL =
  "I can tell what comes next in a cycle. I know a cycle goes around and around.";

export const G1U12L5_VOCAB = [
  { term: "Cycle", def: "a pattern that goes around and around, in the same way, forever." },
  { term: "Season", def: "one of the four parts of the year: spring, summer, fall, winter." },
  { term: "Life cycle", def: "the stages a living thing goes through, again and again." },
  { term: "Chrysalis", def: "the resting stage of a butterfly, after the caterpillar." },
];

export const G1U12L5_TEACHING = {
  workedExample:
    "The seasons go around in a cycle. Step 1: Start at spring. Then comes summer. Step 2: Then fall. Then winter. Step 3: After winter, the cycle does not stop - spring comes again. Say it: spring, summer, fall, winter - then spring again. Say it plainly: a cycle has no end. The last part leads back to the first part.",
  selfExplanation: {
    prompt: "After winter, what season comes?",
    choices: [
      "Spring - the cycle starts again",
      "Nothing - the year is done",
    ],
    answer: "Spring - the cycle starts again",
  },
  paired: "It is summer. A family picks berries in the summer sun. Which season comes right after summer? -> Fall",
  faded:
    "\"Spring, summer, ___, winter - then spring again.\" -> fall",
};

export const G1U12L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Name the four seasons in order, starting with spring.",
    answer: "Spring, summer, fall, winter", accept: ["spring, summer, fall, winter"],
    hints: [
      "Which season is first in the question?",
      "The wheel goes: spring, then the hot season, then the leaf-falling season, then the cold season.",
      "Say all four in order, starting with spring.",
    ],
    wrongFeedback:
      "Say the seasons as a wheel: spring first, and winter is the last one before spring comes back.",
  },
  {
    n: 2, type: "mc",
    question: "It is winter. Which season comes next?",
    choices: ["Fall", "Spring", "Summer"], answer: "Spring",
    hints: [
      "Where is winter on the seasons wheel - first, or last?",
      "Winter is last. A cycle starts again after its last part.",
      "The season that starts the wheel again is the answer - which one is it?",
    ],
    wrongFeedback:
      "Winter is the last season on the wheel. After the last part, the cycle starts again at spring.",
  },
  {
    n: 3, type: "short",
    question: "Day, night, day, night. What comes after night?",
    answer: "Day", accept: ["day"],
    hints: [
      "How many parts does this cycle have?",
      "Day and night take turns: day, night, day, night.",
      "After night, the wheel comes back to the first part - ___.",
    ],
    wrongFeedback:
      "The cycle has two parts that take turns. After night, the wheel comes back to day.",
  },
  {
    n: 4, type: "short",
    question: "A butterfly's life goes: egg, caterpillar, chrysalis, butterfly. What comes right after the caterpillar?",
    answer: "Chrysalis", accept: ["chrysalis"],
    hints: [
      "Say the four stages in order, slowly.",
      "Egg first, caterpillar second. The resting stage is third.",
      "The stage right after the caterpillar is the ___.",
    ],
    wrongFeedback:
      "Walk the stages in order: egg, then caterpillar, then the resting stage.",
  },
  {
    n: 5, type: "short",
    question: "A family watches the seasons. In summer they pick berries. In the next season, the leaves change colour and fall. Which season is that?",
    answer: "Fall", accept: ["fall"],
    hints: [
      "Which season comes right after summer?",
      "On the wheel: spring, summer, then the season of falling leaves.",
      "The leaves season is called ___.",
    ],
    wrongFeedback:
      "The season right after summer is the one with falling leaves.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam's plant grew from a seed into a tall plant. Sam says, \"Now the plant will turn back into a seed, because it is a cycle.\" Why is Sam wrong?",
    answer: "The plant does not turn back into a seed. It makes new seeds, and the cycle starts again with the new seeds.", accept: ["The plant makes new seeds; it does not turn back into a seed", "the plant makes new seeds", "It makes new seeds"],
    hints: [
      "Does a cycle run backwards, or forwards into new seeds?",
      "The tall plant makes seeds. Those seeds are new - they were not the plant turning back.",
      "Say it: the plant makes ___ seeds, and the cycle starts again with them.",
    ],
    wrongFeedback:
      "A cycle does not run backwards. The plant's new seeds - not the plant itself - start the cycle again.",
  },
  {
    n: 7, type: "short",
    question: "It is fall. Leaves are falling from the trees. Which season comes after fall?",
    answer: "Winter", accept: ["winter"],
    hints: [
      "Find fall on the seasons wheel. What is next to it?",
      "Spring, summer, fall - the next season is the cold, snowy one.",
      "After fall comes ___.",
    ],
    wrongFeedback:
      "Go around the wheel: spring, summer, fall, then the cold season.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write the seasons in order, starting from summer. Keep going until you get back to summer.",
    answer: "Summer, fall, winter, spring, summer", accept: ["summer, fall, winter, spring, summer"],
    hints: [
      "Start where the question starts: summer.",
      "Walk the wheel: summer, fall, winter, spring.",
      "A cycle comes back to its start. Write one more season to close the wheel - where did you begin?",
    ],
    wrongFeedback:
      "Start at summer and walk the whole wheel: fall, winter, spring - and the cycle brings you back to the start.",
  },
];

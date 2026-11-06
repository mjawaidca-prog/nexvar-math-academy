// Lesson G1U11 L3 - transcribed from curriculum/content/G1U11-comparing-length-size.md
// NOTE: Q6 is an OPEN-ITEM conversion (see report). The source item is an open
// error-analysis question whose key is a stated reason, not a one-word answer;
// it is converted to MC using the source's canonical keyed reasoning as the
// correct choice, with distractors drawn from the item itself (Lee's own claim)
// and the item stem. Position (Q6) and gate status are preserved.
import type { PracticeItem } from "../u04";

export const G1U11L3_GOAL =
  "I can tell which thing covers more. I can tell which thing holds more.";

export const G1U11L3_VOCAB = [
  { term: "Area", def: "how much a thing covers." },
  { term: "Capacity", def: "how much a thing holds." },
  { term: "Covers", def: "spreads out over the top of something." },
  { term: "Holds", def: "keeps things inside it, like water in a cup." },
];

export const G1U11L3_TEACHING = {
  workedExample:
    "A big towel and a small towel lie on a mat. Step 1: The small towel covers only part of the mat. Bits of mat still show. Step 2: The big towel covers the whole mat. No mat shows. Step 3: Say it: the big towel covers more. It has the bigger area. Say it plainly: covering is about the top of a thing, not how long it is.",
  selfExplanation: {
    prompt: "How can you tell which towel covers more?",
    choices: [
      "See which one hides more of the mat",
      "See which one is longer",
      "See which one is taller",
    ],
    answer: "See which one hides more of the mat",
  },
  paired: "A small leaf covers part of a stone. A big leaf covers the whole stone. Which leaf covers more? -> The big leaf",
  faded:
    "\"A red mat covers the whole floor spot. A blue mat leaves some floor showing. The ___ mat covers more.\" -> red",
};

export const G1U11L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A big towel covers the whole mat. A small towel covers only part of the mat. Which towel covers more?",
    answer: "The big towel", accept: ["the big towel", "big towel"],
    hints: [
      "How much of the mat does each towel hide?",
      "One towel hides the whole mat. The other hides only part.",
      "Hiding more means covering more - which towel hides the whole mat?",
    ],
    wrongFeedback:
      "Look at how much mat each towel hides. The one that hides more covers more.",
  },
  {
    n: 2, type: "mc",
    question: "Which thing covers more area?",
    choices: ["A stamp that covers a tiny corner of a letter", "A blanket that covers a whole bed", "A dot that covers a tiny spot on a page"], answer: "A blanket that covers a whole bed",
    hints: [
      "Think about the size of the spot each thing covers.",
      "A stamp and a dot cover tiny spots. A blanket covers a whole bed.",
      "Pick the thing that spreads over the biggest space.",
    ],
    wrongFeedback:
      "A blanket spreads over a whole bed. A stamp and a dot cover only tiny spots.",
  },
  {
    n: 3, type: "mc",
    question: "Two boxes sit on the floor. The green box has a wide top that covers lots of floor. The red box has a small top that covers a little floor. Which box covers more area?",
    choices: ["The green box", "The red box", "They cover the same"], answer: "The green box",
    hints: [
      "Which top covers more floor?",
      "The wide top covers lots of floor; the small top covers a little.",
      "Covering more floor means more area - which box is it?",
    ],
    wrongFeedback:
      "Covering the floor is area. The wide top covers more floor.",
  },
  {
    n: 4, type: "short",
    question: "A leaf covers part of a stone. A big leaf covers the whole stone. Which leaf covers more of the stone?",
    answer: "The big leaf", accept: ["the big leaf", "big leaf"],
    hints: [
      "How much of the stone does each leaf hide?",
      "One leaf hides part. One leaf hides the whole stone.",
      "Hiding the whole stone means covering ___.",
    ],
    wrongFeedback:
      "The leaf that hides the whole stone covers more than the leaf that hides only part.",
  },
  {
    n: 5, type: "short",
    question: "Water from the red jug fills the blue jug, and some water is left in the red jug. Which jug holds more?",
    answer: "The red jug", accept: ["the red jug", "red jug"],
    hints: [
      "Where did the water end up?",
      "The blue jug filled up, but water was still left in the red jug.",
      "If a jug still has water left after filling the other, that jug holds ___.",
    ],
    wrongFeedback:
      "The blue jug could not hold all the water. Left-over water means the first jug holds more.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Two bowls are full of popcorn. One bowl is tall and thin. One bowl is short and wide. Lee says, \"The tall bowl holds more, because it is taller.\" Why might Lee be wrong?",
    choices: [
      "Taller does not always mean holds more. The wide bowl might hold more. You have to pour to check.",
      "Lee is right. The tall bowl holds more because it is taller.",
      "Both bowls hold the same, because both bowls are full.",
    ],
    answer: "Taller does not always mean holds more. The wide bowl might hold more. You have to pour to check.",
    hints: [
      "What does Lee use to decide - tallness, or pouring?",
      "A bowl can be wide instead of tall. Wide bowls can hold a lot.",
      "Tall does not always mean holds more. What must you do to know for sure?",
    ],
    wrongFeedback:
      "Height is only one way a bowl is big. A wide bowl can hold more than a tall thin one. Pour and see.",
  },
  {
    n: 7, type: "short",
    question: "Sam pours all the water from his full cup into Mia's empty cup. Mia's cup is not full. Whose cup holds more?",
    answer: "Mia's cup", accept: ["mia's cup"],
    hints: [
      "Did Sam's water fill Mia's cup?",
      "No - there is room left in Mia's cup.",
      "A cup with room left after holding all of Sam's water holds ___ than Sam's cup.",
    ],
    wrongFeedback:
      "Sam's water did not fill Mia's cup, so Mia's cup can hold more than Sam's.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A full bottle pours into an empty bucket. The bottle is now empty, and the bucket still has lots of room. Which holds more, the bottle or the bucket?",
    answer: "The bucket", accept: ["the bucket", "bucket"],
    hints: [
      "Is the bucket full after the bottle is poured in?",
      "No - there is lots of room left, and the bottle is empty.",
      "The thing that can hold all the water AND still has room holds ___.",
    ],
    wrongFeedback:
      "All of the bottle's water went in, and the bucket is not full. The bucket can hold much more.",
  },

];

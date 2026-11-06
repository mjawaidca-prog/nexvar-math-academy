// Lesson G1U10 L4 - transcribed from curriculum/content/G1U10-3d-objects-symmetry.md
import type { PracticeItem } from "../u04";

export const G1U10L4_GOAL =
  "I can fold a shape in half and tell if the two halves match.";

export const G1U10L4_VOCAB = [
  { term: "Half", def: "one of two parts of a whole, when the whole is split in two." },
  { term: "Fold", def: "to bend one part of a paper or shape over onto the other part." },
  { term: "Match", def: "to be exactly the same in size and shape and pattern, so one part covers the other." },
];

export const G1U10L4_TEACHING = {
  workedExample:
    "Take a square. Fold it so the top side lands on the bottom side. Step 1: The square is now in two parts. Step 2: Look: the top part covers the bottom part exactly. Nothing sticks out. Step 3: The two parts are the same size and the same shape. They are matching halves. One more: a circle folded in half through its middle. The two parts cover each other exactly. Matching halves again. Say it plainly: halves match when the fold makes the two parts cover each other exactly.",
  selfExplanation: {
    prompt: "How do you know two halves match?",
    choices: [
      "They cover each other exactly.",
      "They are both paper.",
      "They came from the same shape.",
    ],
    answer: "They cover each other exactly.",
  },
  paired: "A rectangle is folded so its two short sides meet. Do the halves match? -> Yes - the two parts are the same size and shape, and they cover each other exactly",
  faded:
    "\"Fold a shape in half. If the parts cover each other exactly, the halves ___\" -> match",
};

export const G1U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle is folded in half through the middle. Do the two halves match?",
    answer: "Yes", accept: ["Yes - both halves are the same size and shape and cover each other exactly"],
    hints: [
      "Picture the fold: the circle is split into two parts.",
      "Each part is the same size and the same shape - a half-circle.",
      "Parts that cover each other exactly are matching...",
    ],
    wrongFeedback: "Both halves of a folded circle are the same size and shape. They cover each other exactly, so they match.",
  },
  {
    n: 2, type: "mc",
    question: "Which fold makes matching halves on a square?",
    choices: ["The top side folded to the bottom side", "A tiny corner folded over", "A fold where the parts stick out"], answer: "The top side folded to the bottom side",
    hints: [
      "Matching halves must cover each other exactly - no bits sticking out.",
      "A tiny corner fold makes a tiny part and a big part - not halves. A sticking-out fold does not cover.",
      "The fold that splits the square into two equal parts is...",
    ],
    wrongFeedback: "Only folding the top side to the bottom side splits the square into two parts that cover each other exactly.",
  },
  {
    n: 3, type: "short",
    question: "A square is folded from corner to corner. Do the halves match?",
    answer: "Yes", accept: ["Yes - the two triangle halves are the same size and the same shape"],
    hints: [
      "The fold splits the square into two triangles.",
      "The two triangles are the same size and the same shape.",
      "Same-size, same-shape parts that cover each other are matching...",
    ],
    wrongFeedback: "Corner to corner on a SQUARE works: the two triangle halves are exactly the same, so they match.",
  },
  {
    n: 4, type: "short",
    question: "Sam folds a paper in half. He cuts a bump on the fold. He opens the paper. The two sides look the same. Are the two halves matching halves?",
    answer: "Yes", accept: ["Yes - cutting on a fold makes both halves the same"],
    hints: [
      "The paper was folded in half first - the cut went through both parts at once.",
      "That is why the two sides came out the same.",
      "Same size, same shape, covering each other: the halves...",
    ],
    wrongFeedback: "Cutting on a fold copies the cut to both halves at the same time. The halves come out the same, so they match.",
  },
  {
    n: 5, type: "short",
    question: "A flag is folded in half. One half is all red. The other half is half red and half blue. Do the halves match?",
    answer: "No", accept: ["No - one half has blue and the other does not"],
    hints: [
      "Compare the two halves side by side: same colours in the same places?",
      "All red on one side; red and blue on the other.",
      "Different halves do not...",
    ],
    wrongFeedback: "Matching halves must match in every way — size, shape, and colours too. One half has blue and the other does not, so they do not match.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam folds a long rectangle from corner to corner. He says: \"The halves match.\" What is Sam's mistake?",
    choices: ["The parts stick out and do not cover each other, so the halves do not match", "Sam is right — corner to corner always matches", "The fold made too many parts"], answer: "The parts stick out and do not cover each other, so the halves do not match",
    hints: [
      "What must halves do to match - what do you check after folding?",
      "Sam's parts stick out past each other. Covering each other exactly is the test.",
      "Parts that stick out fail the test, so Sam's halves do...",
    ],
    wrongFeedback: "Corner to corner works on a square, not on a long rectangle. Sam's parts stick out, so his halves do not match.",
  },
  {
    n: 7, type: "short",
    question: "A butterfly's left wing has 2 big spots and 1 small spot. Its right wing has 2 big spots and 1 small spot, in the same places. Do the wings match?",
    answer: "Yes", accept: ["Yes - same spots in the same places"],
    hints: [
      "Count the spots on each wing: big ones first, then small ones.",
      "Left: 2 big, 1 small. Right: 2 big, 1 small - and in the same places.",
      "Same spots in the same places means the wings...",
    ],
    wrongFeedback: "Both wings have 2 big spots and 1 small spot in the same places. Folded, they land on each other - they match.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Mia folds a square so the top side lands on the bottom side. She says the two parts are matching halves. Is she right?",
    choices: ["Yes — the parts are the same size and shape, and they cover each other exactly", "No — the parts do not cover each other", "Yes — because the parts are the same colour"], answer: "Yes — the parts are the same size and shape, and they cover each other exactly",
    hints: [
      "What is the test for matching halves? Say it first.",
      "Now check Mia's fold: the parts are two equal rectangles - same size, same shape, nothing sticking out.",
      "Parts that pass the covering test are matching...",
    ],
    wrongFeedback: "Use the test: do the parts cover each other exactly? Mia's two parts do - same size, same shape - so they are matching halves.",
  },
];

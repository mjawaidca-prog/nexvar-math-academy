// Lesson G3U07 L3 - transcribed from curriculum/content/G3U07-equality-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U07L3_GOAL =
  "I can find the unknown that keeps a balance level.";

export const G3U07L3_VOCAB = [
  { term: "Unknown value", def: "an amount we do not know yet. In □ + 4 = 11, the unknown is how much is hiding in the box." },
  { term: "Symbol", def: "a mark that stands for the unknown value. This unit uses a box, □. (A letter can do the same job.)" },
  { term: "Balance", def: "a scale with two pans. It sits level only when both pans hold the same amount - exactly like an equation." },
  { term: "Level", def: "flat and even. A balance is level when the two sides are equal; it tips toward the heavier side when they are not." },
];

export const G3U07L3_TEACHING = {
  workedExample:
    "Model □ + 4 = 11 on a balance. The left pan holds a covered box and 4 loose blocks. The right pan holds 11 blocks. The balance is level, so the pans hold the same amount: □ + 4 = 11. Step 1: Take 4 blocks off the LEFT pan - the box is now alone. Step 2: A balance only stays level if you do the same to both pans, so take 4 blocks off the RIGHT pan too: 11 - 4 = 7 blocks remain. Step 3: The box alone balances 7 blocks: □ = 7. Check by putting it back: 7 + 4 = 11 - the balance is level again.",
  selfExplanation: {
    prompt: "Why must we take blocks off BOTH pans, not just the pan with the box?",
    choices: [
      "Only equal changes keep the balance level and the equation true",
      "So the box ends up alone faster",
    ],
    answer: "Only equal changes keep the balance level and the equation true",
  },
  paired: "A balance is level: left pan □ + 5, right pan 13. Find □ -> □ = 8 (take 5 off both pans: 13 - 5 = 8)",
  faded:
    "\"□ + 6 = 14: take 6 off both pans, so □ = 14 - 6 = ___\" -> 8",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "□" }, { count: 4, tone: "a", crossed: 4 }], label: "□ + 4" },
      right: { groups: [{ count: 11, tone: "a", crossed: 4 }], label: "11" },
      tilt: "level",
      caption: "Take 4 off BOTH pans — the crossed counters — and the beam stays level: the box alone balances the 7 that remain. □ = 7.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "□" }, { count: 5, tone: "a", crossed: 5 }], label: "□ + 5" },
      right: { groups: [{ count: 13, tone: "a", crossed: 5 }], label: "13" },
      tilt: "level",
      caption: "Same fair move: 5 off both pans. The box balances 8.",
    } satisfies VisualSpec,
  },
  teaching2: {
    workedExample:
      "Model 3 x □ = 12 on a balance. The left pan holds 3 identical covered boxes. The right pan holds 12 blocks. The balance is level. Step 1: Split the 12 blocks into 3 equal groups - one group for each box: 12 / 3 = 4. Step 2: Each box balances one group: □ = 4. Check: 3 x 4 = 12. Second form: 15 = □ + 6. The unknown is on the RIGHT pan now. The balance does not care which pan holds the box - take 6 off both pans: 15 - 6 = 9, so □ = 9. Check: 9 + 6 = 15.",
    selfExplanation: {
      prompt: "In 15 = □ + 6, why can we still take 6 off both pans even though the box is on the right?",
      choices: [
        "The sides of an equation are interchangeable, and a balance works the same from either side - equal changes keep it level",
        "Because the right pan is always the one we change first",
      ],
      answer: "The sides of an equation are interchangeable, and a balance works the same from either side - equal changes keep it level",
    },
    paired: "A balance is level: left pan 20 blocks, right pan □ x 4. Find □ -> □ = 5 (20 split into 4 equal groups of 5)",
    faded:
      "\"17 = 9 + □: take 9 off both pans, so □ = 17 - 9 = ___\" -> 8",
  },
};

export const G3U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A balance is level. The left pan holds a box and 2 blocks, written □ + 2, and the right pan holds 9 blocks. What is □?",
    answer: "7", accept: ["□ = 7"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "□" }, { count: 2, tone: "a" }], label: "□ + 2" },
      right: { groups: [{ count: 9, tone: "a" }], label: "9" },
      tilt: "level",
      caption: "The beam is level — the box and 2 counters together are worth 9. What must the box be worth?",
    },
    hints: [
      "What is sitting with the box on its pan?",
      "Picture taking those 2 blocks off both pans - what is left facing the box?",
      "Compute 9 - 2. The box balances that amount.",
    ],
    wrongFeedback:
      "Take 2 blocks off both pans. The right pan is left with 9 - 2 = 7, and the box balances those 7.",
  },
  {
    n: 2, type: "short",
    question: "Find the unknown: □ + 8 = 15",
    answer: "7", accept: ["□ = 7"],
    hints: [
      "The box has 8 added to it. What move undoes adding?",
      "Balance: take 8 off the total pan.",
      "Compute 15 - 8.",
    ],
    wrongFeedback:
      "Undo the +8: take 8 away from the total. 15 - 8.",
  },
  {
    n: 3, type: "short",
    question: "Find the unknown: 4 x □ = 24",
    answer: "6", accept: ["□ = 6"],
    hints: [
      "How many boxes are there, and what do they balance in total?",
      "Split the total into that many equal groups.",
      "Compute 24 / 4 - one group is one box.",
    ],
    wrongFeedback:
      "Four boxes balance 24 blocks. Split 24 into 4 equal groups: 24 / 4.",
  },
  {
    n: 4, type: "short",
    question: "Find the unknown: 13 = □ + 5",
    answer: "8", accept: ["□ = 8"],
    hints: [
      "Which pan holds the box? Does the balance still work?",
      "The sides can swap: read it as □ + 5 = 13.",
      "Take 5 from 13.",
    ],
    wrongFeedback:
      "The box is on the right this time - the balance works the same. Take 5 off both sides: 13 - 5.",
  },
  {
    n: 5, type: "mc",
    question: "A balance has □ + 3 on the left pan and 10 on the right pan, and it is level. Which equation matches the balance?",
    choices: ["□ + 10 = 3", "□ + 3 = 10", "3 + 10 = □", "□ - 3 = 10"], answer: "□ + 3 = 10",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "□" }, { count: 3, tone: "a" }], label: "□ + 3" },
      right: { groups: [{ count: 10, tone: "a" }], label: "10" },
      tilt: "level",
      caption: "Read the pans: a box and 3 on the left, 10 on the right, level. Which equation says exactly that?",
    },
    hints: [
      "Read the left pan first - what expression does it show?",
      "The right pan is a plain number: it becomes the other side unchanged.",
      "Match pan to side, in order: box-plus-3, then =, then 10.",
    ],
    wrongFeedback:
      "Read the pans: left pan becomes the left side (□ + 3), right pan becomes the right side (10). A) swaps in the wrong amounts; D) changes the operation.",
  },
  {
    n: 6, type: "mc",
    question: "A balance is level. The left pan holds 5 x □ and the right pan holds 30. What is □?",
    choices: ["5", "6", "25", "35"], answer: "6",
    hints: [
      "Five boxes balance 30. What is one box worth if the groups are equal?",
      "Try the choices by multiplying: which one, times 5, gives 30?",
      "30 / 5 is the split. That quotient is □.",
    ],
    wrongFeedback:
      "Five boxes balance 30: split 30 into 5 equal groups - 6 each. C) took 5 away from 30; D) added.",
  },
  {
    n: 7, type: "short",
    question: "A bag of marbles and 4 loose marbles balance 13 marbles on a scale. How many marbles are in the bag?",
    answer: "9", accept: ["9 marbles", "□ = 9"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "bag" }, { count: 4, tone: "a" }], label: "bag + 4" },
      right: { groups: [{ count: 13, tone: "a" }], label: "13" },
      tilt: "level",
      caption: "The bag is the box — covered, but countable by balance: bag + 4 balances 13.",
    },
    hints: [
      "What plays the role of the box in this problem?",
      "Write it as a balance: bag + 4 balances 13.",
      "Take 4 off both sides: 13 - 4.",
    ],
    wrongFeedback:
      "The bag is the unknown: □ + 4 = 13. Take the 4 loose marbles off both sides: 13 - 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To find □ in □ + 6 = 14, Jay added 6 to 14 and said □ = 20. Find Jay's error and the correct value of □.",
    answer: "Jay added instead of taking away; □ = 8", accept: ["He should have subtracted 6; □ = 8", "Jay added 6 instead of undoing it; □ = 8", "The +6 must be removed, not added; □ = 8"],
    hints: [
      "Test Jay's answer before judging: does 20 + 6 equal 14?",
      "Jay's move made the left side bigger. The +6 must be REMOVED to free the box.",
      "Compute 14 - 6, then check your value in the equation.",
    ],
    wrongFeedback:
      "Putting more on the pan makes the unknown MORE hidden, not less. Undo what was done to the box.",
  },
  {
    n: 9, type: "short",
    question: "Find the unknown: □ - 5 = 9",
    answer: "14", accept: ["□ = 14"],
    hints: [
      "Something was taken FROM the box. How do you rebuild what the box started with?",
      "Arrow backwards: the box lost 5 and became 9 - put the 5 back on.",
      "Compute 9 + 5.",
    ],
    wrongFeedback:
      "The 5 was taken away from the box. Put it back: 9 + 5 rebuilds the whole box amount.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A balance is level. The left pan holds □ + 7 and the right pan holds 19. Find □.",
    answer: "12", accept: ["□ = 12; take 7 off both pans (19 - 7 = 12). Check: 12 + 7 = 19.", "12; take 7 off both pans"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "□" }, { count: 7, tone: "a", crossed: 7 }], label: "□ + 7" },
      right: { groups: [{ count: 19, tone: "a", crossed: 7 }], label: "19" },
      tilt: "level",
      caption: "The crossed counters show the move: 7 off both pans, and the box stands alone against what is left.",
    },
    hints: [
      "What loose amount sits with the box?",
      "Take that same amount off the 19 pan as well - equal changes only.",
      "Compute 19 - 7 for □, then check by adding it back.",
    ],
    wrongFeedback:
      "The right pan holds 19, so □ + 7 must be worth 19, and 19 - 7 = 12.",
  },
];

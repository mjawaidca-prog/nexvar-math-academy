// Lesson G4U07 L4 - transcribed from curriculum/content/G4U07-equality-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U07L4_GOAL =
  "I can keep an equation true by doing the same thing to both sides - like keeping a balance scale level - and use that idea to free the unknown.";

export const G4U07L4_VOCAB = [
  { term: "Balance model", def: "picturing an equation as a balance scale: the two sides weigh the same, and the scale must stay level." },
  { term: "Preservation of equality", def: "the rule that an equation stays true if the same operation is done to both sides. (\"Preservation\" means keeping something safe - here, keeping the equality safe.)" },
  { term: "Side", def: "one part of an equation: everything left of the equals sign is the left side; everything right of it is the right side." },
];

export const G4U07L4_TEACHING = {
  workedExample:
    "Picture the equation 6 + 4 = 10 as a balance scale. Left pan: 6 + 4. Right pan: 10. The scale is level - that is what the equals sign means. Step 1: Add 3 to the LEFT pan only. Now the left pan holds 9 + 4 = 13 and the right pan still holds 10. 13 is not equal to 10 - the scale tips and the equation is FALSE. The SIDE is everything on one pan: \"the left side\" of 6 + 4 = 10 means the whole 6 + 4, not just the 6. Preservation applies to whole sides, never to single numbers inside them. Step 2: Start over. Add 3 to BOTH pans: 9 + 4 = 13. The scale is level again - the equation stayed true. Say it plainly: whatever you do to one side, you must do to the other. That is preservation of equality, and it is the only legal move with equations. The balance works for x and / too: in n x 3 = 18, \"divide both sides by 3\" is the same fair move - each side is split into 3 equal parts, so the scale stays level. And in n / 3 = 6, \"multiply both sides by 3\" does the opposite job, grouping 3 copies on each side. Same rule, four operations: whatever you do to one side, do to the other.",
  selfExplanation: {
    prompt: "Why did adding 3 to the left pan only break the equation?",
    choices: [
      "The two sides stopped being equal - the scale tipped",
      "Adding 3 is not allowed in equations",
      "Because the left side is the side you are allowed to change",
    ],
    answer: "The two sides stopped being equal - the scale tipped",
  },
  paired: "Start with 8 + 5 = 13. Subtract 2 from both sides and write the new true equation -> 6 + 5 = 11",
  faded:
    "\"Start: 9 + 6 = 15. Add 4 to both sides: 13 + 6 = ___\" -> 19",
  visuals: {
    workedExample: {
      kind: "balance",
      left: {
        groups: [
          { count: 6, tone: "a" },
          { count: 4, tone: "b" },
          { count: 3, tone: "a", moved: true },
        ],
        label: "9 + 4",
      },
      right: {
        groups: [
          { count: 10, tone: "a" },
          { count: 3, tone: "a", moved: true },
        ],
        label: "13",
      },
      caption: "The ringed counters are the +3 — added to BOTH pans. 9 + 4 = 13 and the beam never tipped: whatever you do to one side, do to the other.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: {
        groups: [
          { count: 8, tone: "a", crossed: 2 },
          { count: 5, tone: "b" },
        ],
        label: "6 + 5",
      },
      right: {
        groups: [{ count: 13, tone: "a", crossed: 2 }],
        label: "11",
      },
      caption: "Start 8 + 5 = 13. Cross 2 off both pans — the fair move — and 6 + 5 = 11 is still true.",
    } satisfies VisualSpec,
  },
};

export const G4U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The equation 5 + 6 = 11 is true. If you add 4 to the left side only, is the equation still true? Explain with numbers.",
    answer: "No - the left side becomes 15, but the right side is still 11", accept: ["No. The left side becomes 9 + 6 = 15, but the right side is still 11. 15 is not equal to 11, so the equation is false."],
    hints: [
      "Do the addition and compare the two sides - what two numbers are you comparing?",
      "Left side after the change: 9 + 6 = 15. Right side untouched: 11.",
      "15 and 11 are not equal, so the equation is...",
    ],
    wrongFeedback: "Stop and compare the two sides after the change: the left side becomes 9 + 6 = 15 and the right side is still 11. 15 is not equal to 11.",
  },
  {
    n: 2, type: "short",
    question: "Start with 8 + 5 = 13. You add 2 to the left side. What must you do to the right side to keep the equation true, and what is the new equation?",
    answer: "Add 2 to the right side too: 10 + 5 = 15",
    hints: [
      "What does the balance rule demand whenever one side changes?",
      "The same change on the other side: the right pan must also gain 2, making it 15.",
      "Write both new sides: left is 10 + 5, right is...",
    ],
    wrongFeedback: "The rule has no exceptions: same move, both sides. If the right side stayed 13, the scale tips.",
  },
  {
    n: 3, type: "mc",
    question: "Which action keeps 9 + 4 = 13 true?",
    choices: [
      "Add 3 to the left side only",
      "Subtract 2 from both sides",
      "Add 5 to the right side only",
      "Double the left side only",
    ],
    answer: "Subtract 2 from both sides",
    hints: [
      "Test each action against one question: is the SAME thing done to BOTH sides?",
      "A, C and D each change only one side. Only one option touches both sides the same way.",
      "Option B changes both sides by -2: left becomes 7 + 4 = 11 and right becomes 11.",
    ],
    wrongFeedback: "Any answer that changes one side only tips the scale. Look for the action that treats both sides identically.",
  },
  {
    n: 4, type: "short",
    question: "A balance shows a bag plus 4 loose counters on the left pan and 11 counters on the right pan (n + 4 = 11). After the fair move, how many counters are in the bag?",
    answer: "7",
    hints: [
      "What single move removes the loose counters from the left pan legally?",
      "Take 4 from BOTH pans: the right pan drops from 11 to 7.",
      "The bag now balances the right pan's counters - count them.",
    ],
    wrongFeedback: "Stop and compare: the loose counters must come OFF both pans so the bag stands alone - 11 - 4, not 11 + 4.",
    visual: {
      kind: "balance",
      left: {
        groups: [
          { boxes: 1, boxLabel: "n" },
          { count: 4, tone: "a" },
        ],
        label: "n + 4",
      },
      right: {
        groups: [{ count: 11, tone: "a" }],
        label: "11",
      },
      caption: "Bag plus 4 balances 11. The fair move frees the bag.",
    } satisfies VisualSpec,
  },
  {
    n: 5, type: "short",
    question: "A sealed box plus 6 loose marbles balances 15 loose marbles on a scale. How many marbles are in the box?",
    answer: "9",
    hints: [
      "Write the balance as an equation with b for the box.",
      "b + 6 = 15. The fair move takes 6 off both pans.",
      "The right pan goes from 15 down by 6 - the box balances what is left.",
    ],
    wrongFeedback: "Write the equation first. The box is not 15 and not 6 - it is what balances after the 6 loose marbles are removed from both sides.",
    visual: {
      kind: "balance",
      left: {
        groups: [
          { boxes: 1, boxLabel: "box" },
          { count: 6, tone: "a" },
        ],
        label: "box + 6",
      },
      right: {
        groups: [{ count: 15, tone: "a" }],
        label: "15",
      },
      caption: "A sealed box and 6 loose marbles balance 15. How many marbles hide in the box?",
    } satisfies VisualSpec,
  },
  {
    n: 6, type: "short",
    question: "Three identical bags balance 18 loose counters (n x 3 = 18). What is the fair move that frees one bag? (Name the move - you will use it to solve in L5.)",
    answer: "Divide both sides by 3", accept: ["Divide both sides by 3", "Split both sides into 3 equal groups"],
    hints: [
      "The bags are identical and there are 3 of them - how should the 18 counters be shared among them?",
      "Into 3 equal groups. In symbols that is dividing both sides by 3.",
      "The move names the operation on both sides: split each side into 3 equal groups.",
    ],
    wrongFeedback: "Stop and compare: subtracting 3 shrinks one group instead of sharing it out. Equal bags mean equal groups: the fair move splits BOTH sides into 3 equal groups - divide, do not subtract.",
  },
  {
    n: 7, type: "short",
    question: "For the equation n - 5 = 9, what must be added to both sides to free n, and what is n?",
    answer: "Add 5 to both sides; n = 14",
    hints: [
      "The 5 was taken away from n. What move brings it back?",
      "Add 5 - to the left to cancel the -5, and to the right to keep the balance: 9 + 5.",
      "So n is 9 + 5 - one addition left.",
    ],
    wrongFeedback: "Subtracting 5 again would take n further from freedom. Undo a take-away with a give-back: add.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To solve n + 7 = 15, Chris subtracts 7 from the left side only and announces n = 15. Solve the equation correctly.",
    answer: "n = 8", accept: ["The move: Chris changed only one side, breaking preservation of equality. The answer also fails the check: 15 + 7 = 22, not 15. Correct: subtract 7 from BOTH sides - n = 8. Check: 8 + 7 = 15."],
    hints: [
      "Test Chris's answer first: put 15 into n + 7 = 15. Does it balance?",
      "15 + 7 = 22, not 15 - the answer is wrong, so look at the move: how many sides did Chris change?",
      "The fair move subtracts 7 from both sides: n = 15 - 7. Finish it, then check in the original equation.",
    ],
    wrongFeedback: "Two things went wrong: one side only, and no check. The check would have caught it in seconds: 15 + 7 is not 15.",
  },
  {
    n: 9, type: "short",
    question: "Four identical bags of beads balance 28 loose beads on a scale. Write the equation for one bag and solve it with the fair move.",
    answer: "n x 4 = 28; divide both sides by 4; n = 7 beads", accept: ["n = 7 beads", "7"],
    hints: [
      "Four identical bags - how is the unknown attached to the 4?",
      "n x 4 = 28. The fair move splits 28 into 4 equal groups.",
      "28 divided into 4 equal groups gives groups of...",
    ],
    wrongFeedback: "Identical bags, equal shares. Subtracting 4 answers a different question (\"four fewer\"), not \"four equal groups.\"",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "n" }], label: "4 × n" },
      right: { groups: [{ count: 28, tone: "a" }], label: "28" },
      caption: "Four identical bags balance 28 loose beads. Split the 28 into 4 equal groups — that is dividing both sides by 4.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve n / 3 = 6 using preservation of equality, and check your answer by putting it back into the original equation.",
    answer: "n = 18", accept: ["n = 18", "Multiply both sides by 3: n = 18. Check: 18 / 3 = 6 - the claim is true."],
    hints: [
      "n is divided by 3. What move undoes a division, and where must it be applied?",
      "Multiply - both sides: the left becomes just n, and the right becomes 6 x 3.",
      "n is 6 x 3 - now finish, and prove it in the original equation.",
    ],
    wrongFeedback: "An answer is not finished until it survives the check. Put your n back into n / 3 = 6: if the division does not land on 6, the move was wrong.",
  },
];

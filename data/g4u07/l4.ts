// Lesson G4U07 L4 - transcribed from curriculum/content/G4U07-equality-equations.md
import type { PracticeItem } from "../u04";

export const G4U07L4_GOAL =
  "I can keep an equation true by doing the same thing to both sides - like keeping a balance scale level - and use that idea to free the unknown.";

export const G4U07L4_VOCAB = [
  { term: "Balance model", def: "picturing an equation as a balance scale: the two sides weigh the same, and the scale must stay level." },
  { term: "Preservation of equality", def: "the rule that an equation stays true if the same operation is done to both sides. (\"Preservation\" means keeping something safe - here, keeping the equality safe.)" },
  { term: "Side", def: "one part of an equation: everything left of the equals sign is the left side; everything right of it is the right side." },
];

export const G4U07L4_TEACHING = {
  workedExample:
    "Picture the equation 6 + 4 = 10 as a balance scale. Left pan: 6 + 4. Right pan: 10. The scale is level - that is what the equals sign means. Step 1: Add 3 to the LEFT pan only. Now the left pan holds 9 + 4 = 13 and the right pan still holds 10. 13 is not equal to 10 - the scale tips and the equation is FALSE. Step 2: Start over. Add 3 to BOTH pans: 9 + 4 = 13. The scale is level again - the equation stayed true. Say it plainly: whatever you do to one side, you must do to the other. That is preservation of equality, and it is the only legal move with equations.",
  selfExplanation: {
    prompt: "Why did adding 3 to the left pan only break the equation?",
    choices: [
      "The two sides stopped being equal - the scale tipped",
      "Adding 3 is not allowed in equations",
    ],
    answer: "The two sides stopped being equal - the scale tipped",
  },
  paired: "Start with 8 + 5 = 13. Subtract 2 from both sides and write the new true equation -> 6 + 5 = 11",
  faded:
    "\"Start: 9 + 6 = 15. Add 4 to both sides: 13 + 6 = ___\" -> 19",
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
    wrongFeedback: "If you said \"still true,\" you kept the old value for the left side. Recalculate the side you changed, then compare.",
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
    wrongFeedback: "If you said 15, you added. The loose counters must come OFF both pans so the bag stands alone.",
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
  },
  {
    n: 6, type: "short",
    question: "Three identical bags balance 18 loose counters (n x 3 = 18). How many counters are in each bag, and what move finds it?",
    answer: "6 counters - split the 18 into 3 equal groups (divide both sides by 3)", accept: ["6"],
    hints: [
      "The bags are identical and there are 3 of them - how should the 18 counters be shared among them?",
      "Into 3 equal groups. In symbols that is dividing both sides by 3.",
      "18 split into 3 equal groups gives groups of...",
    ],
    wrongFeedback: "If you subtracted 3, you shrank one group instead of sharing. Equal bags mean equal groups: divide.",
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
      "To solve n + 7 = 15, Chris subtracts 7 from the left side only and announces n = 15. Find Chris's two mistakes (the move, and the answer) and solve the equation correctly, with a check.",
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve n / 3 = 6 using preservation of equality, and check your answer by putting it back into the original equation.",
    answer: "n = 18", accept: ["Multiply both sides by 3: n = 18. Check: 18 / 3 = 6 - the claim is true."],
    hints: [
      "n is divided by 3. What move undoes a division, and where must it be applied?",
      "Multiply - both sides: the left becomes just n, and the right becomes 6 x 3.",
      "n is 6 x 3 - now finish, and prove it in the original equation.",
    ],
    wrongFeedback: "An answer is not finished until it survives the check. Put your n back into n / 3 = 6: if the division does not land on 6, the move was wrong.",
  },
];

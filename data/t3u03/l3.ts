// Lesson T3U03 L3 - transcribed from curriculum/content/T3U03-linear-measurement.md
import type { PracticeItem } from "../u04";

export const T3U03L3_GOAL =
  "I can solve perimeter, circumference, and shipping (length + width + height) problems, choose the right operation before I compute (3.6), and rearrange the perimeter and circumference formulas to find a missing dimension (A1).";

export const T3U03L3_VOCAB = [
  { term: "Perimeter", def: "the total distance AROUND a flat shape: the sum of all its side lengths. For a rectangle, P = 2(l + w) - two lengths and two widths." },
  { term: "Circumference", def: "the perimeter of a circle: the distance around it. C = πd, or C = 2πr. It is a LENGTH (cm), never an area." },
  { term: "Length + width + height (L + W + H)", def: "the shipping measure: carriers add a parcel's three dimensions. It is not a volume and not a perimeter - just the sum of the three edges that meet at one corner." },
];

export const T3U03L3_TEACHING = {
  workedExample:
    "A rectangular garden is 6.5 m long and 4 m wide. Fencing goes all the way around. How much fencing? Step 1 (choose the operation, 3.6): Fencing runs AROUND - this is perimeter, a sum of sides. Not length x width; that is the covering (area), a different job. Step 2: P = 2(l + w) = 2(6.5 + 4) = 2 x 10.5. Step 3: P = 21 m. Verify by the long way: 6.5 + 4 + 6.5 + 4 = 21.",
  selfExplanation: {
    prompt: "You are buying baseboard for a room 5 m by 3.5 m. Your plan should be:",
    choices: [
      "Add all four wall lengths",
      "Multiply 5 x 3.5 to get the floor area",
    ],
    answer: "Add all four wall lengths",
  },
  paired: "A deck is 4.8 m by 3.6 m. Railing goes on all four sides. How much railing? -> 16.8 m (2 x (4.8 + 3.6) = 2 x 8.4)",
  faded:
    "\"Picture frame, 45 cm by 30 cm: P = 2(45 + ___) = 2 x 75 = ___ cm.\" -> 30; 150 cm",
};

export const T3U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the perimeter of a rectangle 8.2 m long and 5.5 m wide.",
    answer: "27.4 m", accept: ["27.4"],
    hints: [
      "How many sides does the trip around a rectangle have, and which are equal?",
      "P = 2(l + w): add the length and width first.",
      "Set it up: 2 x (8.2 + 5.5) = 2 x ? = ? m.",
    ],
    wrongFeedback:
      "You added ONE length and ONE width - half the trip around. A rectangle has two of each: double the sum.",
  },
  {
    n: 2, type: "short",
    question: "Find the circumference of a circle with radius 10 cm.",
    answer: "62.8 cm", accept: ["62.8"],
    hints: [
      "You are given the radius, not the diameter - which form of the formula takes a radius?",
      "C = 2πr: the 2, the π, and the r all multiply.",
      "Set it up: 2 x 3.14 x 10 = ? cm.",
    ],
    wrongFeedback:
      "You used π x r. With a radius, the formula is 2πr - the 2 is part of it. (Or double the radius to d = 20 and use πd.)",
  },
  {
    n: 3, type: "short",
    question: "A shipping box measures 70 cm x 50 cm x 40 cm. The carrier's standard limit is L + W + H ≤ 150 cm. Does the box ship standard? Show the sum.",
    answer: "No", accept: ["No - 70 + 50 + 40 = 160 cm > 150 cm", "No, 160 cm"],
    hints: [
      "What exactly does the carrier add - and what is the limit?",
      "Three numbers, one sum, then a comparison: sum ≤ 150 ships standard.",
      "Set it up: 70 + 50 + 40 = ? cm; is ? ≤ 150?",
    ],
    wrongFeedback:
      "L + W + H is a SUM - the carrier adds the three dimensions; it does not ask for volume. Add: 70 + 50 + 40, then compare with 150.",
  },
  {
    n: 4, type: "mc",
    question: "You need the length of trim that goes around the edge of a circular hot-tub cover. Which plan is correct?",
    choices: ["π x diameter", "length x width", "length + width + height", "π x radius²"], answer: "π x diameter",
    hints: [
      "Trim around a circle measures a length, an area, or a shipping sum?",
      "Around a circle = circumference, and the formula that starts from the diameter is π x d.",
      "Eliminate: B and D give square units (areas); C is for parcels. The length plan remains.",
    ],
    wrongFeedback:
      "πr² is an AREA - a covering in square units. Trim goes AROUND: a length. Around a circle is circumference, πd.",
  },
  {
    n: 5, type: "short",
    question: "Edging goes around a square tile pattern. One side measures 3 3/4 ft. How much edging is needed?",
    answer: "15 ft", accept: ["15"],
    hints: [
      "How many sides does a square have, and how do they compare?",
      "Perimeter of a square = 4 x one side.",
      "Set it up: 4 x 15/4 ft = ? ft.",
    ],
    wrongFeedback:
      "That is ONE side. A square has four equal sides: 4 x 3 3/4. (In fractions: 4 x 15/4 = 15.)",
  },
  {
    n: 6, type: "short",
    question: "A rectangular pen is 12.5 m long and 9 m wide. One LONG side is the barn wall and needs no fencing. How much fencing is needed for the other three sides?",
    answer: "30.5 m", accept: ["30.5"],
    hints: [
      "Draw the pen: which of the four sides is the barn, and which three need fence?",
      "One length (the open long side) plus two widths.",
      "Set it up: 12.5 + 9 + 9 = ? m.",
    ],
    wrongFeedback:
      "That fences all four sides - but the barn IS one long side. Fence only the three open sides: one length and two widths.",
  },
  {
    n: 7, type: "short",
    question: "Tape wraps once around a pipe of diameter 45 cm. How long must the tape be?",
    answer: "141.3 cm", accept: ["141.3"],
    hints: [
      "Around a pipe: which formula, and is 45 a radius or a diameter?",
      "Diameter is given, so C = πd uses it directly.",
      "Set it up: 3.14 x 45 = ? cm.",
    ],
    wrongFeedback:
      "You halved first and used πr. With the diameter given, C = πd uses it directly - halving halves your answer.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom needs ribbon around a round cake pan of diameter 24 cm. He computes 3.14 x 12 = 37.68 cm and cuts that much ribbon. Find his error and the correct length.",
    answer: "He halved the diameter to 12 and then used the πd formula, which needs the full diameter. C = 3.14 x 24 = 75.36 cm. His ribbon is exactly half the needed length.",
    accept: ["75.36 cm"],
    hints: [
      "Tom's first move was halving 24 to 12. Which formula was he about to use - and does that formula want a 12 or a 24?",
      "πd wants the diameter itself; 2πr wants the radius AND the 2. Tom mixed the two forms.",
      "Recompute with the diameter whole: 3.14 x 24 = ? cm, and compare with Tom's 37.68 - what fraction of the need is it?",
    ],
    wrongFeedback:
      "The number alone is not the analysis: name the move that went wrong - radius substituted into the diameter formula - or the same error returns on the retake.",
  },
  {
    n: 9, type: "short",
    question: "(A1) A rectangle has perimeter 36 cm and width 7 cm. Find its length. Show the isolation steps and verify by substitution.",
    answer: "11 cm", accept: ["11 cm - 36 = 2(l + 7) so l + 7 = 18, then l = 11; verify: 2(11 + 7) = 36", "11"],
    hints: [
      "Write the perimeter formula with l unknown and everything else filled in. What is multiplied by 2?",
      "Undo in reverse: first divide both sides by 2 (preservation of equality), then subtract 7 from both sides.",
      "Set it up: l + 7 = 36 / 2 = ?; then l = ? - 7 = ? cm. Verify by putting your l back into 2(l + 7).",
    ],
    wrongFeedback:
      "Check: 36 = 2(l + 7) means l + 7 is HALF of 36, which is 18 - the 2 multiplies the whole bracket. Undo the x 2 first, then the + 7.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) A pulley's circumference is 94.2 cm. Find its diameter. Show the isolation and verify by substitution.",
    answer: "30 cm", accept: ["30 cm - 94.2 = 3.14 x d so d = 94.2 / 3.14 = 30; verify: 3.14 x 30 = 94.2", "30"],
    hints: [
      "Write C = πd with the numbers in. What operation is attached to d, and what undoes it?",
      "Divide both sides by 3.14 - the same division on both sides keeps the equality true.",
      "Set it up: d = 94.2 / 3.14 = ? cm. Verify: 3.14 x ? should rebuild 94.2.",
    ],
    wrongFeedback:
      "You MULTIPLIED by π. To isolate d, undo the multiplication: divide the circumference by 3.14. Dividing makes the diameter smaller than the circumference - as it must be.",
  },
];

// Lesson T3U03 L2 - transcribed from curriculum/content/T3U03-linear-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U03L2_GOAL =
  "I can measure and calculate inside and outside diameters of pipes and tubes with a caliper, and I can find the midpoint of any length - decimals or fractions - and explain the strategy I used.";

export const T3U03L2_VOCAB = [
  { term: "Outside diameter (OD)", def: "the distance across the OUTSIDE of a pipe or tube, through its centre. A caliper's jaws closing around a pipe read the OD." },
  { term: "Inside diameter (ID)", def: "the distance across the open INSIDE of a pipe - the space a fitting or another pipe must fit into." },
  { term: "Wall thickness", def: "the thickness of the pipe's material. A pipe has TWO walls across any diameter line: ID = OD - 2 x wall thickness." },
  { term: "Midpoint", def: "the point exactly halfway along a length. Finding it is halving: midpoint measurement = length / 2." },
];

export const T3U03L2_TEACHING = {
  workedExample:
    "A caliper closes around the outside of a pipe and reads 8.4 cm. The pipe wall is 0.3 cm thick. Find the inside diameter. Step 1: Draw the diameter line in your head: wall - open space - wall. The line crosses the wall material TWICE. Step 2: ID = OD - 2 x wall = 8.4 - 2 x 0.3 = 8.4 - 0.6. Step 3: ID = 7.8 cm. Verify: 7.8 + 0.6 = 8.4 - the ID rebuilds the OD.",
  selfExplanation: {
    prompt: "Why is the wall thickness subtracted TWICE?",
    choices: [
      "The diameter line crosses a wall on each side of the pipe",
      "Once for the inside and once for the outside",
      "Because the caliper jaws measure the wall twice, once at each jaw",
    ],
    answer: "The diameter line crosses a wall on each side of the pipe",
  },
  paired: "A pipe has OD 5.0 cm and wall thickness 0.2 cm. Find the ID. -> 4.6 cm (5.0 - 2 x 0.2 = 5.0 - 0.4)",
  faded:
    "\"A copper tube has OD 2.2 cm and wall 0.15 cm. ID = 2.2 - 2 x ___ = 2.2 - 0.30 = ___ cm.\" -> 0.15; 1.90 cm",
  visuals: {
    workedExample: {
      kind: "circle",
      diameter: {
        label: "OD = 8.4 cm"
      },
      caption: "The pipe's cross-section, with its outside diameter labelled: OD = 8.4 cm. A diameter line crosses wall, open space, wall — the 0.3 cm wall is crossed twice — so the inside diameter is 8.4 − 2 × 0.3 = 7.8 cm."
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      diameter: {
        label: "OD = 5.0 cm"
      },
      caption: "This pipe's outside diameter is 5.0 cm, and its wall is 0.2 cm thick, crossed twice on any diameter line. Inside diameter: 5.0 − 2 × 0.2 = 4.6 cm."
    } satisfies VisualSpec,
  },
};

export const T3U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A pipe's outside diameter is 10.2 cm and its wall thickness is 0.4 cm. Find the inside diameter.",
    answer: "9.4 cm", accept: ["9.4"],
    hints: [
      "Which diameter are you given, and which one is asked for - does the answer get bigger or smaller?",
      "Draw the diameter line: wall, space, wall. The formula is ID = OD - 2 x wall.",
      "Set it up: 10.2 - 2 x 0.4 = 10.2 - ? = ? cm.",
    ],
    wrongFeedback:
      "The diameter line crosses TWO walls - one on each side. Subtract 0.4 twice: 10.2 - 0.8.",
    visual: {
      kind: "circle",
      diameter: {
        label: "OD = 10.2 cm"
      },
      caption: "The pipe's cross-section: outside diameter 10.2 cm. The wall, 0.4 cm thick, sits on both ends of the diameter line — the inside diameter, which is not labelled, is what remains between the two walls."
    },
  },
  {
    n: 2, type: "short",
    question: "A hose has an inside diameter of 1.9 cm and a wall thickness of 0.25 cm. Find its outside diameter.",
    answer: "2.4 cm", accept: ["2.4"],
    hints: [
      "You start from the inside space and rebuild the whole pipe - adding or subtracting?",
      "OD = ID + 2 x wall: two walls go back on.",
      "Set it up: 1.9 + 0.25 + 0.25 = ? cm.",
    ],
    wrongFeedback:
      "Going from ID to OD you ADD the walls back - both of them: 1.9 + 0.25 + 0.25.",
    visual: {
      kind: "circle",
      diameter: {
        label: "ID = 1.9 cm"
      },
      caption: "This circle is the hose's open inside: inside diameter 1.9 cm. The wall, 0.25 cm thick, goes back on at both ends of the line to rebuild the outside diameter — which is not labelled, because it is yours to find."
    },
  },
  {
    n: 3, type: "mc",
    question: "A caliper's jaws close around the OUTSIDE of a pipe and the scale reads 6.35 cm. This reading is the pipe's:",
    choices: ["Inside diameter", "Outside diameter", "Midpoint", "Circumference"], answer: "Outside diameter",
    hints: [
      "What did the caliper's jaws actually touch?",
      "Jaws outside the pipe read the distance across the outside.",
      "Eliminate: midpoint is a length along, circumference is a distance around - neither is a jaw reading across the outside surface.",
    ],
    wrongFeedback:
      "The jaws never entered the pipe - they touched only the outer surface. What the jaws touch is what gets measured: the outside.",
  },
  {
    n: 4, type: "short",
    question: "Find the midpoint of a dowel 15.4 cm long. State the measurement from one end.",
    answer: "7.7 cm", accept: ["7.7"],
    hints: [
      "Midpoint means what operation on 15.4?",
      "Halve in parts: half of 15, half of 0.4.",
      "Set it up: 7.5 + 0.2 = ? cm - then double your answer to check it rebuilds 15.4.",
    ],
    wrongFeedback:
      "Check by doubling: 7.2 x 2 = 14.4, not 15.4. Halving 15.4: half of 15 is 7.5, half of 0.4 is 0.2 - total 7.7.",
    visual: {
      kind: "numberLine",
      min: -2,
      max: 18,
      step: 2,
      start: 0,
      bracket: {
        from: 0,
        to: 15.4,
        label: "15.4 cm"
      },
      caption: "The dowel as a line, 15.4 centimetres from end to end. The midpoint is not marked — mark it yourself: the measurement from one end to the exact middle is what the question asks for."
    },
  },
  {
    n: 5, type: "short",
    question: "A shelf board is 6 1/2 ft long. A support bracket must go exactly at the centre. How far from one end do you measure to mark the centre?",
    answer: "3 1/4 ft", accept: ["3 1/4"],
    hints: [
      "The centre of 6 1/2 ft is what fraction of the way along?",
      "Halve each part separately: the 6, then the 1/2.",
      "Set it up: 3 + 1/4 = ? ft.",
    ],
    wrongFeedback:
      "That halves only the 6 and drops the 1/2. Halve both parts: half of 6 is 3, half of 1/2 is 1/4.",
    visual: {
      kind: "numberLine",
      min: -2,
      max: 9,
      step: 1,
      start: 0,
      bracket: {
        from: 0,
        to: 6.5,
        label: "6 1/2 ft"
      },
      caption: "The shelf board as a line, 6 1/2 feet from end to end. The centre is not marked — the bracket's measurement from one end is yours to find. Halve the whole feet and the half foot separately."
    },
  },
  {
    n: 6, type: "short",
    question: "On a tape measure, a cut mark sits exactly on the third sixteenth-mark past 5 in. Write the measurement as a fraction of an inch.",
    answer: "5 3/16 in", accept: ["5 3/16"],
    hints: [
      "How many equal divisions make up each inch on this part of the tape?",
      "The marks are sixteenths: count them - 1, 2, 3 past the whole number.",
      "Write it as: whole number 5, plus 3 parts of size 1/16.",
    ],
    wrongFeedback:
      "The tape is divided into SIXTEENTHS here, not thirds. Count the marks: 3 sixteenths past the 5 is 5 3/16.",
  },
  {
    n: 7, type: "short",
    question: "A round table has a diameter of 1.44 m. A centrepiece must sit at the exact centre. How far from the edge of the table do you place it?",
    answer: "0.72 m", accept: ["0.72"],
    hints: [
      "The centre of a circle sits at the midpoint of which line?",
      "The diameter runs edge to edge through the centre; the centre splits it in half.",
      "Set it up: 1.44 / 2 = ? m.",
    ],
    wrongFeedback:
      "That is the full diameter - edge to edge. The centre is the MIDPOINT of that line: halve it.",
    visual: {
      kind: "circle",
      diameter: {
        label: "d = 1.44 m"
      },
      caption: "The table top, with its diameter labelled: 1.44 m, edge to edge through the centre. The centrepiece sits at the centre of this line — its distance from the edge, half the diameter, is not labelled."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya closes a caliper around a pipe: it reads 7.6 cm. She reports, \"The inside diameter is 7.6 cm - the wall is only 0.3 cm, so it doesn't matter.\" Find her error and the correct inside diameter.",
    answer: "7.0 cm",
    accept: ["7.0 cm", "7 cm", "She reported the OD as the ID. The wall counts twice: ID = 7.6 - 2 x 0.3 = 7.0 cm."],
    hints: [
      "What did the caliper measure - and what did Priya claim it measured?",
      "Two different diameters are in play; the wall separates them, twice over.",
      "Set it up: ID = 7.6 - 2 x 0.3 = 7.6 - ? = ? cm, then judge whether 0.6 cm 'doesn't matter' for a fitting.",
    ],
    wrongFeedback:
      "'Thin' is not 'zero' - and 0.3 cm is the standard wall on real pipe; fittings are sized to tenths. Two walls: subtract 0.6 in total.",
    visual: {
      kind: "circle",
      diameter: {
        label: "OD = 7.6 cm"
      },
      caption: "What the caliper actually measured: the cross-section's outside diameter, 7.6 cm. Priya reported this number as the inside diameter — but the 0.3 cm wall crosses the line twice between the outside and the open inside."
    },
  },
  {
    n: 9, type: "short",
    question: "A pipe has an inside diameter of 4.2 cm. A solid rod with an outside diameter of 4.4 cm is supposed to slide inside it. Does the rod fit? Explain with the numbers.",
    answer: "No", accept: ["No - the rod (4.4 cm) is wider than the space (4.2 cm); it cannot fit", "No, it cannot fit"],
    hints: [
      "Which two numbers must be compared for a fit - the rod's which-diameter against the pipe's which-diameter?",
      "A fit needs: thing going in (its OD) ≤ space it enters (the ID).",
      "Compare directly: is 4.4 ≤ 4.2?",
    ],
    wrongFeedback:
      "Fitting is a comparison of the ROD's outside against the PIPE's inside: 4.4 > 4.2. The rod is 0.2 cm too wide.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 7,
      step: 1,
      points: [
        {
          value: 4.2,
          label: "pipe ID = 4.2 cm",
          tone: "a"
        },
        {
          value: 4.4,
          label: "rod OD = 4.4 cm",
          tone: "b"
        }
      ],
      caption: "The fit, as two points on one line: the pipe's inside space is 4.2 cm (tone a) and the rod's outside is 4.4 cm (tone b). A fit needs the rod's point to sit at or left of the pipe's point — compare the two positions and say whether the rod fits."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A board 9 3/4 in long must be cut into two equal pieces. State the midpoint measurement.",
    answer: "4 7/8 in",
    accept: ["4 7/8 in - halve the parts: half of 9 is 4 1/2, half of 3/4 is 3/8, total 4 7/8", "4 7/8"],
    hints: [
      "Equal pieces means each piece is what fraction of 9 3/4?",
      "Work in eighths: rewrite 9 3/4 as an improper fraction over 4, halve it, then convert back.",
      "Set it up: 39/4 / 2 = 39/8 = ? in - and describe the string-fold that finds the same point by hand.",
    ],
    wrongFeedback:
      "You halved the whole-number part twice-counted: 9 / 2 is 4 1/2, not 4, and the 3/4 still needs halving (3/8). 4 1/2 + 3/8 = 4 7/8. Check: double it - does it rebuild 9 3/4?",
    visual: {
      kind: "numberLine",
      min: -2,
      max: 12,
      step: 1,
      start: 0,
      bracket: {
        from: 0,
        to: 9.75,
        label: "9 3/4 in"
      },
      caption: "The board as a line, 9 3/4 inches from end to end. The midpoint is not marked — state its measurement, and describe a no-calculator strategy (halving the parts, or folding a string) that finds the same point."
    },
  },
];

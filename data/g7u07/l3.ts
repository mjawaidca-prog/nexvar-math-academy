// Lesson G7U07 L3 - transcribed from curriculum/content/G7U07-L3-central-angles.md
import type { PracticeItem } from "../u04";
import type { G7U07LessonData } from "./index";

export const G7U07L3_GOAL =
  "I can find a missing central angle: all central angles sum to 360°.";

export const G7U07L3_VOCAB = [
  { term: "Central angle", def: "an angle whose vertex (corner point) is at the centre of a circle and whose sides are radii." },
  { term: "Sector", def: "the wedge (pie-slice) region of a circle cut out by two radii and the arc between them. A central angle and its sector always match: bigger angle, bigger slice." },
  { term: "Vertex", def: "the corner point where the two sides of an angle meet. For a central angle, the vertex is the centre of the circle." },
];

export const G7U07L3_TEACHING: G7U07LessonData["teaching"] = {
  workedExample:
    "A pizza is cut into 4 equal slices by two diameters crossing at the centre. Step 1: Each slice is a sector. Each slice's angle has its vertex at the centre and radii for sides - each is a central angle. Step 2: Walking around the centre, the 4 angles fill one complete turn with no gaps and no overlaps: their sum is exactly 360°. Step 3: The slices are equal, so each central angle is 360 / 4 = 90°. Say it plainly: central angles behave like slices of one whole pie - however you cut the circle from the centre, the angles around the centre always add to 360°.",
  selfExplanation: {
    prompt: "What makes an angle a CENTRAL angle?",
    choices: [
      "Its vertex is at the centre of the circle and its sides are radii",
      "Its vertex is on the circumference and its sides are chords",
    ],
    answer: "Its vertex is at the centre of the circle and its sides are radii",
  },
  paired: "A pie is cut into 5 equal slices. Each slice's central angle? -> 72° (360 / 5)",
  faded:
    "\"A circle is cut into 8 equal sectors. Each central angle is 360 / 8 = ___°\" -> 45°",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [
        { angle: 90, label: "90°" },
        { angle: 90, label: "90°" },
        { angle: 90, label: "90°" },
        { angle: 90, label: "90°" },
      ],
      caption: "Four equal slices: the angles around the centre fill one whole turn — 360 ÷ 4 = 90° each.",
    },
    paired: {
      kind: "circle",
      sectors: [
        { angle: 72, label: "72°" },
        { angle: 72, label: "72°" },
        { angle: 72, label: "72°" },
        { angle: 72, label: "72°" },
        { angle: 72, label: "72°" },
      ],
      caption: "Five equal sectors: 360 ÷ 5 = 72° at the centre of each.",
    },
  },
};

export const G7U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle is divided into 9 equal sectors. What is the central angle of each sector?",
    answer: "40°", accept: ["40"],
    hints: [
      "Equal sectors share the full 360° equally - which operation splits 360 into 9 equal parts?",
      "Central angle = 360 / (number of equal sectors).",
      "360 / 9 = 40°.",
    ],
    wrongFeedback:
      "Equal sectors share the full turn equally: 360 / 9 = 40°. The angles around a centre always sum to 360°, so with 9 equal sectors each one is one ninth of 360°.",
  },
  {
    n: 2, type: "short",
    question: "A circle is divided into 3 sectors. Two central angles are 110° and 130°. Find the third central angle.",
    answer: "120°", accept: ["120"],
    hints: [
      "What must all three angles add to?",
      "Add the known pair first: 110 + 130 = 240. The third angle is what 360 still needs.",
      "360 - 240 = 120°.",
    ],
    wrongFeedback:
      "Central angles around a centre sum to 360°: 360 - (110 + 130) = 360 - 240 = 120°. The third angle is whatever the full turn still needs.",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 110, label: "110°" },
        { angle: 130, label: "130°" },
        { angle: 120, label: "?" },
      ],
      caption: "Two angles take 240° of the turn. What is left for the third?",
    },
  },
  {
    n: 3, type: "mc",
    question: "A central angle of a circle has its vertex at:",
    choices: [
      "A point on the circumference",
      "The centre of the circle",
      "The end of a diameter",
      "Outside the circle",
    ],
    answer: "The centre of the circle",
    hints: [
      "\"Central\" is the clue - centre of what?",
      "A central angle's sides are radii, and radii start at the centre.",
      "The vertex is the centre - the second choice.",
    ],
    wrongFeedback:
      "'Central' names the vertex position: a central angle's vertex is the centre of the circle, and its sides are radii. A vertex on the circumference would make a different kind of angle.",
  },
  {
    n: 4, type: "short",
    question: "A circle graph is divided into 4 sectors with central angles 90°, 90°, 60° and one unknown angle. Find the unknown angle.",
    answer: "120°", accept: ["120"],
    hints: [
      "Same total as always - what is it?",
      "Known sum: 90 + 90 + 60 = 240.",
      "360 - 240 = 120°.",
    ],
    wrongFeedback:
      "Add the known angles first: 90 + 90 + 60 = 240. The unknown angle is what the full 360° still needs: 360 - 240 = 120°.",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 90, label: "90°" },
        { angle: 90, label: "90°" },
        { angle: 60, label: "60°" },
        { angle: 120, label: "?" },
      ],
      caption: "90 + 90 + 60 = 240°. The unknown sector holds the rest of the 360°.",
    },
  },
  {
    n: 5, type: "short",
    question: "A round cake is cut into 6 equal slices. What is the central angle of each slice?",
    answer: "60°", accept: ["60"],
    hints: [
      "Equal slices -> equal central angles sharing 360°.",
      "360 / 6.",
      "Each slice: 60°.",
    ],
    wrongFeedback:
      "Equal slices share 360° equally: 360 / 6 = 60° per slice. The number of slices divides the full turn.",
  },
  {
    n: 6, type: "short",
    question: "A sector is exactly one quarter of a circle. What is its central angle?",
    answer: "90°", accept: ["90"],
    hints: [
      "One quarter of the full turn around the centre - one quarter of what total?",
      "360 / 4.",
      "90°. (A half circle would be 180°; a quarter is half of that.)",
    ],
    wrongFeedback:
      "One quarter of the full turn: 360 / 4 = 90°. A quarter of a circle always has a 90° central angle (a half circle would be 180°).",
  },
  {
    n: 7, type: "mc",
    question: "The central angles of all the sectors of any circle always sum to:",
    choices: ["180°", "90°", "360°", "It depends on the size of the circle"], answer: "360°",
    hints: [
      "The angles fill one complete turn around the centre - how many degrees in a complete turn?",
      "A complete turn is 360° whether the circle is a coin or a Ferris wheel - size does not matter.",
      "360° - the third choice.",
    ],
    wrongFeedback:
      "180° is a HALF turn - the angles on a straight line. Central angles fill a COMPLETE turn around the centre, so they sum to 360°.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"These three central angles - 80°, 95° and 175° - fill a whole circle.\" Is Sam right?",
    choices: [
      "Yes - they add to 360°",
      "No - they add to 350°, leaving a 10° gap",
      "No - they add to 340°, leaving a 20° gap",
    ],
    answer: "No - they add to 350°, leaving a 10° gap",
    hints: [
      "Don't trust the claim - what should the sum be, and what is it actually?",
      "Add carefully: 80 + 95 = 175; 175 + 175 = 350.",
      "350 is not 360: the claim fails by 10°.",
    ],
    wrongFeedback:
      "Add the three angles: 80 + 95 + 175 = 350°. Central angles around a centre must sum to exactly 360° - this set leaves a 10° gap, so it does not fill the circle.",
  },
  {
    n: 9, type: "short",
    question: "A Ferris wheel has 8 passenger cars equally spaced around the rim. What is the central angle between two neighbouring cars?",
    answer: "45°", accept: ["45"],
    hints: [
      "Equally spaced cars make equal sectors - how many?",
      "360 / 8.",
      "45° between neighbours.",
    ],
    wrongFeedback:
      "Equally spaced cars make 8 equal sectors around the centre: 360 / 8 = 45° between neighbouring cars.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - equal parts after a known part",
    question:
      "A circle is divided into 4 sectors: one sector has central angle 150°, and the other three sectors are equal to each other. Find the central angle of each of the three equal sectors.",
    answer: "70°", accept: ["70", "70° each"],
    hints: [
      "First take the known 150° away from the total - how many degrees remain for the three equal sectors together?",
      "Remaining: 360 - 150 = 210°, shared equally 3 ways.",
      "210 / 3 = 70° each. Check: 150 + 70 + 70 + 70 = 360.",
    ],
    wrongFeedback:
      "Two steps. First, what is left for the three equal sectors together? 360 - 150 = 210°. Then share it equally: 210 / 3 = 70° each. Check: 150 + 70 + 70 + 70 = 360. An answer of 210° has stopped after step one.",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 150, label: "150°" },
        { angle: 70, label: "?" },
        { angle: 70, label: "?" },
        { angle: 70, label: "?" },
      ],
      caption: "One big sector of 150° — the other three are equal. What does each one get from what remains?",
    },
  },
];

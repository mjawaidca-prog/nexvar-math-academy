// Lesson G4U09 L6 - transcribed from curriculum/content/G4U09-area-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U09L6_GOAL =
  "I can name the benchmark angles - 45°, 90°, 180°, 270°, 360° - as fractions of a full circle, and I can estimate an angle's measure by comparing it with the benchmarks.";

export const G4U09L6_VOCAB = [
  { term: "Benchmark", def: "a known angle you compare other angles to (45°, 90°, 180°, 270°, 360°)." },
  { term: "Quarter turn", def: "a turn of 90°, one quarter (1/4) of a full circle." },
  { term: "Half turn", def: "a turn of 180°, one half (1/2) of a full circle." },
  { term: "Full turn", def: "a turn of 360°, the whole circle (4/4)." },
];

export const G4U09L6_TEACHING = {
  workedExample:
    "Build the benchmark set from the full circle. Step 1: Full turn = 360° = the whole circle = 4/4. Step 2: Half turn = 360 / 2 = 180° = 1/2 of the circle. Quarter turn = 360 / 4 = 90° = 1/4. Three-quarter turn = 90 + 90 + 90 = 270° = 3/4. Step 3: Half of a quarter turn = 90 / 2 = 45° = 1/8 of the circle. Say it plainly: the benchmarks are just the friendly fractions of the circle - 1/8, 1/4, 1/2, 3/4, and the whole - wearing degree labels.",
  selfExplanation: {
    prompt: "270° is 3/4 of a circle because...",
    choices: [
      "270 is a big number",
      "Three quarter turns of 90° make 270°, and three quarters of the circle is 3/4",
    ],
    answer: "Three quarter turns of 90° make 270°, and three quarters of the circle is 3/4",
  },
  paired: "What fraction of a full circle is 180°, and what turn is it? -> 1/2; a half turn",
  faded:
    "\"A three-quarter turn: 90 + 90 + 90 = ___°, which is ___ of a full circle\" -> 270; 3/4",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [{ angle: 45, label: "45° = 1/8", tone: "a" }, { angle: 45, label: "45° (90° in all = 1/4)" }, { angle: 45, label: "45°" }, { angle: 45, label: "45° (180° in all = 1/2)" }, { angle: 45, label: "45°" }, { angle: 45, label: "45° (270° in all = 3/4)" }, { angle: 45, label: "45°" }, { angle: 45, label: "45° (360° in all = the whole circle)" }],
      caption: "Cut the circle into 45° slices and the benchmarks count themselves: 1 slice is 1/8, 2 make 1/4, 4 make 1/2, 6 make 3/4, 8 make the whole.",
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      sectors: [{ angle: 180, label: "180° = 1/2", tone: "a" }, { angle: 180, label: "rest of the circle" }],
      caption: "The shaded sector is exactly half the circle: 180° is a half turn, 1/2 of the full circle.",
    } satisfies VisualSpec,
  },
};

export const G4U09L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many degrees are in a half turn?",
    answer: "180°", accept: ["180"],
    hints: [
      "A half turn is what fraction of the full circle?",
      "Half of the full 360°.",
      "Compute 360 / 2 for the benchmark value.",
    ],
    wrongFeedback:
      "A half turn is half of the full circle: 360 / 2 = 180°.",
  },
  {
    n: 2, type: "short",
    question: "What fraction of a full circle is a 90° angle?",
    answer: "1/4",
    visual: {
      kind: "circle",
      sectors: [{ angle: 90, label: "90°", tone: "a" }, { angle: 270, label: "rest of the circle" }],
      caption: "Four of these sectors would fill the circle — this one is one of the four equal parts.",
    },
    hints: [
      "How many 90° turns fit in a full turn?",
      "Count quarter slices: 90, 180, 270, 360 - four of them.",
      "One 90° slice is one out of those four equal parts - write the fraction.",
    ],
    wrongFeedback:
      "Count the quarter slices in a full turn: 90, 180, 270, 360 - four of them, so one 90° angle is 1/4 of the circle.",
  },
  {
    n: 3, type: "mc",
    question: "A turn of 270° is what fraction of a full circle?",
    choices: ["1/4", "1/2", "3/4", "The whole circle"], answer: "3/4",
    visual: {
      kind: "circle",
      sectors: [{ angle: 270, label: "270°", tone: "a" }, { angle: 90, label: "90°" }],
      caption: "The big sector is three quarter turns swept into one: 90 + 90 + 90.",
    },
    hints: [
      "Build 270 from quarter turns of 90.",
      "90 + 90 + 90 = 270 - how many quarters is that?",
      "Three quarters of the slices - match it to the fraction choices.",
    ],
    wrongFeedback:
      "Build 270 from quarter turns: 90 + 90 + 90 = 270 - three quarter turns, so 270° is 3/4 of the circle.",
  },
  {
    n: 4, type: "short",
    question: "A 45° angle is half of a 90° angle. What fraction of a full circle is 45°?",
    answer: "1/8",
    visual: {
      kind: "circle",
      sectors: [{ angle: 45, label: "45°", tone: "a" }, { angle: 315, label: "rest of the circle" }],
      caption: "This slice is half of a quarter-turn slice — halving 1/4 of the circle gives a smaller fraction of it.",
    },
    hints: [
      "90° is 1/4 of the circle. What is half of 1/4?",
      "Halving a quarter slice gives an eighth slice.",
      "Write the fraction for one of the eight equal slices of the circle.",
    ],
    wrongFeedback:
      "90° is 1/4 of the circle, and 45° is half of 90° - half of a quarter is an eighth: 45° is 1/8 of the circle.",
  },
  {
    n: 5, type: "short",
    question: "A skater turns a quarter turn, then turns another quarter turn in the same direction. How many degrees has the skater turned in all, and what turn is that?",
    answer: "180° - a half turn", accept: ["180°", "180 degrees - a half turn"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 90, label: "90°", tone: "a" }, { angle: 90, label: "90°", tone: "b" }, { angle: 180, label: "rest of the circle" }],
      caption: "Two quarter turns in the same direction fill half the circle in all: 90 + 90 = 180°, a half turn.",
    },
    hints: [
      "A quarter turn is how many degrees?",
      "Two quarter turns, added.",
      "Add 90 + 90 and name the resulting benchmark turn.",
    ],
    wrongFeedback:
      "Two quarter turns added: 90 + 90 = 180°, which is a half turn.",
  },
  {
    n: 6, type: "mc",
    question: "An angle is a little wider than a quarter turn (90°) but much less than a half turn (180°). What is the best estimate of its measure?",
    choices: ["30°", "100°", "200°", "350°"], answer: "100°",
    hints: [
      "Trap the angle: it is above which benchmark and below which?",
      "\"A little wider than 90\" stays near 90; A is below the trap, C and D are past 180.",
      "Only one choice is a little above 90 - find it.",
    ],
    wrongFeedback:
      "Trap the angle between benchmarks: a little above 90 and far below 180. Only 100° sits in that trap.",
  },
  {
    n: 7, type: "short",
    question: "A full turn is 360°. How many quarter turns (90° each) make one full turn?",
    answer: "4",
    hints: [
      "Count by quarter turns: 90, 180, 270, ...",
      "Keep counting until you reach the full 360.",
      "Divide 360 by 90 - the quotient is the count of quarter turns.",
    ],
    wrongFeedback:
      "Count quarter turns up to the full circle: 90, 180, 270, 360 - four quarter turns (360 / 90 = 4).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"A 45° angle is 1/4 of a circle, because 45 is a small number.\" Find Tom's mistake.",
    answer: "45° is 1/8 of a circle, not 1/4",
    accept: ["A quarter of a circle is 360 / 4 = 90°, not 45°. 45° is HALF of a quarter turn, so 45° is 1/8 of a full circle. Fractions of a circle are decided by dividing 360, never by whether a number feels small.", "1/8"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 45, label: "45°", tone: "a" }, { angle: 315, label: "rest of the circle" }],
      caption: "Tom skipped the division: a quarter of the circle is 360 ÷ 4 = 90°, and this slice is only half of that.",
    },
    hints: [
      "Test Tom's claim with division: what is 360 / 4, really?",
      "45 is exactly half of that quarter value.",
      "The mistake is skipping the division - state what fraction 45° truly is.",
    ],
    wrongFeedback:
      "Fractions of a circle come from dividing 360. A quarter is 360 / 4 = 90°. 45° is half of that - an eighth of the circle.",
  },
  {
    n: 9, type: "mc",
    question: "Which benchmark angle is CLOSEST to an angle measuring 175°?",
    choices: ["45°", "90°", "180°", "270°"], answer: "180°",
    visual: {
      kind: "circle",
      sectors: [{ angle: 175, label: "175°", tone: "a" }, { angle: 185, label: "rest of the circle" }],
      caption: "175° stops just short of filling half the circle — it sits a small step away from the 180° benchmark.",
    },
    hints: [
      "Distances: how far is 175 from each benchmark?",
      "175 is 5 away from 180, but 85 away from 90.",
      "The smallest distance wins - choose that benchmark.",
    ],
    wrongFeedback:
      "Compare distances: 175 is only 5 away from 180°, but 85 away from 90° - the closest benchmark is 180°.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A windmill blade starts pointing straight up. It turns a half turn, then turns another half turn in the same direction. How many degrees has the blade turned in all, and what fraction of a full circle is that?",
    answer: "360°, which is the whole circle", accept: ["360°", "360 degrees - a full turn, the whole circle", "360 degrees; the whole circle", "360 degrees; 4/4"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 180, label: "half turn: 180°", tone: "a" }, { angle: 180, label: "half turn: 180°", tone: "b" }],
      caption: "The two turns together sweep 180 + 180 = 360° — the whole circle.",
    },
    hints: [
      "Turn each named turn into degrees first: a half turn is how many degrees?",
      "Add the two turns: 180 + 180.",
      "The total lands on the biggest benchmark - name its fraction of the circle.",
    ],
    wrongFeedback:
      "Turn each named turn into degrees first: a half turn is 180°. 180 + 180 = 360° - the blade has made one full turn, the whole circle.",
  },
];

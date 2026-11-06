// Lesson G4U09 L5 - transcribed from curriculum/content/G4U09-area-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U09L5_GOAL =
  "I can measure an angle with a protractor - centre on the vertex, zero line along one ray, then read the scale that starts at 0 - and I can check my reading against the right-angle benchmark.";

export const G4U09L5_VOCAB = [
  { term: "Protractor", def: "the half-circle measuring tool marked in degrees from 0 to 180." },
  { term: "Centre mark", def: "the small mark (often a hole or cross) at the middle of the protractor's flat edge; it must sit exactly on the angle's vertex." },
  { term: "Zero line", def: "the line from the centre mark to the 0 mark; it is placed along one ray of the angle." },
  { term: "Scale", def: "the row of degree numbers. A protractor has two scales running opposite ways; you read the one that starts at 0 on the side where your zero line lies." },
];

export const G4U09L5_TEACHING = {
  workedExample:
    "We measure an angle using these steps, always in this order: Step 1: Place the centre mark exactly on the vertex of the angle. Step 2: Turn the protractor so the zero line lies along one ray of the angle. Step 3: Follow the other ray out to the scale and read the number where it crosses - using the scale that starts at 0 on the side of your zero line. Reading for this angle: the ray passes through the mark labelled 60 on that scale, so the angle measures 60°. Sanity check (never skip it): 60° is less than 90°, so the angle should look narrower than a book corner - it does. Say it plainly: centre on the vertex, zero on a ray, read from zero. Two placements, then one reading.",
  selfExplanation: {
    prompt: "The centre mark must sit exactly on the vertex because...",
    choices: [
      "The angle opens from the vertex - measuring from anywhere else measures a different opening",
      "So the protractor does not slide around",
    ],
    answer: "The angle opens from the vertex - measuring from anywhere else measures a different opening",
  },
  paired: "The protractor is placed correctly: centre on the vertex, zero line along the bottom ray. The top ray passes through the mark labelled 75 on the scale that starts at 0. What is the measure? -> 75°",
  faded:
    "\"Steps: centre on the ___, zero line along one ___, then read the scale that starts at ___\" -> vertex; ray; 0",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [{ angle: 60, label: "60°", tone: "a" }, { angle: 300, label: "rest of the circle" }],
      caption: "The angle being measured opens 60° — narrower than a book corner, exactly as the sanity check says.",
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      sectors: [{ angle: 75, label: "75°", tone: "a" }, { angle: 285, label: "rest of the circle" }],
      caption: "The ray crosses at 75: this opening is 75°, still narrower than a right angle.",
    } satisfies VisualSpec,
  },
};

export const G4U09L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "You place the protractor correctly: centre on the vertex, zero line along one ray. The other ray passes through the mark labelled 40 on the same scale. What is the measure of the angle?",
    answer: "40°", accept: ["40"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 40, label: "40°", tone: "a" }, { angle: 320, label: "rest of the circle" }],
      caption: "With the placements done, the reading is the opening itself: where the second ray crosses the scale starting at 0.",
    },
    hints: [
      "After the two placements, what do you read?",
      "The number where the second ray crosses the scale that started at 0.",
      "The ray crosses at the mark labelled 40 - report it in degrees.",
    ],
    wrongFeedback:
      "With the centre on the vertex and the zero line along a ray, the measure is simply the label where the other ray crosses that scale: 40°.",
  },
  {
    n: 2, type: "mc",
    question: "When measuring an angle with a protractor, which step comes FIRST?",
    choices: ["Read the number where the ray crosses the scale", "Place the centre mark exactly on the vertex", "Draw the angle bigger", "Count by tens from 90"], answer: "Place the centre mark exactly on the vertex",
    hints: [
      "Nothing can be read until the tool is positioned. What positioning happens first?",
      "The centre mark has a home: one exact point of the angle.",
      "The first step puts the centre on the point where the two rays meet - choose it.",
    ],
    wrongFeedback:
      "Measuring runs in order: centre on the vertex FIRST, then the zero line along a ray, then read the scale. Nothing can be read before the tool is placed.",
  },
  {
    n: 3, type: "short",
    question: "An angle is clearly narrower than a right angle. Its ray passes through 130 on one scale and 50 on the other scale. What is its measure?",
    answer: "50°", accept: ["50"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 50, label: "50°", tone: "a" }, { angle: 310, label: "rest of the circle" }],
      caption: "The angle is narrower than a right angle, so of the two scale numbers — 130 and 50 — only the one below 90 can be its measure.",
    },
    hints: [
      "Two numbers, one angle - what fact about the angle decides between them?",
      "Narrower than a right angle means the measure is below 90.",
      "Of 130 and 50, the one below 90 is the measure - pick it.",
    ],
    wrongFeedback:
      "The two scales always offer a pair that adds to 180. Use the benchmark as judge: narrower than a right angle means below 90, so the measure is 50°, not 130°.",
  },
  {
    n: 4, type: "short",
    question: "A ramp drawn on paper makes an angle with the floor line. With the protractor placed correctly - centre on the vertex, zero line along the floor line - the ramp's edge passes through the mark labelled 25 on the scale that starts at 0. What is the measure of the ramp's angle?",
    answer: "25°", accept: ["25"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 25, label: "25°", tone: "a" }, { angle: 335, label: "rest of the circle" }],
      caption: "The ramp rises at a small opening above the floor line — the crossing mark on the starting-at-0 scale names it.",
    },
    hints: [
      "The placements are already correct; what remains?",
      "Read where the second ray (the ramp edge) crosses the starting-at-0 scale.",
      "The crossing mark is labelled 25 - state the measure in degrees.",
    ],
    wrongFeedback:
      "The placements are already correct, so read the crossing: the ramp's edge crosses at 25 on the scale that starts at 0, so the angle measures 25°.",
  },
  {
    n: 5, type: "short",
    question: "Sam places the centre on the vertex and the zero line along the bottom ray. The top ray passes through the mark labelled 105 on the correct scale. What should Sam record as the measure?",
    answer: "105°", accept: ["105"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 105, label: "105°", tone: "a" }, { angle: 255, label: "rest of the circle" }],
      caption: "Both placements are correct, so Sam records the opening the ray actually crosses at: 105°.",
    },
    hints: [
      "Check the placements first: centre? zero line? Both are right.",
      "So the reading is simply the label where the ray crosses.",
      "The ray crosses at the mark labelled 105 - record it with the degree symbol.",
    ],
    wrongFeedback:
      "Placements correct and the ray crosses at 105 on the right scale - record exactly that: 105°. Benchmark check: wider than 90°, so a number over 90 makes sense.",
  },
  {
    n: 6, type: "mc",
    question: "Which is a CORRECT protractor step?",
    choices: ["Put the centre mark anywhere inside the angle's opening", "Line the zero line up along one ray of the angle", "Always read the bigger of the two scale numbers", "Start counting from the 90 mark"], answer: "Line the zero line up along one ray of the angle",
    hints: [
      "Test each choice against the three measuring steps from the worked example.",
      "A breaks the centre rule; C breaks the benchmark rule; D invents a starting point.",
      "One choice repeats a real step exactly - find it.",
    ],
    wrongFeedback:
      "Test each choice against the steps: the centre belongs exactly on the vertex, you read the scale that starts at 0 on your zero-line side, and counting never starts from 90. Only lining the zero line along a ray is a real step.",
  },
  {
    n: 7, type: "short",
    question: "Two students measure the same angle. Ana reads 60°. Ben reads 120°. The angle is narrower than a right angle. Who read the correct scale?",
    answer: "Ana - the measure is 60°", accept: ["Ana", "Ana, 60°"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 60, label: "60°", tone: "a" }, { angle: 300, label: "rest of the circle" }],
      caption: "One angle, two readings: the opening is narrower than a right angle, and only one of 60 and 120 is below 90.",
    },
    hints: [
      "Both students saw the same ray crossing; the scales offered two numbers. What do the two numbers add to?",
      "The angle's look is the judge: narrower than 90 means the measure is under 90.",
      "The reader whose number is under 90 read the correct scale - name her.",
    ],
    wrongFeedback:
      "The two readings add to 180 - one student read the wrong scale. The angle is narrower than 90°, so the measure must be under 90: Ana's 60°.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai measures an angle. He places the protractor so its centre mark sits in the middle of the angle's opening, NOT on the vertex, and reads 80°. His partner places the centre mark exactly on the vertex, with the zero line along a ray, and reads 65°. What did Kai do wrong, and what is the angle's measure?",
    answer: "65°",
    accept: ["Kai skipped Step 1: the centre mark must sit exactly on the vertex, because the angle opens from the vertex. Measuring from the middle of the opening measures a different opening, so his 80° cannot be trusted. The correctly placed measurement gives the measure: 65°.", "Kai put the centre in the middle of the opening instead of on the vertex - the measure is 65°", "65 degrees", "65° - Kai put the centre in the wrong place"],
    hints: [
      "Compare the two placements - which step of the three did Kai change?",
      "The angle opens from one point; the protractor's centre belongs on that point and nowhere else.",
      "Name the broken step, then trust the reading that was taken with the centre in its proper place.",
    ],
    wrongFeedback:
      "The centre mark belongs on the VERTEX - the point the angle opens from. Anywhere else measures a different opening and gives a number you can't trust.",
  },
  {
    n: 9, type: "short",
    question: "An angle's ray passes through the mark exactly halfway between the 40 mark and the 50 mark on the correct scale. What is the measure of the angle?",
    answer: "45°", accept: ["45"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 45, label: "45°", tone: "a" }, { angle: 315, label: "rest of the circle" }],
      caption: "Halfway between the 40 mark and the 50 mark is its own opening — half of a right angle.",
    },
    hints: [
      "Halfway between two neighbouring ten-marks is what value?",
      "The marks go up by tens: 40, then halfway, then 50.",
      "The halfway value is 5 more than 40 - compute it and add the degree symbol.",
    ],
    wrongFeedback:
      "Scale marks go up by tens, so halfway between 40 and 50 is 45: the angle measures 45°.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Here is a complete measurement: (1) the centre mark is placed on the vertex; (2) the zero line lies along the left-hand ray; (3) the other ray passes through 140 on the scale that starts at 0 from the left, and through 40 on the other scale. The angle opens wider than a right angle. What is the measure of the angle, and how do you know you chose the right scale?",
    answer: "140°",
    accept: ["140°. The scale that starts at 0 where the zero line lies is the reading scale - and the benchmark confirms it: the angle is wider than a right angle, so its measure must be more than 90°, and 140 > 90 while 40 < 90.", "140° - the scale starting at 0 on the zero-line side, and wider than a right angle means over 90°", "140 degrees"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 140, label: "140°", tone: "a" }, { angle: 220, label: "rest of the circle" }],
      caption: "The opening spills well past the quarter circle — wider than a right angle — so the correct scale must be the one giving a number over 90.",
    },
    hints: [
      "Two checks agree here: which scale starts at 0 on the zero-line side, and what does the angle's width vs 90° tell you?",
      "Both checks must point to the same number; the two offered numbers add to 180.",
      "Choose the number that starts from the zero line AND is greater than 90 - state it, with the reason.",
    ],
    wrongFeedback:
      "Read the scale that starts at 0 on the side where your zero line lies. The benchmark check agrees: wider than a right angle means over 90°, so 140° - not 40°.",
  },
];

// Lesson T3U08 L2 - transcribed from curriculum/content/T3U08-lines-angles.md
import type { PracticeItem } from "../u04";

export const T3U08L2_GOAL =
  "I can draw, estimate, measure, replicate and bisect angles of all five types - acute, right, obtuse, straight and reflex - using referent angles to estimate, a protractor to measure, and compass-and-straightedge (or a Mira or carpenter's square) to copy an angle exactly. For a reflex angle I know the protractor only reads the smaller side, so I measure that and subtract from 360°.";

export const T3U08L2_VOCAB = [
  { term: "Reflex angle", def: "an angle greater than 180° and less than 360°: the \"long way around\" between two arms." },
  { term: "Referent angle", def: "a known angle size (22.5°, 30°, 45°, 60°, 90°, 180°) you compare an unknown angle against to estimate it." },
  { term: "Replicate", def: "to copy an angle exactly onto a new location, so the copy measures the same as the original." },
  { term: "Bisect", def: "to split an angle into two equal angles (the bisector ray is located by equal compass arcs)." },
];

export const T3U08L2_TEACHING = {
  workedExample:
    "The five types, by measure: acute (less than 90°), right (exactly 90°), obtuse (between 90° and 180°), straight (exactly 180°), reflex (between 180° and 360°). Estimate first, with referents: an angle that opens a bit wider than the 45° referent but clearly less than 90° is \"about 60°\" - the 60° referent confirms it. Now measure a reflex angle. Two arms make a smaller angle of 130° on one side and the reflex angle on the other. A protractor can only read up to 180°, so it reads the smaller side: 130°. The reflex angle is the rest of the full turn: 360° - 130° = 230°. Say it plainly: a full turn is 360°. Whatever the protractor reads, the reflex angle on the other side is 360° minus that reading - never the reading itself.",
  selfExplanation: {
    prompt: "A protractor alone can't give a reflex angle's measure directly because...",
    choices: [
      "A protractor's scale stops at 180°, so it reads the smaller angle between the arms; the reflex angle is what remains of the full 360° turn",
      "Reflex angles cannot be measured at all",
    ],
    answer: "A protractor's scale stops at 180°, so it reads the smaller angle between the arms; the reflex angle is what remains of the full 360° turn",
  },
  paired: "The smaller angle between two arms is 85°. Find the reflex angle on the other side. -> 275° (360 - 85)",
  faded:
    "\"To measure a reflex angle: read the smaller angle with the protractor, then subtract it from ___.\" -> 360°",
};

export const T3U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which measure is a reflex angle?",
    choices: ["85°", "90°", "180°", "245°"], answer: "245°",
    hints: [
      "Reflex lives in which range - past which landmark and before which landmark?",
      "Past the straight angle (180°) and short of a full turn (360°). Check each option against that window.",
      "Only one option sits strictly between 180° and 360°.",
    ],
  },
  {
    n: 2, type: "short",
    question: "The smaller angle between two arms measures 130°. Find the reflex angle on the other side.",
    answer: "230°", accept: ["230"],
    hints: [
      "The two angles around a point make one full turn - what do they sum to?",
      "A full turn is 360°, and the protractor side is 130°.",
      "Subtract the smaller angle from the full turn.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Estimate: an angle opens to about the same width as two 30° referent angles side by side. Give the estimate.",
    answer: "About 60°", accept: ["60°", "55°", "65°", "any sensible estimate near 60°, e.g. 55°-65°"],
    hints: [
      "Referents add: what is 30° laid beside another 30°?",
      "Two referents side by side make one combined opening.",
      "Add the two referent measures.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A protractor is centred on the vertex with its 0° line along the lower arm. The upper arm passes the mark that reads 70 on the inner scale and 110 on the outer scale. The angle is acute. State its measure.",
    answer: "70°", accept: ["70"],
    hints: [
      "The two scales always offer a pair that sums to 180°. Which member of the pair fits an ACUTE angle?",
      "Acute means less than 90°, so the reading under 90° is the right scale here.",
      "Between 70 and 110, pick the reading that is less than 90°.",
    ],
  },
  {
    n: 5, type: "short",
    question: "On an analog clock, the hands at 4:00 make a smaller angle of 120° - each hour mark is 30°. Find the reflex angle the hands make, going the long way around.",
    answer: "240°", accept: ["240"],
    hints: [
      "Long way around means the rest of the full clock face turn - what total do the two angles make?",
      "The full face is one turn: 360°. The short way is given as 120°.",
      "Subtract the smaller angle from the full turn.",
    ],
  },
  {
    n: 6, type: "short",
    question: "An angle of 86° is bisected. How large is each resulting angle?",
    answer: "43°", accept: ["43° each", "43"],
    hints: [
      "\"Bisect\" does what to a measure?",
      "Splits it into two equal parts.",
      "Halve the given measure.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "What is the FIRST step in replicating an angle with compass and straightedge?",
    choices: ["Draw an arc centred at the original angle's vertex, crossing both arms", "Measure the angle with a protractor", "Draw the new arm anywhere and guess its direction", "Bisect the original angle"], answer: "Draw an arc centred at the original angle's vertex, crossing both arms",
    hints: [
      "Replication carries distances with the compass - where must the first arc be centred so both arms are marked the same distance out?",
      "On the vertex: one arc from it marks a point on each arm at equal distances, setting up every later step. (A protractor measures; this construction copies without a measure.)",
      "The opening move is one arc, centred on the original vertex, cutting both arms.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay is asked for a reflex angle. He places the protractor, reads 140° where the arm crosses the scale, and records the angle as 140°. But the angle asked for opens the wide way around - it is more than a straight angle. Find Jay's mistake and give the correct measure.",
    answer: "220°", accept: ["Jay recorded the SMALLER angle between the arms, which is all a protractor can read. The reflex angle is the rest of the full turn: 360° - 140° = 220°.", "The reflex angle is 220°, not 140°"],
    hints: [
      "A protractor's scale stops at 180° - can the reading 140° itself be a reflex angle?",
      "No: reflex means more than 180°. The 140° is the angle on the OTHER side of the arms.",
      "The reflex measure is the full turn minus the protractor reading.",
    ],
    wrongFeedback:
      "A protractor only ever reports the smaller side - its scale stops at 180°. For the reflex angle, the reading is the START of the calculation: 360° minus the reading.",
  },
  {
    n: 9, type: "short",
    question: "A security camera's sweep is a reflex angle of 236°. A bisector splits the sweep into two equal angles so two sensors can share it. How many degrees does each sensor cover?",
    answer: "118°", accept: ["118"],
    hints: [
      "Splitting into two equal angles - which operation on 236?",
      "Bisecting halves the FULL angle named in the problem, 236°, not the small angle beside it.",
      "Halve the reflex measure itself.",
    ],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which sequence correctly replicates a given angle at a new vertex, using compass and straightedge?",
    choices: [
      "1) Measure the original angle with a protractor. 2) Draw the same measure at the new vertex with the protractor.",
      "1) Draw an arc centred at the original vertex, crossing both arms at P and Q. 2) With the SAME opening, draw an arc centred at the new vertex, crossing the new arm at P'. 3) Set the compass to the distance P to Q; from P', mark Q' on the new arc. 4) Draw the ray from the new vertex through Q'.",
      "1) Draw an arc at the original vertex. 2) Change the compass opening to a rounder number. 3) Draw an arc at the new vertex and join by eye.",
      "1) Draw both arms of the copy freehand so they look like the original.",
    ],
    answer: "1) Draw an arc centred at the original vertex, crossing both arms at P and Q. 2) With the SAME opening, draw an arc centred at the new vertex, crossing the new arm at P'. 3) Set the compass to the distance P to Q; from P', mark Q' on the new arc. 4) Draw the ray from the new vertex through Q'.",
    hints: [
      "Replication with compass and straightedge may not measure or eyeball - which options break that rule at once?",
      "One option measures with a protractor, one changes the opening and joins by eye, one is freehand. The correct sequence carries every distance with the compass: same radius, then the P-to-Q distance transferred.",
      "Only one sequence keeps the opening unchanged and transfers the crossing-to-crossing distance before drawing the ray.",
    ],
  },
];

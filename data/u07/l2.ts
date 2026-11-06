// Lesson U07 L2 - transcribed from curriculum/content/U07-L2-rotation-symmetry.md
import type { PracticeItem } from "../u04";

export const U07L2_GOAL =
  "I can check whether a shape has rotation symmetry by turning it about its centre, I can find the smallest turn that maps it onto itself, and I can state its order of rotation symmetry.";

export const U07L2_VOCAB = [
  { term: "Rotation symmetry", def: "a shape has it when a turn of less than a full turn (360°), about its centre, makes it look exactly the same." },
  { term: "Centre of rotation", def: "the fixed point a shape turns around; for these shapes, the middle of the shape." },
  { term: "Order of rotation symmetry", def: "the number of times a shape maps onto itself in one full 360° turn, counting the full turn." },
  { term: "Quarter turn", def: "a turn of 90°; a half turn is 180° and a three-quarter turn is 270°." },
];

export const U07L2_TEACHING = {
  workedExample:
    "Does a square have rotation symmetry? Mark the centre of the square. Step 1: Turn the square a quarter turn (90°) about its centre. Each side lands where a side was, each vertex lands where a vertex was. The square looks exactly the same. Step 2: So YES - a square has rotation symmetry, and the smallest turn that works is 90°. Step 3: Not every shape passes. Turn a scalene triangle (all sides different) by 90° or 180° about its centre: a long side lands where a short side was. It only looks the same after the full 360° - so it has NO rotation symmetry.",
  selfExplanation: {
    prompt: "A shape has rotation symmetry when...",
    choices: [
      "It looks the same after a turn smaller than 360° about its centre",
      "It looks the same after sliding it sideways",
      "It looks the same after any turn",
    ],
    answer: "It looks the same after a turn smaller than 360° about its centre",
  },
  paired:
    "Does an equilateral triangle have rotation symmetry? What is the smallest turn? -> Yes. Turn it 120° about its centre: each vertex moves to the next vertex's place, and the triangle looks the same. Smallest turn 120°.",
  faded:
    "\"A regular pentagon turned about its centre first looks the same after a turn of ___°.\" -> 72° (360 / 5)",
};

export const U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "A square is turned 90° about its centre. Does it look exactly the same as before the turn? Answer Yes or No.",
    answer: "Yes",
    hints: [
      "After a quarter turn, does each side land where a side was?",
      "All four sides are equal and all four corners are right angles, so the turned square covers the original exactly.",
      "Yes - a quarter turn maps a square onto itself.",
    ],
    wrongFeedback:
      "All four sides equal, all corners right angles: after a quarter turn each side lands where a side was - Yes, it looks exactly the same.",
  },
  {
    n: 2, type: "mc",
    question: "What is the smallest turn that maps a square onto itself?",
    choices: ["45°", "180°", "90°", "360°"], answer: "90°",
    hints: [
      "The square matches after every quarter turn - how many degrees is a quarter of 360°?",
      "360 / 4 = 90.",
      "The smallest working turn is 90°.",
    ],
    wrongFeedback:
      "The square matches every quarter turn, and a quarter of 360° is 90° - the smallest working turn.",
  },
  {
    n: 3, type: "short",
    question:
      "Does a scalene triangle (all three sides different lengths) have rotation symmetry? Answer Yes or No, and say why in a few words.",
    answer:
      "No - every side is a different length, so any turn smaller than 360° puts a side where a different-length side was.",
    hints: [
      "Turn it 120° in your mind: does the longest side land on a side of the same length?",
      "Each vertex of a scalene triangle sits between two different side lengths, so no turn can line everything up.",
      "It only matches after the full 360° turn, which does not count - No.",
    ],
    wrongFeedback:
      "Every shape matches itself after a full 360° turn - that is just coming back to the start. Rotation symmetry needs a match at a turn SMALLER than 360°.",
  },
  {
    n: 4, type: "mc",
    question:
      "A regular pentagon is turned about its centre. After which turn does it FIRST look the same again?",
    choices: ["60°", "72°", "90°", "120°"], answer: "72°",
    hints: [
      "A regular pentagon maps onto itself 5 times in a full turn - divide 360 by 5.",
      "360 / 5 = 72.",
      "First match at 72°.",
    ],
    wrongFeedback:
      "Five equal sections: 360 / 5 = 72° is the first match.",
  },
  {
    n: 5, type: "short",
    question:
      "A spinner for a board game is a regular hexagon divided into 6 equal sections. The spinner is turned about its centre pin. What is the smallest turn that makes the spinner look exactly the same as before?",
    answer: "60°", accept: ["60"],
    hints: [
      "How many times does a regular hexagon map onto itself in one full turn?",
      "Order 6, so smallest turn = 360 / 6.",
      "360 / 6 = 60°.",
    ],
    wrongFeedback:
      "Order 6 means matches every 360 / 6 = 60° - the smallest turn is 60°.",
  },
  {
    n: 6, type: "short",
    question: "What is the order of rotation symmetry of an equilateral triangle?",
    answer: "3", accept: ["Order 3"],
    hints: [
      "Count the matches in one full turn: after 120°, 240°, and 360°.",
      "Each match moves every vertex to the next vertex's place.",
      "3 matches - order 3.",
    ],
    wrongFeedback:
      "Count the matches in one full turn: 120°, 240° and 360° - 3 matches, order 3.",
  },
  {
    n: 7, type: "short",
    question: "A shape has order of rotation symmetry 4. What is its smallest turn?",
    answer: "90°", accept: ["90"],
    hints: [
      "Smallest turn = 360° / order.",
      "360 / 4 = 90.",
      "The smallest turn is 90°.",
    ],
    wrongFeedback:
      "Smallest turn = 360° / order: 360 / 4 = 90°.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"A rectangle has order of rotation symmetry 4, because it has 4 sides.\" Find Priya's mistake and give the correct order.",
    answer: "2", accept: ["Order 2", "Its order of rotation symmetry is 2"],
    hints: [
      "Test the claim: turn a rectangle a quarter turn - do the long sides land on long sides?",
      "After 90° the rectangle stands on its side; that is not the same position. After 180° it matches.",
      "Matches at 180° and 360° only - order 2, not 4.",
    ],
    wrongFeedback:
      "The order counts turns that WORK, not sides. A rectangle has 4 sides but only 2 working turns, because a quarter turn stands it on its side. Always test the turn.",
  },
  {
    n: 9, type: "short",
    question:
      "A windmill has 4 identical blades spaced evenly around its centre. The wind turns the blades about the centre. After a turn of 90°, do the blades cover exactly the positions they covered before? After a turn of 45°?",
    answer: "Yes for 90°; No for 45°.",
    accept: ["Yes; No", "Yes for 90, No for 45", "90° - Yes, 45° - No"],
    hints: [
      "Four evenly spaced blades: the order is 4, so matches happen every 360 / 4 degrees.",
      "Matches at 90°, 180°, 270°, 360° - 45° is not one of these.",
      "90° - Yes, each blade lands on the next blade's place. 45° - No, each blade stops halfway between two old positions.",
    ],
    wrongFeedback:
      "Four evenly spaced blades match every 360 / 4 = 90°: Yes for 90° (each blade lands on the next blade's place); No for 45° (each blade stops halfway between positions).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two-part turn test",
    question:
      "A shape on a dot grid is a plus sign made of 5 squares: centre (4, 4), with arms at (4, 5), (4, 3), (3, 4) and (5, 4). It is turned about its centre (4, 4). (a) Does a 90° turn map the shape onto itself? (b) Does a 180° turn map it onto itself?",
    answer: "(a) Yes. (b) Yes.",
    accept: ["Yes; Yes", "Both Yes", "Yes and Yes"],
    hints: [
      "Track one arm: the arm at (4, 5), one step above centre. Where does a 90° turn about the centre send it?",
      "A 90° turn sends the top arm to (5, 4) - exactly where the right arm was. All four arms swap places, so the shape covers itself.",
      "(a) Yes - the arms land on arms. (b) A 180° turn sends each arm to the opposite arm's place, so Yes again. (This plus sign has order 4.)",
    ],
    wrongFeedback:
      "Track one arm through each turn. The 90° turn sends the top arm to the right arm's place, and every arm lands on an arm - Yes. The 180° turn sends each arm to the opposite arm - Yes again. (This plus sign has order 4.)",
    visual: {
      kind: "graph",
      xRange: [0, 8],
      yRange: [0, 8],
      points: [
        { at: [4, 5], label: "(4, 5)", tone: "a" },
        { at: [5, 4], label: "(5, 4)", tone: "a" },
        { at: [4, 3], label: "(4, 3)", tone: "a" },
        { at: [3, 4], label: "(3, 4)", tone: "a" },
        { at: [4, 4], label: "centre (4, 4)", tone: "attention", ring: true },
      ],
      caption: "The plus sign marked by the centres of its 5 squares: four arm centres around the gold-ringed centre (4, 4), one step up, down, left and right. Turn the pattern a quarter turn about the centre — track the top arm centre (4, 5): it lands where the right arm centre (5, 4) sits.",
    },
  },
];

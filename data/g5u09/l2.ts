// Lesson G5U09 L2 - transcribed from curriculum/content/G5U09-symmetry.md
import type { PracticeItem } from "../u04";

export const G5U09L2_GOAL =
  "I can test a shape for rotation symmetry by turning it around its centre point, I can state its order of symmetry (how many times it overlaps itself in one full turn), and I know central symmetry means it overlaps after a half turn (180°).";

export const G5U09L2_VOCAB = [
  { term: "Rotation symmetry", def: "a shape has it when it exactly overlaps itself after a turn smaller than a full turn, around its centre point." },
  { term: "Centre point", def: "the middle point of a shape, the point it turns around (also called the centre of rotation)." },
  { term: "Order of symmetry", def: "the number of times a shape overlaps itself within one full turn of 360° (also called the order of rotation symmetry)." },
  { term: "Central symmetry", def: "rotation symmetry by 180°: after a half turn, every point lands exactly opposite, through the centre." },
];

export const G5U09L2_TEACHING = {
  workedExample:
    "Push a pin through the centre of a square and turn it slowly through one full turn, 360°. Step 1: After a quarter turn (90°) the square overlaps itself exactly - same outline, corners on corners. Step 2: It overlaps again at 180°, again at 270°, and again at 360° back at the start. Step 3: Count the overlaps within the full turn: 4. The order of symmetry of a square is 4. Step 4: Now a rectangle (longer than wide). At 90° the long side would stand upright - no overlap. At 180° it overlaps. At 270° no; at 360° yes. Count: 2 - order 2. The smallest working turn is 360° / order: for the square 360 / 4 = 90°; for the rectangle 360 / 2 = 180°. Say it plainly: the turn test is the fold test's partner - fold for mirrors, turn for spins. And if the ONLY overlap is the full 360° turn itself, the shape has no rotation symmetry, because every shape matches itself after a complete turn.",
  selfExplanation: {
    prompt: "The order of symmetry counts…",
    choices: [
      "The number of sides of the shape",
      "The number of times the shape overlaps itself in one full turn",
    ],
    answer: "The number of times the shape overlaps itself in one full turn",
  },
  paired: "An equilateral triangle turns about its centre. At which turns does it overlap itself, and what is its order? -> It overlaps at 120°, 240° and 360° - order 3. (Smallest turn 360 / 3 = 120°.)",
  faded:
    "\"A shape overlaps itself at 72°, 144°, 216°, 288° and 360°. Its order of symmetry is ___\" -> 5",
};

export const G5U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A square is turned around its centre point through one full turn. At how many positions does it overlap itself exactly, counting the finish position at 360°?",
    answer: "4",
    hints: [
      "How many equal sides and corners does a square have - after what size of turn would a corner land where the next corner was?",
      "Quarter turns: 90°, 180°, 270°, 360° - check each one.",
      "It overlaps at all four quarter-turn positions - 4.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "What is the order of symmetry of a rectangle that is longer than it is wide?",
    choices: ["0", "1", "2", "4"], answer: "2",
    hints: [
      "Try a quarter turn first: does the long side standing upright match the outline?",
      "The rectangle only overlaps at 180° and at 360°.",
      "Two overlaps in the full turn - order 2.",
    ],
  },
  {
    n: 3, type: "short",
    question: "What is the order of symmetry of an equilateral triangle?",
    answer: "3",
    hints: [
      "The triangle has 3 identical corners - the turn that moves each corner to the next corner's place is 360 / 3.",
      "It overlaps at 120°, 240° and 360°.",
      "Three overlaps - order 3.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A slanted parallelogram has no right angles and two pairs of parallel sides. State (a) its number of lines of symmetry and (b) its order of symmetry.",
    answer: "(a) 0 lines of symmetry; (b) order 2", accept: ["0 lines; order 2", "0; 2"],
    hints: [
      "Fold test first: the slanted sides lean - can any fold make the halves coincide?",
      "Now the turn test: pin the centre and try a half turn - where does the top-left vertex land?",
      "No fold works, but the 180° turn lands every vertex on the opposite vertex - 0 lines, order 2.",
    ],
  },
  {
    n: 5, type: "mc",
    question: "Which of these has rotation symmetry but NO line of symmetry?",
    choices: ["A square", "The letter S", "An equilateral triangle", "A circle"], answer: "The letter S",
    hints: [
      "Check each option for a working fold first.",
      "Square, triangle and circle all pass the fold test. S fails every fold - but turn it half a turn and it lands on itself.",
      "S - the letter S.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A pinwheel has 4 identical blades, and every blade curves the same way around the centre. (a) What is the pinwheel's order of symmetry? (b) Does it have any line of symmetry?",
    answer: "(a) Order 4. (b) No line of symmetry", accept: ["(a) Order 4. (b) No - no line of symmetry: a mirror would make the blades curve the opposite way, so the halves can never match.", "4; no"],
    hints: [
      "Count the identical blades - after what turn does each blade land where the next blade was?",
      "360 / 4 = 90° turns work for the spin. For the fold: picture one blade mirrored - which way does its curve point now?",
      "Order 4; the curve flips in a mirror, so no fold matches - no line of symmetry.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A flower has 6 identical petals, evenly spaced around its centre. What is the flower's order of symmetry?",
    answer: "6",
    hints: [
      "How many identical parts are spaced around the centre?",
      "Each turn of 360 / 6 = 60° moves every petal onto the next petal's place.",
      "Six overlaps in a full turn - order 6.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia says: \"A rectangle has order of symmetry 4, because it looks the same after a quarter turn.\" Find Sofia's mistake and state the rectangle's correct order of symmetry.",
    answer: "Order 2", accept: ["Sofia's mistake: after a quarter turn (90°) the rectangle's long side stands upright and the shape does NOT overlap itself - it looks different. The rectangle overlaps only at 180° and 360°, so its order of symmetry is 2.", "2"],
    hints: [
      "Picture the rectangle at 90°: is the outline the same as at the start, or has it tipped onto its side?",
      "A long horizontal rectangle becomes a tall vertical one - same outline only if length and width were equal, and they are not.",
      "The working turns are 180° and 360° only - order 2.",
    ],
    wrongFeedback:
      "Only if the shape's length and width trade places perfectly - true for a square, false for a rectangle. Picture the shape tipped onto its side before you answer.",
  },
  {
    n: 9, type: "short",
    question: "A design has central symmetry. Point P on the design is 3 cm above the centre point. After a half turn (180°), where does P land? Give its distance and direction from the centre.",
    answer: "3 cm below the centre", accept: ["3 cm below the centre (the line from P through the centre reaches its image the same distance on the opposite side)"],
    hints: [
      "In central symmetry, where does the line from a point to its image pass?",
      "Through the centre - and the image is the same distance from the centre as the point itself.",
      "Same distance (3 cm), opposite direction (below) - 3 cm below the centre.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A regular hexagon is turned about its centre. (a) What is its order of symmetry? (b) What is the smallest turn that makes it overlap itself?",
    answer: "(a) Order 6. (b) 60°", accept: ["Order 6; 60° (360° / 6)", "6; 60", "Order 6, smallest turn 60 degrees"],
    hints: [
      "How many identical vertices does a regular hexagon have, spaced evenly around the centre?",
      "Six vertices: the smallest working turn moves each vertex to the next vertex's place - that is one sixth of a full turn.",
      "Order 6; smallest turn 360 / 6 = 60°.",
    ],
  },
];

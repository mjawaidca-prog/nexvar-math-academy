// Lesson G4U09 L4 - transcribed from curriculum/content/G4U09-area-angles.md
import type { PracticeItem } from "../u04";

export const G4U09L4_GOAL =
  "I can describe an angle by its measure in degrees, and I can classify any angle up to 180° as acute, right, obtuse, or straight by comparing it with the 90° right-angle benchmark.";

export const G4U09L4_VOCAB = [
  { term: "Angle", def: "the amount of turn between two lines (rays) that meet at a point; also the opening between them." },
  { term: "Degree (°)", def: "the unit for measuring angles. One degree is 1/360 of a full circle: a full turn is split into 360 equal degrees." },
  { term: "Vertex", def: "the point where the two rays of an angle meet." },
  { term: "Right angle / straight angle", def: "a right angle measures exactly 90° (the corner of a book); a straight angle measures exactly 180° (a straight line - a half turn)." },
];

export const G4U09L4_TEACHING = {
  workedExample:
    "We measure how wide an angle opens, in degrees. Step 1: A full turn (all the way around a circle) is 360°. So 1° is 1/360 of a full turn. Step 2: A quarter turn - the corner of a book, the corner of this page - is 360 / 4 = 90°. That is a right angle, and it becomes our benchmark: the angle we compare all others to. Step 3: A half turn makes a straight line: 360 / 2 = 180°. That is a straight angle. Say it plainly: every angle measure up to 180° is judged against 90°. Less than 90, exactly 90, between 90 and 180, or exactly 180.",
  selfExplanation: {
    prompt: "The right angle (90°) matters so much because...",
    choices: [
      "It is the benchmark: narrower than it, equal to it, or wider than it decides the class",
      "It is the biggest angle",
    ],
    answer: "It is the benchmark: narrower than it, equal to it, or wider than it decides the class",
  },
  paired: "How many degrees is a quarter of a full circle, and what is that angle called? -> 90°, a right angle",
  faded:
    "\"A straight angle is a half turn: 360 / 2 = ___°, so a straight angle measures ___°\" -> 180; 180",
};

export const G4U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many degrees are in a right angle?",
    answer: "90°", accept: ["90", "90 degrees"],
    hints: [
      "A right angle is what fraction of a full turn?",
      "A quarter turn: 360 split into 4 equal parts.",
      "Compute 360 / 4 - that quotient is the measure.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "An angle measures 45°. What class is it?",
    choices: ["Acute", "Right", "Obtuse", "Straight"], answer: "Acute",
    hints: [
      "Compare 45 with the benchmark 90.",
      "45 is less than 90 - narrower than a right angle.",
      "Narrower-than-right has one class name - choose it.",
    ],
  },
  {
    n: 3, type: "short",
    question: "An angle measures 180°. What class is it?",
    answer: "Straight", accept: ["Straight angle"],
    hints: [
      "180 is what fraction of a full 360° turn?",
      "A half turn flattens the two rays into one line.",
      "The class named for exactly 180° is the one that matches a straight line.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "Which angle is obtuse?",
    choices: ["30°", "90°", "120°", "180°"], answer: "120°",
    hints: [
      "Obtuse lives strictly between two boundary numbers. Which?",
      "A is acute, B is right, D is straight - eliminate the boundary cases.",
      "Only one choice sits strictly between 90 and 180 - find it.",
    ],
  },
  {
    n: 5, type: "short",
    question: "One degree is what fraction of a full circle?",
    answer: "1/360",
    hints: [
      "How many degrees fill a whole circle?",
      "One degree is one of those equal parts.",
      "Write it as a fraction: 1 out of the total number of parts.",
    ],
  },
  {
    n: 6, type: "short",
    question: "At 3:00, the clock's hands point straight up (12) and straight to the side (3) - a corner shape. What class is the angle between the hands?",
    answer: "Right angle", accept: ["Right", "Right angle (90°)", "90°"],
    hints: [
      "The hands form the corner of a square. What is that corner called?",
      "Up and to-the-side is a quarter turn of the clock face.",
      "A quarter turn is 360 / 4 degrees - name that angle class.",
    ],
  },
  {
    n: 7, type: "short",
    question: "An angle measures 95°. What class is it?",
    answer: "Obtuse",
    hints: [
      "Place 95 on the line of boundaries: 90 ... 180. Where does it fall?",
      "95 is just past the right-angle boundary, well before straight.",
      "The class for \"between 90 and 180\" is the answer.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: \"A 90° angle is obtuse, because 90 is a big number.\" Find Mia's mistake.",
    answer: "90° is exactly a right angle, not obtuse",
    accept: ["90° is EXACTLY a right angle - it is the boundary itself, not past it. Obtuse starts only above 90° (and stops at 180°). \"Big\" is not the test; comparison with the 90° benchmark is.", "Right angle"],
    hints: [
      "What is special about the number 90 in angle classes?",
      "90 is the right-angle benchmark itself; obtuse means strictly MORE than 90.",
      "Mia's error is at the boundary - state what 90° is called and where obtuse begins.",
    ],
    wrongFeedback:
      "Classes are decided by exact comparison with 90°, not by size feelings. 90° IS the right angle - the boundary itself. Obtuse is strictly more than 90°.",
  },
  {
    n: 9, type: "mc",
    question: "Which angle is acute?",
    choices: ["89°", "90°", "91°", "179°"], answer: "89°",
    hints: [
      "Acute means strictly less than one boundary number.",
      "B is right, C and D are obtuse - one choice is on the acute side of 90.",
      "The only measure below 90 is the answer - boundaries are exact.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A door starts closed (0°). Opened to a right angle, it is at 90°. Opened flat against the wall, it is at 180°. Right now the door is open a bit LESS than flat: wider than a right angle, but not yet straight. What class is the angle, and about how many degrees could it be?",
    answer: "Obtuse",
    accept: ["Obtuse; any measure strictly between 90° and 180° (for example about 150°)", "Obtuse - about 150°"],
    hints: [
      "Use the two landmarks: the door is past 90 but has not reached 180.",
      "\"Wider than right, less than straight\" is the definition of one class.",
      "Name that class, then pick any number that sits between the two landmarks.",
    ],
  },
];

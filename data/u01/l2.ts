// Lesson U01 L2 — transcribed from curriculum/content/U01-L2-the-number-line-magnitude-and-direction.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L2_GOAL =
  "I can place positive and negative numbers on a number line, and I can find a number's magnitude - its distance from zero - which is never negative.";

export const U01L2_VOCAB = [
  { term: "Number line", def: "a line where every number has a position: negatives to the left of 0, positives to the right, equally spaced." },
  { term: "Magnitude", def: "a number's distance from zero. The magnitude of -4 is 4, written |-4| = 4. Magnitude is never negative." },
  { term: "Opposite", def: "two numbers the same distance from zero, on opposite sides: 6 and -6 are opposites. (We use opposites fully in L4.)" },
];

export const U01L2_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "Plot -3 and 5, then find each magnitude. Step 1: On the number line, -3 sits 3 units to the LEFT of zero; 5 sits 5 units to the RIGHT. Step 2: Magnitude means distance from zero, and distance is measured without a direction: |-3| = 3 and |5| = 5. Step 3: Point back at L1: -3°C is 3 degrees from freezing; a balance of -$3 is $3 from $0. The sign gives the side; the magnitude gives the distance. Distance cannot be negative.",
  selfExplanation: {
    prompt: "Why is the magnitude of -3 equal to 3, and not -3?",
    choices: [
      "Magnitude measures the distance from 0 to -3, and a distance - like the length of a walk - is never negative",
      "Because -3 is secretly positive",
      "Because magnitude is only defined for the number 3",
    ],
    answer: "Magnitude measures the distance from 0 to -3, and a distance - like the length of a walk - is never negative",
  },
  paired: "Plot -6 and state its magnitude: -6 sits 6 units left of zero; |-6| = 6",
  faded: "\"-8 is ___ units from zero, on the ___ side, so |-8| = ___.\" -> 8; left (negative); 8",
  visuals: {
    workedExample: {
      kind: "numberLine", min: -6, max: 6,
      points: [{ value: -3, label: "−3" }, { value: 5, label: "5" }],
      jumps: [{ from: 0, to: -3, label: "3 units" }, { from: 0, to: 5, label: "5 units" }],
      caption: "Magnitude is distance from zero: |−3| = 3 and |5| = 5. Distance is never negative.",
    },
    paired: {
      kind: "numberLine", min: -7, max: 1,
      points: [{ value: -6, label: "−6" }],
      jumps: [{ from: 0, to: -6, label: "6 units" }],
      caption: "−6 sits 6 units left of zero, so |−6| = 6.",
    },
  },
};

export const U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A point sits 5 units to the left of 0 on a number line. What number is it?",
    answer: "-5",
    hints: [
      "Left of zero - positive or negative side?",
      "Count 5 equal spaces left from 0 on the line.",
      "Five units left of zero is -5.",
    ],
    wrongFeedback:
      "Counting 5 spaces but landing on 5 puts the point on the right, positive side of 0. The left side of 0 is the negative side, so 5 units left of 0 is -5.",
  },
  {
    n: 2, type: "short",
    question: "What is the magnitude of -9?",
    answer: "9", accept: ["|-9| = 9"],
    hints: [
      "Magnitude asks for distance - can a distance be negative?",
      "Count the units from 0 to -9 on the line.",
      "-9 is 9 units from zero, so its magnitude is 9.",
    ],
    wrongFeedback:
      "Keeping the - sign on a magnitude keeps a direction on a distance. -9 is 9 units from zero, and distance is never negative, so the magnitude of -9 is 9.",
  },
  {
    n: 3, type: "mc",
    question: "Which number has magnitude 6?",
    choices: ["6 only", "-6 only", "Both 6 and -6", "0"], answer: "Both 6 and -6",
    hints: [
      "How far is 6 from zero? How far is -6 from zero?",
      "Draw both arcs on the line - they are the same length.",
      "Both are 6 units from zero, so both have magnitude 6.",
    ],
    wrongFeedback:
      "Giving the magnitude only to 6 misses that distance does not depend on side: -6 is also 6 units from zero, on the left. Both 6 and -6 have magnitude 6.",
  },
  {
    n: 4, type: "short",
    question: "How far is -2 from zero?",
    answer: "2 units", accept: ["2"],
    hints: [
      "Is \"how far\" asking for a direction or a distance?",
      "Count spaces from 0 to -2.",
      "Two spaces: -2 is 2 units from zero.",
    ],
    wrongFeedback:
      "Answering -2 units attaches a direction to a distance. From 0 to -2 is 2 spaces on the line, so -2 is 2 units from zero.",
  },
  {
    n: 5, type: "short",
    question: "On a building's number line, ground level is 0 and the parking level is -3. How many floors is the parking level from ground level?",
    answer: "3 floors", accept: ["3"],
    hints: [
      "The question asks \"how many floors from\" - distance or direction?",
      "Count from 0 down to -3 on a vertical line.",
      "The distance is 3 floors (the magnitude of -3).",
    ],
    wrongFeedback:
      "Answering -3 floors keeps the sign on a count of floors. The question asks how far, not which direction: from 0 down to -3 is 3 floors, so the parking level is 3 floors from ground level.",
    visual: {
      kind: "numberLine", orientation: "vertical", min: -4, max: 1,
      points: [{ value: -3, label: "parking: −3" }],
      jumps: [{ from: 0, to: -3, label: "3 floors" }],
      caption: "Ground level is 0 and the parking level is −3. The jump between them is a distance: 3 floors.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Which point is furthest from zero?",
    choices: ["-4", "3", "-7", "6"], answer: "-7",
    hints: [
      "Find each number's magnitude first.",
      "On the line: distances are 4, 3, 7, and 6 units.",
      "The biggest distance is 7, which belongs to -7.",
    ],
    wrongFeedback:
      "Choosing 6 goes by the largest positive number instead of distance from zero. The magnitudes are 4, 3, 7, and 6, and the largest distance is 7, so -7 is furthest from zero.",
  },
  {
    n: 7, type: "short",
    question: "Write the opposite of 8.",
    answer: "-8",
    hints: [
      "An opposite is the same distance from zero, on the other side.",
      "8 is 8 units right of zero; mirror it to the left.",
      "The mirror point is -8.",
    ],
    wrongFeedback:
      "Leaving 8 unchanged keeps the point on the same side of zero, so it cannot be the opposite. An opposite mirrors across zero at the same distance, 8 units to the left, so the opposite of 8 is -8.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"The magnitude of -12 is -12, because the number itself is negative.\" Find Sam's mistake and write the correct magnitude.",
    answer: "12", accept: ["The magnitude of -12 is 12", "|-12| = 12"],
    hints: [
      "Can you walk -12 steps of distance? What does distance measure?",
      "Count the units between 0 and -12 on the line.",
      "There are 12 units, so |-12| = 12 - the sign tells the side, not the distance.",
    ],
    wrongFeedback:
      "Magnitude is distance from zero. You counted the units correctly - now drop the direction: the magnitude of -12 is 12, because distance is never negative.",
  },
  {
    n: 9, type: "short",
    question: "Town A recorded -6°C and Town B recorded -1°C. Which town's temperature is closer to 0°C?",
    answer: "Town B (-1°C)", accept: ["Town B", "-1°C"],
    hints: [
      "Closer to 0 means smaller distance from 0 - compare magnitudes.",
      "On the thermometer line: -6 is 6 from zero; -1 is 1 from zero.",
      "Distance 1 is smaller, so Town B at -1°C is closer to 0°C.",
    ],
    wrongFeedback:
      "Choosing Town A treats the larger magnitude, 6, as closer. On the line -6 is 6 units from zero and -1 is only 1 unit from zero, so Town B at -1°C is closer to 0°C.",
    visual: {
      kind: "numberLine", min: -7, max: 1,
      points: [{ value: -6, label: "Town A: −6°C" }, { value: -1, label: "Town B: −1°C", tone: "b" }],
      caption: "Closer to 0°C means a smaller distance from zero: Town A sits 6 units away, Town B sits 1 unit away.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - magnitude with sign",
    question: "A number sits 11 units from zero, on the left side. Write the number, and write its magnitude.",
    answer: "The number is -11; its magnitude is 11.", accept: ["-11; 11", "-11 and 11", "-11, magnitude 11"],
    hints: [
      "Left side means which sign?",
      "Start at 0 and count 11 units left - where do you land?",
      "You land on -11; its distance back to zero is 11.",
    ],
    wrongFeedback:
      "Writing the number as 11 puts it on the right side, and writing its magnitude as -11 keeps a sign on a distance. Eleven units left of zero is -11, and its magnitude is 11.",
    visual: {
      kind: "numberLine", min: -12, max: 2,
      points: [{ value: -11, label: "−11" }],
      jumps: [{ from: 0, to: -11, label: "11 units" }],
      caption: "11 units from zero, on the left side: the number is −11 and its magnitude is 11.",
    },
  },
];

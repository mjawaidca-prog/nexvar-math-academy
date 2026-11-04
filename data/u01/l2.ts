// Lesson U01 L2 — transcribed from curriculum/content/U01-L2-the-number-line-magnitude-and-direction.md
import type { PracticeItem } from "../u04";

export const U01L2_GOAL =
  "I can place positive and negative numbers on a number line, and I can find a number's magnitude - its distance from zero - which is never negative.";

export const U01L2_VOCAB = [
  { term: "Number line", def: "a line where every number has a position: negatives to the left of 0, positives to the right, equally spaced." },
  { term: "Magnitude", def: "a number's distance from zero. The magnitude of -4 is 4, written |-4| = 4. Magnitude is never negative." },
  { term: "Opposite", def: "two numbers the same distance from zero, on opposite sides: 6 and -6 are opposites. (We use opposites fully in L4.)" },
];

export const U01L2_TEACHING = {
  workedExample:
    "Plot -3 and 5, then find each magnitude. Step 1: On the number line, -3 sits 3 units to the LEFT of zero; 5 sits 5 units to the RIGHT. Step 2: Magnitude means distance from zero, and distance is measured without a direction: |-3| = 3 and |5| = 5. Step 3: Point back at L1: -3°C is 3 degrees from freezing; a balance of -$3 is $3 from $0. Model both ways, side by side: the horizontal number line with jump-arcs from 0 to -3 and 0 to 5, AND zero-pair counters: 3 negative counters lined up under the point -3, showing \"3 units of distance, negative side.\" The sign gives the side; the magnitude gives the distance. Distance cannot be negative.",
  selfExplanation: {
    prompt: "Why is the magnitude of -3 equal to 3, and not -3?",
    choices: [
      "Magnitude measures distance from zero, and distance is never negative",
      "We always delete the minus sign from every number",
    ],
    answer: "Magnitude measures distance from zero, and distance is never negative",
  },
  paired: "Plot -6 and state its magnitude: -6 sits 6 units left of zero; |-6| = 6",
  faded: "\"-8 is ___ units from zero, on the ___ side, so |-8| = ___.\" -> 8; left (negative); 8",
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
  },
];

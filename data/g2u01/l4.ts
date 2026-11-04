// Lesson G2U01 L4 - transcribed from curriculum/content/G2U01-place-value-1000.md
import type { PracticeItem } from "../u04";

export const G2U01L4_GOAL =
  "I can find and name numbers on a number line to 1000.";

export const G2U01L4_VOCAB = [
  { term: "Number line", def: "a line with numbers placed in counting order, each at its own point." },
  { term: "Point", def: "the exact spot on the number line where a number lives." },
  { term: "Mark", def: "a tick on the number line. Each mark stands for a number." },
  { term: "Halfway", def: "exactly in the middle between two numbers." },
];

export const G2U01L4_TEACHING = {
  workedExample:
    "Find 600 on the number line. Step 1 (read the marks): the line runs 0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000 - one mark for each hundred. Step 2 (count the marks): counting marks from 0 - 100 is the 1st mark, 200 the 2nd, and 600 is the 6th mark. Step 3 (one point per number): 600 lives at exactly that mark, nowhere else. Say it plainly: on a hundred-mark line, count marks like counting by hundreds.",
  selfExplanation: {
    prompt: "Each number has exactly one point on the number line because...",
    choices: [
      "The marks are in counting order, and each number lands on its own mark",
      "Numbers can share a mark if they are close",
      "The line moves the numbers around",
    ],
    answer: "The marks are in counting order, and each number lands on its own mark",
  },
  paired: "Which hundred mark is just before 900? -> 800 (one hundred mark back: 900 - 100)",
  faded:
    "\"The marks go 0, 100, 200, ___, 400. The missing mark is ___\" -> 300",
};

export const G2U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line shows marks at 0, 100, 200, up to 1000. What number is at the 7th mark?",
    answer: "700",
    hints: [
      "What is each mark worth on this line?",
      "Count the marks aloud by hundreds: the 1st mark is 100, the 2nd is 200. Keep counting in the same way.",
      "The 6th mark is 600, so the 7th mark is one more hundred - say it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A line from 300 to 400 has marks every 10. What number is on the 6th mark after 300?",
    answer: "360",
    hints: [
      "What does each mark add on this zoomed line?",
      "Count the marks: 310, 320, 330 - each mark adds 10. Keep counting to the 6th mark.",
      "The 5th mark is 350, so the 6th mark is 10 more - say it.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A line is marked every 10: 0, 10, 20, ..., 70, ___, 90, 100. Which number belongs at the empty mark?",
    choices: ["75", "80", "85", "800"], answer: "80",
    hints: [
      "The marks grow by the same amount each time. How much?",
      "Each step adds 10. The empty mark comes right after 70.",
      "Add 10 to 70 and choose that number.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A line from 500 to 600 has marks every 10. What number is halfway along this line?",
    answer: "550",
    hints: [
      "Halfway means the same distance from both ends. The ends are 500 and 600.",
      "Count by 10s from 500: 510, 520, 530, 540 - the middle mark is the 5th of the 10 steps.",
      "The 5th mark after 500 is 500 + 50 - say the number.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A point sits exactly between 600 and 700 on a number line. What number is at the point?",
    answer: "650",
    hints: [
      "\"Between 600 and 700, exactly\" - the point is halfway. What is half of the gap?",
      "The gap from 600 to 700 is 100, and half of 100 is 50. Start at 600 and move half the gap.",
      "600 + 50 - say the number at the point.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Which number sits closer to 1000 on a number line: 890 or 910?",
    answer: "910",
    hints: [
      "Closer to 1000 means fewer steps left to reach 1000. Count the gap for each number.",
      "From 890 the gap is 110; from 910 the gap is 90. The smaller gap wins.",
      "Compare 110 and 90, then name the number with the smaller gap.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "A line to 1000 is marked every 100. Which mark comes just before 800?",
    choices: ["700", "750", "900", "80"], answer: "700",
    hints: [
      "Each mark is worth how much on this line?",
      "The marks are 600, 700, 800, 900 in order. \"Just before 800\" is the mark one step back.",
      "Step back one hundred from 800 and choose that mark.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"475 is closer to 400 than to 500, because 475 starts with 4.\" Is Sam right?",
    answer: "475 is closer to 500", accept: ["Sam is wrong. 475 is 75 away from 400 but only 25 away from 500, so 475 is closer to 500. Closeness is about distance on the line, not the first digit."],
    hints: [
      "How far is 475 from 400? How far is it from 500?",
      "Count the gaps: 475 - 400 = 75 steps; 500 - 475 = 25 steps. The smaller gap is the closer end.",
      "Compare 75 and 25, then judge Sam's claim.",
    ],
    wrongFeedback:
      "Closeness is distance, not digits. Count the steps from 475 to each end - 75 steps one way, 25 the other. The short trip wins.",
  },
  {
    n: 9, type: "short",
    question: "On a line marked every 100, a point sits 2 marks after 600. What number is the point?",
    answer: "800",
    hints: [
      "Each mark adds how much on this line?",
      "Count the marks from 600: the 1st mark after is 700. Keep counting one more mark.",
      "The 2nd mark after 600 is 600 + 200 - say the number.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "What number is halfway between 200 and 300 on a number line?",
    answer: "250",
    hints: [
      "Halfway is half the gap added to the start. How big is the gap from 200 to 300?",
      "The gap is 100; half of 100 is 50. Move 50 along from 200.",
      "200 + 50 - say the halfway number.",
    ],
  },
];

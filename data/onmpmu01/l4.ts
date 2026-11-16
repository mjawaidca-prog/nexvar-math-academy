// Lesson ONMPMU01 L4 - ON MPM2D A2.1: the effect on the graph of y = x^2
// of translations, reflections in the x-axis, and vertical stretches or
// compressions, considering a, h, and k one at a time.
import type { PracticeItem } from "../u04";
import type { ONMPMU01LessonData } from "./index";

export const ONMPMU01L4_GOAL =
  "I can describe how changing one parameter at a time - k in y = x^2 + k, h in y = (x - h)^2, and a in y = ax^2 - translates, reflects, stretches, or compresses the graph of y = x^2.";

export const ONMPMU01L4_VOCAB = [
  { term: "Translation", def: "a shift of the whole graph without changing its shape: up or down by k, left or right by h." },
  { term: "Vertical stretch / compression", def: "in y = ax^2, if |a| > 1 every y-value is multiplied, pulling the graph narrower (stretch); if 0 < |a| < 1 the graph becomes wider (compression)." },
  { term: "Reflection in the x-axis", def: "when a is negative in y = ax^2, the graph of y = x^2 is flipped over the x-axis and opens downward." },
  { term: "Vertex (of y = x^2)", def: "the graph of y = x^2 has vertex (0, 0). Translations move the vertex to (0, k) for y = x^2 + k and to (h, 0) for y = (x - h)^2." },
];

export const ONMPMU01L4_TEACHING: ONMPMU01LessonData["teaching"] = {
  workedExample:
    "Start from y = x^2, whose vertex is (0, 0) and which passes through (1, 1) and (2, 4). Change ONLY a: y = 3x^2. Every y-value is tripled: (1, 1) goes to (1, 3) and (2, 4) goes to (2, 12). The vertex stays at (0, 0), the graph still opens upward, but it is NARROWER - a vertical stretch by a factor of 3. Compare the other single changes: y = x^2 + 3 slides every point UP 3 (vertex (0, 3), same width); y = (x - 2)^2 slides every point RIGHT 2 (vertex (2, 0), same width); y = -x^2 flips the graph over the x-axis (opens downward, same width). The method works because each parameter does exactly one job: a scales and possibly flips, k shifts vertically, h shifts horizontally.",
  selfExplanation: {
    prompt: "In y = 3x^2, why does the vertex stay at (0, 0) while the rest of the graph gets narrower?",
    choices: [
      "Because 3 is an odd number",
      "Multiplying y-values by 3 leaves 0 unchanged (3 x 0 = 0) but pulls every other point farther from the x-axis",
      "Because the vertex is not part of the graph, so stretching cannot move it or change its position",
    ],
    answer: "Multiplying y-values by 3 leaves 0 unchanged (3 x 0 = 0) but pulls every other point farther from the x-axis",
  },
  paired:
    "Describe y = x^2 - 4 compared with y = x^2 -> Only k changed (k = -4): the whole graph shifts DOWN 4, the vertex moves to (0, -4), and the width and opening direction are unchanged",
  faded:
    "Describe y = (x + 5)^2 compared with y = x^2: only h changed, so the graph shifts ___ by 5 and the vertex moves to ___ -> left; (-5, 0)",
};

export const ONMPMU01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Compared with y = x^2, the graph of y = x^2 + 6 is...",
    choices: ["Shifted up 6", "Shifted right 6", "Stretched to be 6 times wider"],
    answer: "Shifted up 6",
    hints: [
      "Only k changed, and k acts vertically.",
      "Adding 6 raises every y-value by 6.",
      "The whole graph slides up 6 units.",
    ],
    wrongFeedback:
      "In y = x^2 + k, k shifts the graph vertically. k = 6 moves every point up 6; the shape does not change.",
  },
  {
    n: 2, type: "short",
    question: "What is the vertex of y = (x - 7)^2? Give the coordinates.",
    answer: "(7, 0)", accept: ["(7,0)", "7, 0"],
    hints: [
      "In y = (x - h)^2, the vertex is (h, 0).",
      "Here h = 7.",
      "The vertex is (7, 0).",
    ],
    wrongFeedback:
      "y = (x - h)^2 shifts y = x^2 right by h. With h = 7 the vertex moves from (0, 0) to (7, 0).",
  },
  {
    n: 3, type: "short",
    question: "Compared with y = x^2, is the graph of y = (1/2)x^2 wider or narrower? Answer with one word.",
    answer: "Wider", accept: ["wider", "Wide"],
    hints: [
      "a = 1/2 multiplies every y-value by one half.",
      "Points end up closer to the x-axis, so the U spreads out.",
      "A vertical compression makes the graph wider.",
    ],
    wrongFeedback:
      "With 0 < a < 1, each y-value shrinks toward the x-axis, so the parabola looks wider. This is a vertical compression.",
  },
  {
    n: 4, type: "mc",
    question: "The graph of y = -x^2, compared with y = x^2, is...",
    choices: [
      "Reflected in the x-axis and opens downward",
      "Shifted down 1 unit",
      "Compressed to half its width",
    ],
    answer: "Reflected in the x-axis and opens downward",
    hints: [
      "The negative sign flips the sign of every y-value.",
      "Points above the x-axis move below it, and vice versa.",
      "That is a reflection in the x-axis, so the parabola opens downward.",
    ],
    wrongFeedback:
      "A negative a reflects the graph in the x-axis: y = -x^2 opens downward with the same width as y = x^2. Nothing is shifted or compressed.",
  },
  {
    n: 5, type: "short",
    question: "What is the vertex of y = x^2 - 9? Give the coordinates.",
    answer: "(0, -9)", accept: ["(0,-9)", "0, -9"],
    hints: [
      "Only k changed: k = -9.",
      "The vertex of y = x^2 starts at (0, 0) and slides vertically by k.",
      "The vertex is (0, -9).",
    ],
    wrongFeedback:
      "y = x^2 + k has vertex (0, k). With k = -9 the graph shifts down 9 and the vertex is (0, -9).",
  },
  {
    n: 6, type: "short",
    question: "The point (2, 4) lies on y = x^2. The point directly above or below it on y = x^2 + 5, with the same x-value, has what y-value?",
    answer: "9", accept: ["9", "y = 9"],
    hints: [
      "Adding k = 5 raises every point's y-value by 5.",
      "Keep x = 2 and add 5 to the y-value 4.",
      "4 + 5 = 9.",
    ],
    wrongFeedback:
      "A vertical shift adds k to every y-value: 4 + 5 = 9. The corresponding point is (2, 9).",
  },
  {
    n: 7, type: "mc",
    question: "Compared with y = x^2, the graph of y = (x + 3)^2 is shifted...",
    choices: ["Left 3", "Right 3", "Up 3"],
    answer: "Left 3",
    hints: [
      "In y = (x - h)^2, the shift is by h - and here (x + 3) means h = -3.",
      "The vertex moves from (0, 0) to (-3, 0).",
      "A vertex at x = -3 means the graph moved left 3.",
    ],
    wrongFeedback:
      "y = (x + 3)^2 is y = (x - (-3))^2, so h = -3 and the vertex is (-3, 0): the graph shifts LEFT 3. The plus sign is the classic trap - check the vertex.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Jae says: 'y = (x - 4)^2 is y = x^2 shifted left 4, because of the minus sign.' Is Jae right?",
    choices: [
      "No - y = (x - 4)^2 shifts right 4, since the vertex moves to (4, 0)",
      "Yes - the minus sign always means a left shift",
      "No - y = (x - 4)^2 shifts up 4",
    ],
    answer: "No - y = (x - 4)^2 shifts right 4, since the vertex moves to (4, 0)",
    hints: [
      "Find the vertex of y = (x - 4)^2 first.",
      "The squared part is zero when x = 4, so the vertex is (4, 0).",
      "A vertex at positive x = 4 means the graph moved right, not left.",
    ],
    wrongFeedback:
      "Jae fell for the sign trap. In y = (x - h)^2 the vertex is (h, 0) = (4, 0), so the graph shifts RIGHT 4. Always locate the vertex instead of guessing from the sign.",
  },
  {
    n: 9, type: "short",
    question: "In y = 4x^2, by what factor is each y-value of y = x^2 multiplied?",
    answer: "4", accept: ["4", "x4", "four"],
    hints: [
      "a is the multiplier on every y-value.",
      "Here a = 4.",
      "Each y-value is multiplied by 4 (a vertical stretch).",
    ],
    wrongFeedback:
      "In y = ax^2, a multiplies every y-value. With a = 4, each y-value becomes 4 times as large - a vertical stretch by a factor of 4.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) What is the vertex of y = x^2 - 3? (b) What is the vertex of y = (x + 2)^2?",
    answer: "(a) (0, -3) (b) (-2, 0)",
    accept: ["(0, -3); (-2, 0)", "(a) (0,-3) (b) (-2,0)", "0, -3 and -2, 0"],
    hints: [
      "(a) Only k changed: the vertex is (0, k). (b) Only h changed: the vertex is (h, 0), and (x + 2) means h = -2.",
      "(a) k = -3. (b) h = -2.",
      "(a) (0, -3). (b) (-2, 0).",
    ],
    wrongFeedback:
      "(a) y = x^2 + k has vertex (0, k) = (0, -3). (b) y = (x - h)^2 has vertex (h, 0); (x + 2) = (x - (-2)), so the vertex is (-2, 0).",
  },
];

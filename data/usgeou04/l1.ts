// Lesson USGEOU04 L1 - CCSS HSG-SRT.A.1 (dilations: definition and properties)
import type { PracticeItem } from "../u04";
import type { USGEOU04LessonData } from "./index";

export const USGEOU04L1_GOAL =
  "I can define a dilation by its center and scale factor, verify and use its properties - a dilation takes a line not passing through the center to a parallel line, leaves a line through the center unchanged, and multiplies every segment length by the scale factor - and I can dilate points using the coordinate rule (x, y) -> (kx, ky) for a dilation centered at the origin.";

export const USGEOU04L1_VOCAB = [
  { term: "Dilation", def: "a transformation defined by a center point and a scale factor: every point P moves along the ray from the center through P so that its distance from the center is multiplied by the scale factor." },
  { term: "Center of dilation", def: "the fixed point from which all distances are scaled in a dilation; it is the one point that does not move." },
  { term: "Scale factor", def: "the number k by which every distance from the center of dilation is multiplied; k > 1 enlarges, 0 < k < 1 shrinks, and k = 1 leaves the figure unchanged." },
  { term: "Image", def: "the figure produced by a transformation; under a dilation with scale factor k, every segment of the image is k times as long as the matching segment of the original figure." },
];

export const USGEOU04L1_TEACHING: USGEOU04LessonData["teaching"] = {
  workedExample:
    "A dilation is fixed by two choices: its CENTER and its SCALE FACTOR k. Every point moves along the ray from the center so its distance from the center is multiplied by k. For a dilation centered at the origin, the coordinate rule is (x, y) -> (kx, ky). Worked example: triangle ABC has vertices A(1, 1), B(3, 1) and C(1, 2), so side AB has length 2 (from (1, 1) to (3, 1)) and side AC has length 1 (from (1, 1) to (1, 2)). DILATE WITH k = 2: A(1, 1) -> (2, 2), B(3, 1) -> (6, 2), C(1, 2) -> (2, 4). Check the side lengths: the image side from (2, 2) to (6, 2) has length 4 = 2 x 2, and the image side from (2, 2) to (2, 4) has length 2 = 2 x 1 - every length is multiplied by the scale factor 2. DILATE THE ORIGINAL WITH k = 1/2: A(1, 1) -> (0.5, 0.5), B(3, 1) -> (1.5, 0.5), C(1, 2) -> (0.5, 1). The image sides have lengths 1 and 0.5 - the original lengths 2 and 1, each multiplied by 1/2. Two line properties hold for EVERY dilation: a line that does NOT pass through the center is carried to a PARALLEL line, and a line that DOES pass through the center is carried to ITSELF (left unchanged).",
  selfExplanation: {
    prompt: "Under a dilation with scale factor 2, every segment length doubles because...",
    choices: [
      "Each length is multiplied by the scale factor",
      "Every segment gains exactly 2 units",
      "The center of dilation moves each endpoint of the segment outward along its ray by an amount that depends on the full distance from the center to that endpoint",
    ],
    answer: "Each length is multiplied by the scale factor",
  },
  paired:
    "A dilation centered at the origin with scale factor 3 sends point (3, 4) where? -> Multiply both coordinates by 3: (3 x 3, 4 x 3) = (9, 12).",
  faded:
    "\"Point (2, 5) under a dilation centered at the origin with scale factor 4: (2 x 4, 5 x 4) = (8, ___)\" -> 20",
};

export const USGEOU04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dilation centered at the origin with scale factor 2 sends point (4, 1) to what point?",
    answer: "(8, 2)", accept: ["8, 2", "(8,2)"],
    hints: [
      "Use the coordinate rule for a dilation centered at the origin: (x, y) -> (kx, ky).",
      "Multiply BOTH coordinates of (4, 1) by k = 2.",
      "Compute: (4 x 2, 1 x 2).",
    ],
    wrongFeedback:
      "Multiply both coordinates by the scale factor: (4 x 2, 1 x 2) = (8, 2). Multiplying only one coordinate is the classic slip - the rule (x, y) -> (kx, ky) scales x and y alike.",
  },
  {
    n: 2, type: "short",
    question: "A dilation centered at the origin with scale factor 1/2 sends point (6, 8) to what point?",
    answer: "(3, 4)", accept: ["3, 4", "(3,4)"],
    hints: [
      "Use (x, y) -> (kx, ky) with k = 1/2.",
      "Take half of each coordinate of (6, 8).",
      "Compute: (6 x 1/2, 8 x 1/2).",
    ],
    wrongFeedback:
      "Half of each coordinate: (6 x 1/2, 8 x 1/2) = (3, 4). A scale factor below 1 shrinks the figure toward the center - the image point must be CLOSER to the origin, not farther.",
  },
  {
    n: 3, type: "mc",
    question: "A segment has length 5. It is dilated with scale factor 3. What is the length of its image?",
    choices: ["8", "15", "5/3", "2"], answer: "15",
    hints: [
      "A dilation multiplies every segment length by the scale factor.",
      "Multiply the length 5 by k = 3 - do not add.",
      "Compute: 5 x 3.",
    ],
    wrongFeedback:
      "Image length = original length x scale factor = 5 x 3 = 15. The choice 8 adds the scale factor (5 + 3) instead of multiplying by it.",
  },
  {
    n: 4, type: "mc",
    question: "A line does NOT pass through the center of a dilation. What does the dilation carry that line to?",
    choices: ["A parallel line", "The same line", "A perpendicular line", "A circle"], answer: "A parallel line",
    hints: [
      "This is one of the two line properties of a dilation from the lesson.",
      "The line moves, but its direction does not change.",
      "Pick the choice where the image line has the same direction as the original.",
    ],
    wrongFeedback:
      "A dilation takes a line not passing through the center to a parallel line. It is the line THROUGH the center that is carried to itself - keep the two cases separate.",
  },
  {
    n: 5, type: "short",
    question: "A segment has length 12. It is dilated with scale factor 1/4. What is the length of its image?",
    answer: "3", accept: ["3 units"],
    hints: [
      "Multiply the segment length by the scale factor.",
      "Use 12 x 1/4.",
      "Compute: 12 / 4.",
    ],
    wrongFeedback:
      "Image length = 12 x 1/4 = 3. Dividing by the scale factor instead (12 / (1/4) = 48) reverses the shrink into an enlargement.",
  },
  {
    n: 6, type: "mc",
    question: "A line passes through the center of a dilation. What does the dilation carry that line to?",
    choices: ["A parallel line that is different from it", "A perpendicular line", "Itself - the same line", "A single point"], answer: "Itself - the same line",
    hints: [
      "Every point on this line lies on a ray from the center that stays on the same line.",
      "Points on the line slide along it, but the line as a whole does not move.",
      "Pick the choice where the line is unchanged.",
    ],
    wrongFeedback:
      "A line through the center of dilation is left unchanged - carried to itself - because every point on it moves along the line itself. Lines NOT through the center are the ones carried to parallel lines.",
  },
  {
    n: 7, type: "short",
    question: "A dilation centered at the origin with scale factor 3 sends point (-2, 3) to what point?",
    answer: "(-6, 9)", accept: ["-6, 9", "(-6,9)"],
    hints: [
      "Apply (x, y) -> (kx, ky) with k = 3, keeping the signs.",
      "Multiply each coordinate of (-2, 3) by 3.",
      "Compute: (-2 x 3, 3 x 3).",
    ],
    wrongFeedback:
      "Both coordinates scale, signs included: (-2 x 3, 3 x 3) = (-6, 9). Dropping the negative sign moves the image into the wrong quadrant.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya dilates point (2, 4) with center the origin and scale factor 2, and gets (2, 8). Find Priya's mistake: what is the correct image point?",
    answer: "(4, 8)", accept: ["4, 8", "(4,8)", "Priya multiplied only the y-coordinate by 2. Both coordinates are multiplied: (2 x 2, 4 x 2) = (4, 8)."],
    hints: [
      "Check Priya's point coordinate by coordinate against the rule (x, y) -> (kx, ky).",
      "Her y-coordinate doubled correctly. What happened to her x-coordinate?",
      "Compute both: (2 x 2, 4 x 2).",
    ],
    wrongFeedback:
      "Priya multiplied only the y-coordinate by the scale factor and left x alone. The coordinate rule multiplies BOTH coordinates: (2 x 2, 4 x 2) = (4, 8).",
  },
  {
    n: 9, type: "short",
    question: "A segment has length 6. After a dilation, its image has length 18. What was the scale factor?",
    answer: "3", accept: ["k = 3", "3x"],
    hints: [
      "Scale factor = image length divided by original length.",
      "Divide 18 by 6.",
      "Check: 6 x 3 = 18.",
    ],
    wrongFeedback:
      "The scale factor is image / original = 18 / 6 = 3. Subtracting (18 - 6 = 12) treats the dilation as adding length, but dilations multiply lengths.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A dilation centered at the origin with scale factor 2 sends point (3, -2) to what point? (b) A segment has length 9. It is dilated with scale factor 1/3. What is the length of its image?",
    answer: "(a) (6, -4) (b) 3", accept: ["(6, -4); 3", "6, -4 and 3", "(a) (6, -4). (b) 3 - both coordinates double, and 9 x 1/3 = 3."],
    hints: [
      "For (a): multiply both coordinates by 2. For (b): multiply the length by 1/3.",
      "(a) (3 x 2, -2 x 2). (b) 9 x 1/3.",
      "Write both answers: (a) the image point; (b) the image length.",
    ],
    wrongFeedback:
      "Part (a): (3 x 2, -2 x 2) = (6, -4). Part (b): 9 x 1/3 = 3. A dilation multiplies coordinates and lengths alike by its scale factor.",
  },
];

// Lesson ONMPMU01 L1 - ON MPM2D A1.1: collect data that can be represented
// as a quadratic relation, graph the data, and draw a curve of best fit.
import type { PracticeItem } from "../u04";
import type { ONMPMU01LessonData } from "./index";

export const ONMPMU01L1_GOAL =
  "I can recognize data that can be modelled by a quadratic relation, graph the data, and describe the smooth curve of best fit through it.";

export const ONMPMU01L1_VOCAB = [
  { term: "Quadratic relation", def: "a relation whose graph is a parabola and whose table of values has constant second differences." },
  { term: "Curve of best fit", def: "a smooth curve drawn through or near scattered data points to show the overall pattern or trend." },
  { term: "Second difference", def: "the difference between consecutive first differences in a table of values. For a quadratic relation it stays constant." },
  { term: "Parabola", def: "the U-shaped (or upside-down U-shaped) graph of a quadratic relation." },
];

export const ONMPMU01L1_TEACHING: ONMPMU01LessonData["teaching"] = {
  workedExample:
    "A student in Toronto drops a ball and records its height. Time t (s): 0, 1, 2, 3, 4. Height h (m): 0, 15, 20, 15, 0. Step 1: First differences of h: 15 - 0 = 15, 20 - 15 = 5, 15 - 20 = -5, 0 - 15 = -15. They are NOT constant, so the relation is not linear. Step 2: Second differences: 5 - 15 = -10, -5 - 5 = -10, -15 - (-5) = -10. They ARE constant, so the data follows a quadratic relation (in fact h = -5t^2 + 20t). Step 3: Graph the points and draw a SMOOTH curve of best fit - a parabola peaking at (2, 20) - not straight segments joining dot to dot. The method works because a constant second difference is the fingerprint of a quadratic: the height first rises more and more slowly, stops, then falls faster and faster.",
  selfExplanation: {
    prompt: "Why is a smooth curve, rather than straight segments joining the plotted points, the right curve of best fit here?",
    choices: [
      "Straight line segments are only allowed for data collected outdoors during an experiment",
      "The ball moves continuously, so its height follows a smooth curved path and the curve shows that trend",
      "A smooth curve is faster to draw than straight segments, so it is always preferred",
    ],
    answer: "The ball moves continuously, so its height follows a smooth curved path and the curve shows that trend",
  },
  paired:
    "A table shows x: 0, 1, 2, 3, 4 and y: 2, 3, 6, 11, 18. First differences: 1, 3, 5, 7. Second differences: 2, 2, 2 - constant, so the data is quadratic (y = x^2 + 2) and its curve of best fit is a parabola -> quadratic, second difference 2",
  faded:
    "A table shows t: 0, 1, 2, 3 and h: 5, 12, 15, 14. First differences: 7, 3, -1. The second differences are ___ and ___, so the relation is ___ -> -4; -4; quadratic",
};

export const ONMPMU01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which experiment is most likely to produce data that follows a quadratic relation?",
    choices: [
      "The height of a thrown ball, measured every second until it lands",
      "The distance a car travels at a steady 60 km/h, measured every hour",
      "The cost of apples at $2 each, for 1 to 10 apples",
    ],
    answer: "The height of a thrown ball, measured every second until it lands",
    hints: [
      "A quadratic graph curves - it rises, levels off, and falls (or the reverse).",
      "Steady speed and a fixed price per apple both give straight-line graphs.",
      "Only the ball's height curves up and then back down.",
    ],
    wrongFeedback:
      "Steady speed and a unit price both produce constant first differences - linear relations. A thrown ball speeds up as it falls and slows as it rises, so its height follows a curved, quadratic path.",
  },
  {
    n: 2, type: "short",
    question: "A table shows x: 0, 1, 2, 3 and y: 1, 4, 9, 16. What is the constant second difference?",
    answer: "2", accept: ["2"],
    hints: [
      "First find the first differences: 4 - 1, 9 - 4, 16 - 9.",
      "First differences are 3, 5, 7. Now difference those.",
      "5 - 3 = 2 and 7 - 5 = 2.",
    ],
    wrongFeedback:
      "First differences are 3, 5, 7. Differencing again gives 2 and 2, so the constant second difference is 2.",
  },
  {
    n: 3, type: "mc",
    question: "Data points from an experiment follow a quadratic pattern but are slightly scattered. The curve of best fit should be...",
    choices: [
      "A smooth parabola passing through or near the points, showing the trend",
      "Straight segments joining every pair of neighbouring points",
      "A straight line through the first and last points",
    ],
    answer: "A smooth parabola passing through or near the points, showing the trend",
    hints: [
      "Best fit shows the overall pattern, not every measurement wobble.",
      "Quadratic data curves, so the fit must curve too.",
      "Draw one smooth parabola that follows the trend of the points.",
    ],
    wrongFeedback:
      "A curve of best fit shows the trend of the data. For quadratic data that trend is a smooth parabola; joining dot to dot copies the scatter, and a straight line cannot follow a curve.",
  },
  {
    n: 4, type: "mc",
    question: "A table shows x: 0, 1, 2, 3 and y: 3, 5, 7, 9. This relation is...",
    choices: ["Linear, because the first differences are constant", "Quadratic, because the second differences are constant", "Neither linear nor quadratic"],
    answer: "Linear, because the first differences are constant",
    hints: [
      "Compute the first differences of y first.",
      "y grows by 2, then 2, then 2 - nothing changes.",
      "Constant FIRST differences means linear.",
    ],
    wrongFeedback:
      "The first differences are all 2, which is the test for a linear relation. A quadratic needs constant second differences with non-constant first differences.",
  },
  {
    n: 5, type: "short",
    question: "A model rocket's height is recorded. Time t (s): 0, 1, 2, 3, 4. Height h (m): 0, 20, 30, 20, 0. What is the greatest height recorded?",
    answer: "30 m", accept: ["30", "30 metres"],
    hints: [
      "Scan the height row for its largest value.",
      "The heights rise, peak, then fall symmetrically.",
      "The peak value in the table is 30 m, at t = 2 s.",
    ],
    wrongFeedback:
      "The heights are 0, 20, 30, 20, 0. The largest is 30 m, reached at the top of the flight (t = 2 s).",
  },
  {
    n: 6, type: "mc",
    question: "Which table of values shows a quadratic relation?",
    choices: [
      "x: 0, 1, 2, 3 and y: 2, 5, 8, 11",
      "x: 0, 1, 2, 3 and y: 1, 2, 5, 10",
      "x: 0, 1, 2, 3 and y: 3, 6, 12, 24",
    ],
    answer: "x: 0, 1, 2, 3 and y: 1, 2, 5, 10",
    hints: [
      "Test each table with differences.",
      "The first table grows by 3 every time (linear). The third doubles every time.",
      "In the middle table the first differences are 1, 3, 5 and the second differences are 2, 2 - constant.",
    ],
    wrongFeedback:
      "Table 1 has constant first differences (linear) and table 3 doubles (exponential growth). Only the middle table has constant second differences (2, 2), the sign of a quadratic.",
  },
  {
    n: 7, type: "short",
    question: "In a braking experiment in Ottawa, a car's stopping distance d (m) at speed v (km/h) is: v: 0, 20, 40, 60 and d: 0, 4, 16, 36. The pattern is d = (v/10)^2. Predict the stopping distance at 80 km/h.",
    answer: "64 m", accept: ["64", "64 metres"],
    hints: [
      "Check the pattern: at v = 40, (40/10)^2 = 16, which matches the table.",
      "At v = 80, v/10 = 8.",
      "8^2 = 64 m.",
    ],
    wrongFeedback:
      "Following d = (v/10)^2: at 80 km/h, (80/10)^2 = 8^2 = 64 m. The distances grow quadratically, not by a steady amount.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A table shows x: 0, 1, 2, 3, 4 and y: 5, 8, 13, 20, 29. What is the constant second difference?",
    answer: "2", accept: ["2"],
    hints: [
      "First differences first: 8 - 5, 13 - 8, 20 - 13, 29 - 20.",
      "First differences are 3, 5, 7, 9.",
      "Difference the first differences: each step adds 2.",
    ],
    wrongFeedback:
      "First differences are 3, 5, 7, 9, and 5 - 3 = 7 - 5 = 9 - 7 = 2. The constant second difference is 2, confirming a quadratic relation.",
  },
  {
    n: 9, type: "mc",
    question: "Amara plots height-versus-time data for a bouncing ball and joins the points with straight line segments. What is wrong with her curve of best fit?",
    choices: [
      "Nothing - joining the points is always the best fit",
      "The ball's height changes smoothly and curves, so the best fit should be a smooth curve following the trend, not a zigzag",
      "She should have used a straight line because all best fits are straight",
    ],
    answer: "The ball's height changes smoothly and curves, so the best fit should be a smooth curve following the trend, not a zigzag",
    hints: [
      "Does a bouncing ball suddenly change direction at each measured instant?",
      "Best fit shows the trend of the motion, and this motion is curved.",
      "A smooth curve, not connected segments, matches the motion.",
    ],
    wrongFeedback:
      "Joining points dot to dot makes a zigzag that copies the scatter and suggests sudden direction changes. A ball's height varies smoothly, so the curve of best fit is a smooth curve through or near the points.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Data shows t: 0, 1, 2, 3 and h: 10, 18, 22, 22. Priya says: 'The relation must be linear because h stops increasing.' (a) Is she right? Answer yes or no. (b) Give the first differences, in order.",
    answer: "(a) No (b) 8, 4, 0",
    accept: ["No; 8, 4, 0", "(a) No (b) 8,4,0", "no - 8, 4, 0"],
    hints: [
      "Linear means the height grows by the SAME amount each second.",
      "Compute 18 - 10, 22 - 18, 22 - 22.",
      "The growth amounts are 8, 4, 0 - not constant, so not linear. In fact the second differences are constant (-4), so it is quadratic.",
    ],
    wrongFeedback:
      "(a) No. (b) The first differences are 8, 4, 0. Because they are not constant, the relation is not linear - levelling off is exactly what the top of a parabola does.",
  },
];

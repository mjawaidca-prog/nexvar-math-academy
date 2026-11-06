// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U07-trigonometry.md (outcome AB-MAT10-3-G4 + A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For angle A in a right triangle, the opposite side is 10 cm, the adjacent side is 24 cm and the hypotenuse is 26 cm. Write tan A as a decimal, to three decimal places.",
    answer: "0.417", accept: ["0.417 (10/24)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "For one fixed angle, sin = opposite/hypotenuse = 0.8 in a small triangle (opposite 8 cm, hypotenuse 10 cm). A larger triangle with the same angle has hypotenuse 25 cm. Find its opposite side.",
    answer: "20 cm", accept: ["20"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Two right triangles of very different sizes both contain a 40° angle. Their values of sin 40° are:",
    choices: ["Different - the bigger triangle has the bigger sine", "Equal - the ratio depends only on the angle", "Impossible to compare", "Both equal to 40"], answer: "Equal - the ratio depends only on the angle",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A ladder is 10 m long and leans at 55° to the ground. sin 55° ≈ 0.819. How high up the wall does the ladder reach?",
    answer: "About 8.2 m", accept: ["8.2 m", "8.19 m", "≈ 8.2 m"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "cos 38° ≈ 0.788. In a right triangle with a 38° angle, the adjacent side is 15 m. Find the hypotenuse. (A1)",
    answer: "About 19.0 m", accept: ["19.0 m", "19.04 m", "19 m", "≈ 19.0 m"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "You know the adjacent side and the hypotenuse of a right triangle and want the angle. Which ratio do you compute?",
    choices: ["Sine", "Cosine", "Tangent", "None - angles cannot be found from sides"], answer: "Cosine",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "From a point at eye level, the top of a structure is 15 m above eye level and 25 m away horizontally. Given tan 31° ≈ 0.601, find the angle of elevation.",
    answer: "About 31°", accept: ["31°", "31"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To find the side ADJACENT to a 50° angle with hypotenuse 10 m, a student writes: \"adj = hyp x sin 50° = 10 x 0.766 = 7.66 m.\" (cos 50° ≈ 0.643.) Find the error and the correct adjacent side.",
    answer: "6.43 m", accept: ["The student used SINE, which pairs the hypotenuse with the OPPOSITE side. The adjacent side pairs with the hypotenuse in COSINE: adj = 10 x cos 50° ≈ 10 x 0.643 = 6.43 m. (His 7.66 m is actually the length of the opposite side.)", "Wrong ratio - should be cosine: 6.43 m"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A family of triangles for one angle has opposite/adjacent pairs (2, 4), (3, 6) and (__, 18). Find the missing opposite side.",
    answer: "9", accept: ["9 cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A playground slide makes a 24° angle with the ground. tan 24° ≈ 0.445 and sin 24° ≈ 0.407. The slide's horizontal run is 5 m. (a) How high is the top of the slide above the ground? (b) How long is the sliding surface itself? (A1 in part (b): isolate the hypotenuse of the sine ratio.)",
    answer: "(a) About 2.2 m (b) About 5.5 m",
    accept: ["(a) height = 5 x 0.445 = 2.225, about 2.2 m. (b) surface = height / sin 24° = 2.225 / 0.407 ≈ 5.5 m (dividing is the A1 isolation, since the surface is the hypotenuse in the denominator of sine)", "(a) 2.225 m (b) 5.467 m"],
    hints: ["", "", ""],
  },
];

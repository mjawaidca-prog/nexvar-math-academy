// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/T3U07-trigonometry.md (outcome AB-MAT10-3-G4 + A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For angle A in a right triangle, the opposite side is 5 cm, the adjacent side is 12 cm and the hypotenuse is 13 cm. Write cos A as a fraction in lowest terms.",
    answer: "12/13", accept: ["12/13 (adjacent/hypotenuse)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "For one fixed angle, sin = opposite/hypotenuse = 0.6 in a small triangle (opposite 6 cm, hypotenuse 10 cm). A larger triangle with the same angle has hypotenuse 35 cm. Find its opposite side.",
    answer: "21 cm", accept: ["21"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Two right triangles of very different sizes both contain a 40° angle. Their values of tan 40° are:",
    choices: ["Different - the bigger triangle has the bigger tangent", "Both equal to 40", "Equal - the ratio depends only on the angle", "Impossible to compare"], answer: "Equal - the ratio depends only on the angle",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A cable 9 m long runs from the top of a pole to the ground at 55° to the ground. cos 55° ≈ 0.574. How far from the base of the pole is the cable anchored?",
    answer: "About 5.2 m", accept: ["5.2 m", "5.166 m", "≈ 5.2 m"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "tan 42° ≈ 0.900. In a right triangle with a 42° angle, the opposite side is 9.9 m. Find the adjacent side. (A1)",
    answer: "11 m", accept: ["11"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "You know the opposite and adjacent sides of a right triangle and want the hypotenuse. Which tool finds it?",
    choices: ["Sine", "Cosine", "Tangent", "The Pythagorean theorem"], answer: "The Pythagorean theorem",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "From the top of a 45 m cliff, a boat sits 60 m horizontally from the base. For the angle of depression θ from the cliff top, tan θ = 45/60. Given tan 37° ≈ 0.754, find θ.",
    answer: "About 37°", accept: ["37°", "37"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "To find the side OPPOSITE a 35° angle with hypotenuse 14 m, a student writes: \"opp = hyp x cos 35° = 14 x 0.819 = 11.47 m.\" Find the error and the correct length. sin 35° ≈ 0.574.",
    answer: "About 8.0 m", accept: ["The student used COSINE, which pairs the hypotenuse with the ADJACENT side (11.47 m is the adjacent side). The opposite side pairs with sine: 14 x 0.574 = 8.036, about 8.0 m.", "Wrong ratio - should be sine: about 8.0 m"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A family of triangles for one angle has adjacent/hypotenuse pairs (4, 5), (8, 10) and (__, 30). Find the missing adjacent side.",
    answer: "24", accept: ["24 cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A roof has a horizontal run of 7.5 m and rises at 33°. tan 33° ≈ 0.649 and cos 33° ≈ 0.839. (a) How high does the roof rise? (b) How long is the rafter (the sloped side)? (A1 in part (b): isolate the hypotenuse of the cosine ratio.)",
    answer: "(a) About 4.9 m (b) About 8.9 m",
    accept: ["(a) rise = 7.5 x 0.649 = 4.8675, about 4.9 m. (b) rafter = 7.5 / 0.839 ≈ 8.9 m (dividing isolates the hypotenuse, the denominator of cosine - the A1 move)", "(a) 4.8675 m (b) 8.94 m"],
    hints: ["", "", ""],
  },
];

// Lesson ONMPMU04 L1 - ON MPM2D C3.1: explore the development of the sine
// law within acute triangles (the ratio of a side to the sine of its
// opposite angle is the same for all three sides).
import type { PracticeItem } from "../u04";
import type { ONMPMU04LessonData } from "./index";

export const ONMPMU04L1_GOAL =
  "I can explain how the sine law a / sin A = b / sin B = c / sin C comes from one altitude, and use the shared ratio to find a side or angle in an acute triangle.";

export const ONMPMU04L1_VOCAB = [
  { term: "Opposite side", def: "the side across from an angle: side a is opposite angle A, side b is opposite angle B, side c is opposite angle C." },
  { term: "Altitude", def: "a perpendicular segment from a vertex to the opposite side. One altitude, read two ways, produces the sine law." },
  { term: "Sine law", def: "in any acute triangle, a / sin A = b / sin B = c / sin C: each side divided by the sine of its opposite angle gives the same value." },
];

export const ONMPMU04L1_TEACHING: ONMPMU04LessonData["teaching"] = {
  workedExample:
    "Development: in acute triangle ABC, drop an altitude h from C onto AB. From the right triangle on the A side, sin A = h / b, so h = b sin A. From the right triangle on the B side, sin B = h / a, so h = a sin B. The same altitude has two expressions, so b sin A = a sin B, and dividing gives a / sin A = b / sin B. The same argument with another altitude adds c / sin C. Use it: A = 40 degrees, a = 12, B = 65 degrees. The shared ratio is a / sin A = 12 / sin 40 = 12 / 0.6428, about 18.7. Then b = 18.7 x sin 65 = 18.7 x 0.9063, about 16.9. The law works because one altitude ties two right triangles together, forcing the ratios to match.",
  selfExplanation: {
    prompt: "What is the key step that creates the sine law in the development?",
    choices: [
      "Measuring all three angles with a protractor and noticing they add to 180 degrees",
      "Writing the same altitude h in two ways, h = b sin A and h = a sin B, and setting them equal",
      "Squaring all three sides and adding them",
    ],
    answer: "Writing the same altitude h in two ways, h = b sin A and h = a sin B, and setting them equal",
  },
  paired:
    "In an acute triangle, A = 30 degrees and a = 6, so the shared ratio a / sin A is 12. Find b when B = 60 degrees. -> b = 12 x sin 60 = 12 x 0.866, about 10.4.",
  faded:
    "In an acute triangle, A = 35 degrees, a = 9, B = 70 degrees. Using the shared ratio from side a, b = 9 x sin 70 / sin 35 = ___, to the nearest tenth. -> 14.7",
  visuals: {
    workedExample: {
      kind: "triangle",
      angles: [40, 65, 75],
      sideLabels: ["c", "a = 12", "b = ?"],
      angleLabels: ["40 degrees", "65 degrees", "75 degrees"],
      vertexLabels: ["A", "B", "C"],
      caption: "Acute triangle ABC with angle A = 40 degrees opposite side a = 12, and angle B = 65 degrees opposite the unknown side b. Angle C is 75 degrees.",
    },
  },
};

export const ONMPMU04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In an acute triangle, side a = 10 is opposite angle A = 30 degrees. Find the shared sine-law ratio a / sin A.",
    answer: "20", accept: ["20.0", "about 20"],
    hints: [
      "sin 30 degrees = 0.5 exactly.",
      "a / sin A = 10 / 0.5.",
      "The ratio is 20.",
    ],
    wrongFeedback:
      "a / sin A = 10 / sin 30 = 10 / 0.5 = 20. Every side of this triangle divided by the sine of its opposite angle gives 20.",
  },
  {
    n: 2, type: "short",
    question: "An altitude h is drawn in an acute triangle. From one side, h = b sin A with b = 12 and A = 35 degrees. Find h, to the nearest tenth.",
    answer: "6.9", accept: ["6.9 units", "about 6.9"],
    hints: [
      "Multiply 12 by sin 35 degrees (about 0.5736).",
      "h = 12 x 0.5736.",
      "h is about 6.9.",
    ],
    wrongFeedback:
      "h = b sin A = 12 x sin 35 = 12 x 0.5736 = 6.88, about 6.9.",
  },
  {
    n: 3, type: "mc",
    question: "Which statement is the sine law for an acute triangle ABC?",
    choices: [
      "a + b + c = 180 degrees",
      "a / sin A = b / sin B = c / sin C",
      "a^2 = b^2 + c^2 - 2bc cos A",
    ],
    answer: "a / sin A = b / sin B = c / sin C",
    hints: [
      "The sine law is about a shared RATIO, one for each side-angle pair.",
      "The third choice is the cosine law, and the first mixes sides with an angle sum.",
      "Each side over the sine of its opposite angle: all three equal.",
    ],
    wrongFeedback:
      "The sine law says each side divided by the sine of its opposite angle gives the same value: a / sin A = b / sin B = c / sin C. The a^2 statement is the cosine law.",
  },
  {
    n: 4, type: "short",
    question: "In an acute triangle the shared ratio is 12 (from A = 30 degrees, a = 6). Find side b when B = 45 degrees, to the nearest tenth.",
    answer: "8.5", accept: ["8.5 units", "about 8.5"],
    hints: [
      "b = (shared ratio) x sin B.",
      "b = 12 x sin 45 = 12 x 0.7071.",
      "b is about 8.5.",
    ],
    wrongFeedback:
      "b = 12 x sin 45 = 12 x 0.7071 = 8.49, about 8.5.",
  },
  {
    n: 5, type: "short",
    question: "In an acute triangle the shared ratio is 15 and side b = 9. Find angle B, to the nearest tenth of a degree.",
    answer: "36.9 degrees", accept: ["36.9", "36.9°", "about 36.9 degrees"],
    hints: [
      "sin B = b / (shared ratio) = 9 / 15 = 0.6.",
      "Now use inverse sine: B = sin^-1(0.6).",
      "B is about 36.9 degrees.",
    ],
    wrongFeedback:
      "sin B = 9 / 15 = 0.6, so B = sin^-1(0.6), about 36.9 degrees. (The triangle is acute, so the acute solution is the one to take.)",
  },
  {
    n: 6, type: "mc",
    question: "In one acute triangle, a student computes a / sin A = 18.7 and b / sin B = 15.2. Can both values be correct for the same triangle?",
    choices: [
      "Yes - each side has its own ratio",
      "No - in one triangle all three ratios must be equal, so at least one calculation is wrong",
      "Yes - the ratio grows with the side length",
    ],
    answer: "No - in one triangle all three ratios must be equal, so at least one calculation is wrong",
    hints: [
      "What does the sine law say about the three ratios inside ONE triangle?",
      "They are not three separate facts - the law says they are the same number.",
      "18.7 and 15.2 disagree, so something is wrong.",
    ],
    wrongFeedback:
      "The sine law forces a / sin A = b / sin B = c / sin C within a single triangle. Two different values mean at least one computation is in error.",
  },
  {
    n: 7, type: "short",
    question: "In an acute triangle, A = 45 degrees, a = 11 and B = 65 degrees. Find side b, to the nearest tenth.",
    answer: "14.1", accept: ["14.1 units", "about 14.1"],
    hints: [
      "Set up b / sin B = a / sin A and solve for b.",
      "b = 11 x sin 65 / sin 45 = 11 x 0.9063 / 0.7071.",
      "b is about 14.1.",
    ],
    wrongFeedback:
      "b = a sin B / sin A = 11 x 0.9063 / 0.7071 = 14.10, about 14.1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In an acute triangle, A = 50 degrees, a = 15 and B = 60 degrees. Find side b, to the nearest tenth.",
    answer: "17.0", accept: ["17", "17.0 units", "about 17.0"],
    hints: [
      "Use b = a sin B / sin A.",
      "b = 15 x sin 60 / sin 50 = 15 x 0.8660 / 0.7660.",
      "b is about 17.0.",
    ],
    wrongFeedback:
      "b = 15 x sin 60 / sin 50 = 15 x 0.8660 / 0.7660 = 16.96, about 17.0.",
  },
  {
    n: 9, type: "short",
    question: "In an acute triangle, A = 40 degrees, a = 14 and b = 10. Find angle B, to the nearest tenth of a degree.",
    answer: "27.3 degrees", accept: ["27.3", "27.3°", "about 27.3 degrees"],
    hints: [
      "First get sin B from the sine law: sin B = b sin A / a.",
      "sin B = 10 x sin 40 / 14 = 10 x 0.6428 / 14, about 0.4591.",
      "B = sin^-1(0.4591), about 27.3 degrees.",
    ],
    wrongFeedback:
      "sin B = 10 x sin 40 / 14 = 0.4591, so B = sin^-1(0.4591), about 27.3 degrees.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Jae wants side b and writes b = a sin A / sin B. Is his rearrangement of the sine law correct?",
    choices: [
      "Yes - that is the correct rearrangement",
      "No - the sines are swapped; it should be b = a sin B / sin A",
      "No - sides cannot be found with the sine law at all",
    ],
    answer: "No - the sines are swapped; it should be b = a sin B / sin A",
    hints: [
      "Start from b / sin B = a / sin A and solve for b step by step.",
      "Multiply both sides by sin B: b = a sin B / sin A.",
      "Each side pairs with the sine of its OWN opposite angle in the numerator position - Jae swapped them.",
    ],
    wrongFeedback:
      "From b / sin B = a / sin A, multiplying by sin B gives b = a sin B / sin A. Jae put sin A on top and sin B underneath - the sines are swapped, so his formula is wrong.",
  },
];

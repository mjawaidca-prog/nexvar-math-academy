// Lesson USG3U01 L1 - US G3 equivalent fractions (CCSS 3.NF.A.3a)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG3U01LessonData } from "./index";

export const USG3U01L1_GOAL =
  "I can tell when two fractions are equivalent: they are the same size and they land on the same point on the number line.";

export const USG3U01L1_VOCAB = [
  { term: "Equivalent fractions", def: "two fractions that name the same size, like 1/2 and 2/4." },
  { term: "Fraction bar", def: "a rectangle split into equal parts that shows a fraction as a length." },
  { term: "Number line", def: "a line where every fraction is a point; equivalent fractions share one point." },
  { term: "Same point", def: "one spot on the number line. Two fractions at the same point are the same size." },
];

const HALF_BARS: VisualSpec = {
  kind: "fraction",
  bars: [
    { label: "1/2", parts: 2, shaded: 1 },
    { label: "2/4", parts: 4, shaded: 2, tone: "b" },
  ],
  line: {
    max: 1,
    divisions: 4,
    points: [{ at: { n: 1, d: 2 }, label: "1/2", sublabel: "= 2/4" }],
  },
  caption: "The 1/2 bar and the 2/4 bar shade the same length, and both fractions sit at one point on the number line.",
};

const TWO_THIRDS_BAR: VisualSpec = {
  kind: "fraction",
  bars: [{ label: "2/3", parts: 3, shaded: 2 }],
  caption: "One whole split into 3 equal parts, with 2 parts shaded: 2/3.",
};

const THIRD_VS_QUARTER_BARS: VisualSpec = {
  kind: "fraction",
  bars: [
    { label: "1/3", parts: 3, shaded: 1 },
    { label: "2/4", parts: 4, shaded: 2, tone: "b" },
  ],
  caption: "The shaded length of 1/3 next to the shaded length of 2/4. Compare the two lengths.",
};

export const USG3U01L1_TEACHING: USG3U01LessonData["teaching"] = {
  workedExample:
    "Are 1/2 and 2/4 the same size? Step 1 (bars): draw one whole split into 2 equal parts and shade 1 part - that is 1/2. Draw the same-size whole split into 4 equal parts and shade 2 parts - that is 2/4. The shaded lengths match exactly. Step 2 (number line): split a line from 0 to 1 into fourths. 1/2 lands on the second tick, and 2/4 also lands on the second tick - the SAME point. Step 3 (say it): two fractions are equivalent when they are the same size and the same point on the number line. So 1/2 = 2/4. The numbers look different, but the size is the same.",
  selfExplanation: {
    prompt: "Why are 1/2 and 2/4 equivalent?",
    choices: [
      "They are the same size",
      "They have the same numerator, so they must match",
      "2/4 is written with bigger numbers, so it covers more of the whole than 1/2 does",
    ],
    answer: "They are the same size",
  },
  paired:
    "Use bars: one whole split into 3 equal parts with 2 shaded (2/3), and the same-size whole split into 6 equal parts. How many sixths must be shaded to match 2/3? -> 4/6, so 2/3 = 4/6",
  faded:
    "\"A whole split into 8 equal parts matches 3/4 when ___ parts are shaded, so 3/4 = ___/8.\" -> 6; 6/8",
  visuals: {
    workedExample: HALF_BARS,
    paired: TWO_THIRDS_BAR,
  },
};

export const USG3U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which fraction is equivalent to 1/2?",
    choices: ["2/4", "1/4", "3/4", "2/3"], answer: "2/4",
    hints: [
      "Equivalent means the same size. Picture each bar next to a 1/2 bar.",
      "Split a half bar's one part into 2 equal smaller parts: the whole is now in fourths.",
      "Half of the whole is 2 out of the 4 fourths.",
    ],
    wrongFeedback:
      "1/2 shades half the whole. 2/4 also shades half the whole, so it is the same size. 1/4 and 3/4 shade less and more than half, and 2/3 shades more than half.",
    visual: HALF_BARS,
  },
  {
    n: 2, type: "short",
    question: "A whole is split into 3 equal parts and 2 parts are shaded. Write an equivalent fraction that uses sixths.",
    answer: "4/6", accept: ["4/6"],
    hints: [
      "Splitting each third into 2 equal parts gives sixths. How many parts does the whole have now?",
      "Each shaded third becomes 2 shaded sixths. There are 2 shaded thirds.",
      "2 shaded thirds make 4 shaded sixths.",
    ],
    wrongFeedback:
      "Each of the 2 shaded thirds splits into 2 sixths, so 4 of the 6 parts are shaded: 4/6. It shades the same length as 2/3.",
    visual: TWO_THIRDS_BAR,
  },
  {
    n: 3, type: "short",
    question: "On a number line split into fourths, 1/2 and one other fraction land on the exact same point. Write that other fraction.",
    answer: "2/4", accept: ["2/4"],
    hints: [
      "Split the line from 0 to 1 into 4 equal spaces and count ticks from 0.",
      "1/2 is halfway. On a fourths line, halfway is the second tick.",
      "The second tick of a fourths line is 2 over 4.",
    ],
    wrongFeedback:
      "Halfway on a fourths line is the 2nd tick: 2/4. Fractions at the same point are the same size, so 1/2 = 2/4.",
  },
  {
    n: 4, type: "mc",
    question: "Which pair of fractions is equivalent?",
    choices: ["1/3 and 2/6", "1/2 and 1/4", "2/3 and 3/4", "1/4 and 2/6"], answer: "1/3 and 2/6",
    hints: [
      "Check each pair with bars: do the shaded lengths match?",
      "In the matching pair, each part of the first fraction splits into 2 parts in the second.",
      "1/3 split part-by-part gives sixths - count the shaded sixths.",
    ],
    wrongFeedback:
      "1/3 = 2/6: each third splits into 2 sixths, so 1 shaded third is 2 shaded sixths, the same length. The other pairs shade different lengths.",
  },
  {
    n: 5, type: "short",
    question: "3/4 is equivalent to a fraction with denominator 8. Write that fraction.",
    answer: "6/8", accept: ["6/8"],
    hints: [
      "Going from fourths to eighths splits every part into 2.",
      "The 3 shaded fourths each become 2 shaded eighths.",
      "3 groups of 2 shaded eighths - count them.",
    ],
    wrongFeedback:
      "Each fourth splits into 2 eighths, so the 3 shaded fourths become 6 shaded eighths: 3/4 = 6/8.",
  },
  {
    n: 6, type: "mc",
    question: "Look at the bars for 1/3 and 2/4. Are 1/3 and 2/4 equivalent?",
    choices: ["Yes", "No"], answer: "No",
    hints: [
      "Compare the shaded lengths, not the numbers in the fractions.",
      "2/4 shades half the whole. Does 1/3 shade half?",
      "1/3 shades less than half, so the lengths do not match.",
    ],
    wrongFeedback:
      "2/4 is half the whole, but 1/3 is less than half. Different sizes, so the fractions are not equivalent.",
    visual: THIRD_VS_QUARTER_BARS,
  },
  {
    n: 7, type: "mc",
    question: "Two fractions land on the same point on a number line. What does that tell you?",
    choices: ["They are the same size", "They have the same denominator", "They are both unit fractions", "One of them is written wrong"], answer: "They are the same size",
    hints: [
      "A point on the number line stands for one distance from 0.",
      "If two fractions share one point, they share one distance from 0.",
      "One distance from 0 means one size.",
    ],
    wrongFeedback:
      "Every point on the number line is one size (one distance from 0). Two fractions at the same point name that same size - that is what equivalent means.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says 1/2 and 1/4 are equivalent because both fractions have numerator 1. Is Sam correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: [
      "Check sizes, not numerators: shade 1/2 of a bar and 1/4 of the same-size bar.",
      "1/2 covers half the whole. 1/4 covers only one of 4 parts.",
      "Same numerator does not mean same size when the parts are different sizes.",
    ],
    wrongFeedback:
      "The numerator alone does not decide size. 1/2 is one big half; 1/4 is one smaller fourth. They shade different lengths, so they are not equivalent - Sam is not correct.",
  },
  {
    n: 9, type: "short",
    question: "A bar split into 4 equal parts has 2 parts shaded. Write an equivalent fraction that uses halves.",
    answer: "1/2", accept: ["1/2"],
    hints: [
      "2 shaded fourths cover exactly half the bar.",
      "Half the bar, written with denominator 2, shades 1 part.",
      "The fraction is 1 over 2.",
    ],
    wrongFeedback:
      "2/4 covers half the whole. Written in halves, half the whole is 1/2 - the same size with fewer, bigger parts.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A bar shows 3/4 shaded. A second bar of the same size is split into 8 equal parts. How many parts of the second bar must be shaded so the two bars match?",
    answer: "6", accept: ["6 parts", "6/8"],
    hints: [
      "Each fourth of the first bar splits into 2 eighths in the second bar.",
      "There are 3 shaded fourths, and each one becomes 2 shaded eighths.",
      "Count 3 groups of 2 shaded eighths.",
    ],
    wrongFeedback:
      "Splitting each fourth into 2 eighths doubles the shaded count: 3 shaded fourths become 6 shaded eighths, so 6 parts must be shaded - 3/4 = 6/8.",
  },
];

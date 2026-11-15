// Lesson USG3U01 L2 - US G3 generating equivalent fractions (CCSS 3.NF.A.3b)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG3U01LessonData } from "./index";

export const USG3U01L2_GOAL =
  "I can recognize and generate simple equivalent fractions, and explain why they are equal using fraction bars and number lines.";

export const USG3U01L2_VOCAB = [
  { term: "Generate", def: "to make a new fraction that names the same size, like making 4/6 from 2/3." },
  { term: "Split each part", def: "cutting every equal part into the same number of smaller equal parts; the shaded size does not change." },
  { term: "Group parts", def: "joining smaller equal parts into bigger equal parts; 2 sixths group into 1 third." },
  { term: "Numerator", def: "the number of equal parts being talked about - the top number of a fraction." },
];

const FOUR_SIXTHS_BARS: VisualSpec = {
  kind: "fraction",
  bars: [
    { label: "4/6", parts: 6, shaded: 4 },
    { label: "2/3", parts: 3, shaded: 2, tone: "b" },
  ],
  caption: "4 shaded sixths group into 2 shaded thirds. The shaded length is the same, so 4/6 = 2/3.",
};

const SIX_EIGHTHS_BARS: VisualSpec = {
  kind: "fraction",
  bars: [
    { label: "6/8", parts: 8, shaded: 6 },
    { label: "3/4", parts: 4, shaded: 3, tone: "b" },
  ],
  caption: "6 shaded eighths group in pairs into 3 shaded fourths: 6/8 = 3/4.",
};

export const USG3U01L2_TEACHING: USG3U01LessonData["teaching"] = {
  workedExample:
    "Start with 4/6: a bar split into 6 equal parts with 4 shaded. Step 1 (group the parts): join the sixths in pairs - 2 sixths make 1 third. The whole is now in 3 equal parts (thirds). Step 2 (count again): the 4 shaded sixths group into 2 shaded thirds. Step 3 (say it): the shaded length never moved, so the fractions are equal: 4/6 = 2/3. You can also go the other way: split each part of 2/3 into 2 equal parts to get back to 4/6. Splitting or grouping EVERY part the same way changes the numbers but never the size.",
  selfExplanation: {
    prompt: "Splitting every part of 1/2 into 2 equal parts gives 2/4. Why is the size unchanged?",
    choices: [
      "Every part was split the same way",
      "The new fraction has bigger numbers, which always keeps the size the same in every case",
      "Fourths are always equal to halves",
    ],
    answer: "Every part was split the same way",
  },
  paired:
    "A bar shows 1/3 shaded. Split each third into 2 equal parts. Write the new fraction. -> 2/6, because the 1 shaded third becomes 2 shaded sixths and the whole becomes 6 parts",
  faded:
    "\"Split each fourth of 3/4 into 2 equal parts: the whole becomes eighths and the shaded parts become ___, so 3/4 = ___/8.\" -> 6; 6/8",
  visuals: {
    workedExample: FOUR_SIXTHS_BARS,
  },
};

export const USG3U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Start with 1/2. Split each half into 2 equal parts. Write the new fraction for the shaded half.",
    answer: "2/4", accept: ["2/4"],
    hints: [
      "The whole now has 4 equal parts. The shaded size did not change.",
      "The 1 shaded half becomes 2 shaded smaller parts.",
      "Write the shaded count over the new total: 2 over 4.",
    ],
    wrongFeedback:
      "Splitting each half into 2 gives 4 parts in the whole, and the shaded half is now 2 of those parts: 2/4 - the same size as 1/2.",
  },
  {
    n: 2, type: "mc",
    question: "Which fraction is equivalent to 2/3?",
    choices: ["3/4", "4/6", "2/6", "3/6"], answer: "4/6",
    hints: [
      "Split each third into 2 equal parts and count the shaded parts again.",
      "2 shaded thirds become 4 shaded sixths.",
      "Look for the choice with 4 shaded parts out of 6.",
    ],
    wrongFeedback:
      "Splitting each third in 2 turns 2/3 into 4/6 - same shaded length. 3/6 is only half, 2/6 is 1/3, and 3/4 is a bigger size.",
  },
  {
    n: 3, type: "short",
    question: "Group the parts of 4/6 in pairs to make thirds. Write the equivalent fraction.",
    answer: "2/3", accept: ["2/3"],
    hints: [
      "2 sixths group into 1 third. How many thirds are in the whole?",
      "The 4 shaded sixths make 2 shaded groups.",
      "Write shaded groups over total groups: 2 over 3.",
    ],
    wrongFeedback:
      "Grouping sixths in pairs gives 3 parts in the whole, with 2 of them shaded: 4/6 = 2/3.",
    visual: FOUR_SIXTHS_BARS,
  },
  {
    n: 4, type: "short",
    question: "Group the parts of 6/8 in pairs to make fourths. Write the equivalent fraction.",
    answer: "3/4", accept: ["3/4"],
    hints: [
      "2 eighths group into 1 fourth. The whole becomes 4 parts.",
      "The 6 shaded eighths make 3 shaded groups.",
      "Write 3 shaded fourths.",
    ],
    wrongFeedback:
      "Pairs of eighths make fourths: 8 parts become 4, and 6 shaded parts become 3 shaded parts: 6/8 = 3/4.",
    visual: SIX_EIGHTHS_BARS,
  },
  {
    n: 5, type: "mc",
    question: "Which fraction is NOT equivalent to 1/2?",
    choices: ["2/4", "3/6", "4/8", "2/3"], answer: "2/3",
    hints: [
      "Three choices each shade exactly half the whole. One shades a different amount.",
      "2/4, 3/6 and 4/8 are all other names for one half.",
      "2/3 shades 2 of 3 parts - that is more than half.",
    ],
    wrongFeedback:
      "2/4, 3/6 and 4/8 each shade half the whole, so they are all equivalent to 1/2. But 2/3 shades more than half, so 2/3 is not equivalent to 1/2.",
  },
  {
    n: 6, type: "short",
    question: "Generate an equivalent fraction for 1/4 that uses eighths. Write the fraction.",
    answer: "2/8", accept: ["2/8"],
    hints: [
      "Split each fourth into 2 equal parts to get eighths.",
      "The 1 shaded fourth becomes 2 shaded eighths.",
      "Write 2 over 8.",
    ],
    wrongFeedback:
      "Splitting each fourth in 2 doubles both counts: 1 shaded fourth becomes 2 shaded eighths, so 1/4 = 2/8.",
  },
  {
    n: 7, type: "short",
    question: "2/4 is equivalent to a fraction with denominator 6. Write that fraction.",
    answer: "3/6", accept: ["3/6"],
    hints: [
      "2/4 is half the whole. Half written in sixths shades half of 6 parts.",
      "Half of 6 parts is 3 parts.",
      "Write 3 over 6.",
    ],
    wrongFeedback:
      "2/4 = 1/2, and half of a whole split into 6 parts is 3 parts: 3/6. Same size, new numbers.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lee says 2/3 = 3/4 because he added 1 to the numerator and 1 to the denominator. Is Lee correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: [
      "Compare the sizes on bars: 2/3 shades 2 of 3 parts; 3/4 shades 3 of 4 parts.",
      "3/4 is closer to the whole than 2/3 - the sizes differ.",
      "Adding 1 to both numbers is not splitting or grouping parts.",
    ],
    wrongFeedback:
      "Adding 1 to the numerator and denominator changes the size: 3/4 is bigger than 2/3. Equivalent fractions come from splitting or grouping every part the same way - Lee is not correct.",
  },
  {
    n: 9, type: "mc",
    question: "Which sentence explains why 2/4 = 1/2?",
    choices: [
      "2 fourths group into 1 half, so the shaded size is the same",
      "Both fractions have even numbers",
      "4 is twice 2, so the fractions are equal",
      "The numerators are both small",
    ],
    answer: "2 fourths group into 1 half, so the shaded size is the same",
    hints: [
      "The right explanation talks about the shaded size, not about the look of the numbers.",
      "Picture 2 shaded fourths joining into one bigger part.",
      "Grouping parts keeps the shaded length the same.",
    ],
    wrongFeedback:
      "2 shaded fourths join to make exactly 1 shaded half - the shaded length never changes, so 2/4 = 1/2. Even numbers or doubling do not by themselves keep a size the same.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A bar is split into 8 equal parts and 4 parts are shaded. Write an equivalent fraction with denominator 2.",
    answer: "1/2", accept: ["1/2"],
    hints: [
      "4 shaded eighths cover half the bar. Group the eighths into halves.",
      "The whole groups into 2 halves, and the shaded parts fill exactly one of them.",
      "Write the fraction with denominator 2 and numerator 1.",
    ],
    wrongFeedback:
      "4/8 is half the whole. Grouped into halves, that is 1 shaded half out of 2: 1/2.",
  },
];

// Lesson G3U06 L2 - transcribed from curriculum/content/G3U06-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U06L2_GOAL =
  "I can name a fraction of one whole: the denominator tells me the total number of equal parts, and the numerator tells me how many of those parts are counted.";

export const G3U06L2_VOCAB = [
  { term: "Numerator", def: "the number of equal parts being counted. In 3/4, the numerator 3 counts 3 parts." },
  { term: "Denominator", def: "the total number of equal parts in the whole. In 3/4, the denominator 4 says the whole has 4 equal parts." },
  { term: "Fraction", def: "a number that names a count of equal parts of one whole, written with a numerator and a denominator." },
];

export const G3U06L2_TEACHING = {
  workedExample:
    "A rectangle is ONE whole. It is split into 6 equal parts. 5 parts are shaded. Step 1 (denominator first): count ALL the equal parts in the whole: 6. The denominator is 6. Step 2 (numerator second): count the parts we are talking about - the shaded ones: 5. The numerator is 5. Step 3: the shaded fraction is 5/6. Read it as \"five sixths\": five parts, each one-sixth of the whole. Always count the whole first. The denominator never counts only the shaded parts - it counts every equal part the whole was split into.",
  selfExplanation: {
    prompt: "In 5/6, why is the denominator 6 and not 5?",
    choices: [
      "The denominator counts ALL the equal parts in the whole - 6 - while 5 counts only the shaded parts",
      "The denominator is always the bigger number",
    ],
    answer: "The denominator counts ALL the equal parts in the whole - 6 - while 5 counts only the shaded parts",
  },
  paired: "A circle is split into 8 equal parts, with 3 parts shaded. The shaded fraction is ___ -> 3/8",
  faded:
    "\"A strip split into 9 equal parts, 2 parts shaded: denominator ___ (all parts), numerator ___ (shaded parts), fraction ___.\" -> 9; 2; 2/9",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "5/6", parts: 6, shaded: 5 }],
      caption: "Count the whole first: 6 equal parts — the denominator is 6. Then count the shaded parts: 5 — the numerator. The shaded fraction is 5/6, five sixths.",
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      sectors: [
        { angle: 45, tone: "a" },
        { angle: 45, tone: "a" },
        { angle: 45, tone: "a" },
        { angle: 45 },
        { angle: 45 },
        { angle: 45 },
        { angle: 45 },
        { angle: 45 },
      ],
      caption: "A circle split into 8 equal parts, with 3 parts shaded. Denominator first — all 8 parts; numerator second — the 3 shaded parts.",
    } satisfies VisualSpec,
  },
};

export const G3U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle is split into 10 equal parts. 3 parts are shaded. What fraction is shaded?",
    answer: "3/10",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 36, tone: "a" },
        { angle: 36, tone: "a" },
        { angle: 36, tone: "a" },
        { angle: 36 },
        { angle: 36 },
        { angle: 36 },
        { angle: 36 },
        { angle: 36 },
        { angle: 36 },
        { angle: 36 },
      ],
      caption: "Count ALL the equal parts in the whole first. Then count only the shaded parts — shaded over total.",
    },
    hints: [
      "Count ALL the equal parts in the whole first. What is the denominator?",
      "Now count only the shaded parts. That count is the numerator.",
      "Write the shaded count over the total count: shaded over 10.",
    ],
    wrongFeedback:
      "Count the whole first: 10 equal parts is the denominator. Then count the shaded parts: 3.",
  },
  {
    n: 2, type: "short",
    question: "In 3/8, what does the 8 tell you?",
    answer: "The whole is split into 8 equal parts", accept: ["It tells you the whole is split into 8 equal parts", "The whole was split into 8 equal parts", "The whole has 8 equal parts", "8 equal parts in the whole", "The denominator means the whole is split into 8 equal parts"],
    hints: [
      "Which number in a fraction is the denominator - the one that names the whole's split?",
      "The denominator tells how many equal parts the WHOLE was split into.",
      "Say it in a full sentence: the whole is split into that many equal parts.",
    ],
    wrongFeedback:
      "The denominator always tells the total number of equal parts in the whole - not the counted parts (that is the 3).",
  },
  {
    n: 3, type: "mc",
    question: "In 5/7, the numerator is...",
    choices: ["7", "5", "12", "2"], answer: "5",
    hints: [
      "The numerator is the count of parts being talked about. In 5/7, which number counts parts?",
      "The denominator is 7 (total parts), so the numerator is the other number.",
      "The numerator is the first number written in 5/7.",
    ],
    wrongFeedback:
      "The numerator is the count of parts being talked about. 7 is the denominator (total parts). 12 and 2 are not in the fraction at all.",
  },
  {
    n: 4, type: "short",
    question: "A strip is split into 9 equal parts. 4 parts are coloured. Write the fraction that is coloured.",
    answer: "4/9",
    visual: {
      kind: "fraction",
      bars: [{ label: "coloured parts of 9 equal parts", parts: 9, shaded: 4 }],
      caption: "Denominator first: every equal part in the whole strip. Numerator second: only the coloured parts.",
    },
    hints: [
      "Denominator first: how many equal parts in the whole strip?",
      "Numerator second: how many parts are coloured?",
      "Write coloured over total: 4 over the total you counted.",
    ],
    wrongFeedback:
      "Denominator: all 9 parts. Numerator: the 4 coloured parts. If you wrote 4/5, you counted the UNcoloured parts as the denominator - the denominator is the whole.",
  },
  {
    n: 5, type: "short",
    question: "There are 10 marbles in one bag. 7 marbles are blue. What fraction of the bag is blue?",
    answer: "7/10",
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "b", count: 7 }, { tone: "neutral", count: 3 }] }],
      caption: "The whole is the whole bag: 10 marbles. The blue marbles are the counted part — write the blue count over 10.",
    },
    hints: [
      "What is the whole here - one marble, or the whole bag?",
      "The whole bag has 10 marbles: denominator 10. Count the blue ones for the numerator.",
      "Write blue count over 10.",
    ],
    wrongFeedback:
      "The whole is the whole bag (10). Count the blue ones (7).",
  },
  {
    n: 6, type: "mc",
    question: "Which fraction means \"4 out of 5 equal parts\"?",
    choices: ["4/5", "5/5", "1/5", "4/4"], answer: "4/5",
    hints: [
      "\"4 out of 5\" - which number is the count, and which is the total?",
      "Count 4 becomes the numerator; total 5 becomes the denominator.",
      "Only one choice is written as 4 over 5.",
    ],
    wrongFeedback:
      "Numerator 4 (parts counted), denominator 5 (total parts). 5/5 and 4/4 name one whole; 1/5 names only one part.",
  },
  {
    n: 7, type: "short",
    question: "Write the fraction: a whole split into 12 equal parts, with 7 parts shaded.",
    answer: "7/12",
    visual: {
      kind: "fraction",
      bars: [{ label: "shaded parts of 12 equal parts", parts: 12, shaded: 7 }],
      caption: "The whole was split into 12 equal parts. Count the shaded parts for the top number.",
    },
    hints: [
      "The total number of equal parts is the denominator. How many here?",
      "The shaded count is the numerator.",
      "Write 7 over the total parts.",
    ],
    wrongFeedback:
      "Denominator 12: the total parts. Numerator 7: the shaded parts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ruth looks at a strip split into 5 equal parts with 2 parts shaded. She says the shaded fraction is 2/3, because 3 parts are not shaded. Find Ruth's mistake and write the correct fraction.",
    answer: "2/5", accept: ["The denominator counts ALL the equal parts in the whole (5), not the unshaded parts. The shaded fraction is 2/5"],
    visual: {
      kind: "fraction",
      bars: [{ label: "shaded parts of 5 equal parts", parts: 5, shaded: 2 }],
      caption: "Look at the whole strip: count every equal part, shaded and unshaded together — that total is the denominator. Ruth counted only the unshaded parts.",
    },
    hints: [
      "Ruth says 2/3. Where did her 3 come from?",
      "She counted the UNSHADED parts. The denominator must count ALL parts of the whole, shaded and unshaded.",
      "The whole strip has 5 equal parts - rebuild the fraction with denominator 5.",
    ],
    wrongFeedback:
      "Ruth built her denominator from the parts she was NOT counting. The denominator is the size of the whole split - shaded and unshaded together.",
  },
  {
    n: 9, type: "short",
    question: "A pizza is cut into 8 equal slices. Sam eats 3 slices. What fraction of the pizza did Sam eat?",
    answer: "3/8",
    visual: {
      kind: "fraction",
      bars: [{ label: "Sam's slices of 8 equal slices", parts: 8, shaded: 3 }],
      caption: "The whole pizza has 8 equal slices. Sam's slices are the counted parts — his count over the whole pizza's count.",
    },
    hints: [
      "How many equal slices in the whole pizza? That is the denominator.",
      "How many slices did Sam eat? That is the numerator.",
      "Write Sam's slices over the whole pizza's slices.",
    ],
    wrongFeedback:
      "The whole pizza has 8 equal slices (denominator). Sam's slices: 3 (numerator).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Look at 11/12. (a) The numerator is ___. (b) The denominator is ___. (c) The denominator means ___.",
    answer: "(a) 11 (b) 12 (c) The whole is split into 12 equal parts", accept: ["11; 12; the whole is split into 12 equal parts", "11, 12, the whole is split into 12 equal parts", "11; 12; 12 equal parts", "11, 12, 12", "11; 12; split into 12 equal parts", "11; 12; the whole has 12 equal parts"],
    hints: [
      "The numerator is the number of parts counted; the denominator is the total parts. Which is which in 11/12?",
      "The denominator is the bigger job: it describes how the one whole was split.",
      "Finish the sentence: \"The denominator means the whole is split into ___ equal parts\" - use the denominator you named.",
    ],
    wrongFeedback:
      "All three must be right. Numerator counts the parts talked about; denominator counts the total equal parts in the one whole.",
  },
];

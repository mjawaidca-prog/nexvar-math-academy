// Lesson G4U06 L2 - transcribed from curriculum/content/G4U06-percentages.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U06L2_GOAL =
  "I can name the same part-whole relationship as a fraction, a decimal, and a percent - and switch between the three names.";

export const G4U06L2_VOCAB = [
  { term: "Convert", def: "to rename a number in another form without changing its value (fraction, decimal, percent)." },
  { term: "Equivalent", def: "naming the same amount: equivalent names share one point on the number line." },
  { term: "Part-whole relationship", def: "how a part compares with its whole, like 3 parts out of 4 equal parts." },
];

export const G4U06L2_TEACHING = {
  workedExample:
    "Name 7/10 as a decimal and as a percent. Step 1: Get to hundredths first - the percent's home. Partition: 7/10 = 70/100 (each tenth cut into 10 hundredths; factor 10). Step 2: As a decimal, 70/100 = 0.70, which we write 0.7. Step 3: As a percent, 70 out of 100 is 70%. One relationship, three names: 7/10 = 0.7 = 70%. Model all three, together: a tenth strip with 7 of 10 shaded; the same amount as 70 small squares of the hundred grid; and the point 0.7 on the pre-segmented 0-2 number line, labelled with all three names. The point never moves.",
  selfExplanation: {
    prompt: "When 7/10 was renamed as 70%, did the amount change?",
    choices: [
      "Yes, 70 is bigger than 7",
      "No - smaller parts (hundredths), more of them; the amount stays the same",
    ],
    answer: "No - smaller parts (hundredths), more of them; the amount stays the same",
  },
  paired: "Name 40/100 as a decimal and as a percent. -> 0.4 (0.40); 40%",
  faded:
    "\"3/10 in hundredths: 3 x 10 = 30, so 3/10 = 30/100 = 0.3 = ___%.\" -> 30%",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 70,
      caption: "70 small squares of the hundred grid: one relationship, three names — 7/10 = 0.7 = 70%. The point never moves.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 40,
      caption: "40 small squares shaded: 40/100 = 0.4 = 40%.",
    } satisfies VisualSpec,
  },
};

export const G4U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 40/100 as a percent.",
    answer: "40%",
    hints: [
      "What whole is the fraction already counting out of?",
      "On the grid, 40/100 shades 40 squares. A percent is the count of squares with a % sign.",
      "40 out of 100 is written ?%",
    ],
    wrongFeedback:
      "A fraction with denominator 100 is already counting out of 100: the numerator IS the percent. 40/100 = 40%.",
  },
  {
    n: 2, type: "short",
    question: "Write 0.6 as a percent.",
    answer: "60%",
    visual: {
      kind: "fraction",
      bars: [{ label: "0.6 = 6/10", parts: 10, shaded: 6 }],
      caption: "6 tenths shaded. Rename the tenths as hundredths — each tenth is 10 small squares — and the percent is ?",
    },
    hints: [
      "0.6 counts tenths. A percent counts which parts?",
      "Shade 0.6 on the grid: 6 full rows. Count the small squares.",
      "0.6 = 60 hundredths, so the percent is ?%",
    ],
    wrongFeedback:
      "0.6 is six tenths. Rename in hundredths: 0.6 = 60/100, and 60 out of 100 is 60% - not 6%. Count the small squares on the grid.",
  },
  {
    n: 3, type: "short",
    question: "Write 35% as a decimal.",
    answer: "0.35",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 35,
      caption: "35% shades 35 small squares of the hundred grid. Written as a decimal, 35 hundredths is ?",
    },
    hints: [
      "First write 35% as a fraction out of 100.",
      "Hundredths are written with the last digit in the hundredths place.",
      "35/100 as a decimal is 0.?5 - work out the tenths digit from 30 hundredths.",
    ],
    wrongFeedback:
      "35% is 35 out of 100 = 35/100, and hundredths are written with the last digit in the hundredths place: 0.35. (3.5 would be more than 3 wholes.)",
  },
  {
    n: 4, type: "mc",
    question: "Which three names are the SAME amount?",
    choices: ["1/2, 0.5, 50%", "1/2, 0.05, 50%", "1/2, 0.5, 5%"], answer: "1/2, 0.5, 50%",
    hints: [
      "Test each set at the halfway point: which decimal is a half, and which percent is a half?",
      "0.05 shades 5 small squares - is that a half? 5% is 5 squares too.",
      "The matching set has fraction 1/2, decimal 0.5, and the percent that counts 50 squares.",
    ],
    wrongFeedback:
      "B's decimal 0.05 is five hundredths - that is 5%, not a half. C's percent 5% is 5/100, also not a half. In A, all three sit at the halfway point.",
  },
  {
    n: 5, type: "short",
    question: "Write 3/10 as a percent.",
    answer: "30%",
    visual: {
      kind: "fraction",
      bars: [{ label: "3/10", parts: 10, shaded: 3 }],
      caption: "3 tenths shaded. Each tenth renames as 10 hundredths, so the percent counts ? hundredths.",
    },
    hints: [
      "Rename 3/10 with denominator 100 - what is the factor?",
      "Each tenth becomes 10 hundredths on the grid: 3 tenths shade how many small squares?",
      "3 x 10 = ? hundredths, and that count is the percent.",
    ],
    wrongFeedback:
      "Rename in hundredths first: each tenth is 10 hundredths, so 3/10 = 30/100 = 30%. A percent is never just the numerator of a tenths fraction.",
  },
  {
    n: 6, type: "short",
    question: "At a fair, 75 of 100 tickets have been sold. What percent of the tickets have been sold?",
    answer: "75%",
    hints: [
      "How many tickets make the whole in this problem?",
      "The whole is 100 tickets, so the sold count is already a count out of 100.",
      "75 out of 100 written as a percent is ?%",
    ],
    wrongFeedback:
      "The whole is exactly 100 tickets, so \"sold\" is a count out of 100: 75 out of 100 = 75%.",
  },
  {
    n: 7, type: "short",
    question: "Write 1/4 as a percent.",
    answer: "25%",
    visual: {
      kind: "fraction",
      bars: [{ label: "1/4", parts: 4, shaded: 1 }],
      caption: "One quarter of the bar. Renamed with denominator 100, one quarter covers ? small squares — and that count is the percent.",
    },
    hints: [
      "Rename 1/4 with denominator 100. What factor turns 4 into 100?",
      "Cut each quarter into 25 hundredths on the grid: one quarter covers how many small squares?",
      "1 x 25 = ? out of 100 - that count is the percent.",
    ],
    wrongFeedback:
      "Rename with denominator 100: the factor is 25 (4 x 25 = 100), so 1 x 25 = 25 -> 25/100 = 25%.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rita writes: \"0.8 = 8%.\" Find Rita's mistake and write 0.8 correctly as a percent.",
    answer: "80%", accept: ["Rita renamed 0.8 as if it were 8 hundredths. 0.8 is eight TENTHS = 80/100, so 0.8 = 80%. (8% is 0.08.)"],
    visual: {
      kind: "fraction",
      bars: [{ label: "0.8 = 8/10", parts: 10, shaded: 8 }],
      caption: "8 full tenths are shaded — nearly the whole bar. Rita's 8% would shade only 8 hundredths, a tiny corner: 0.8 as a percent is ?",
    },
    hints: [
      "Is 0.8 closer to a whole or to a tiny amount? Can 8% - 8 squares of the grid - match it?",
      "Shade 0.8: eight tenth-rows. Count the small squares that covers.",
      "0.8 = 80 hundredths, so as a percent it is ?% - and Rita's 8% is really the decimal 0.08.",
    ],
    wrongFeedback:
      "Count on the grid: 0.8 shades 8 full tenth-rows - that is 80 small squares, not 8. Tenths must be renamed into hundredths before they can wear a % sign.",
  },
  {
    n: 9, type: "short",
    question: "Write 100% as a decimal.",
    answer: "1", accept: ["1.0", "1.00"],
    hints: [
      "What amount does 100% name - a part or the whole?",
      "As a fraction, 100% is 100/100. What is 100/100 as a single number?",
      "The whole is written as the decimal ?.",
    ],
    wrongFeedback:
      "100% is the whole: 100/100 = 1 whole, written as the decimal 1. Not 100 and not 0.100 - the percent already did the \"out of 100\" work.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A water tank is 3/4 full. What percent of the tank is full?",
    answer: "75%",
    visual: {
      kind: "fraction",
      bars: [{ label: "3/4", parts: 4, shaded: 3 }],
      caption: "3 quarters of the tank. Rename quarters with denominator 100 — the factor is 25 — and the percent full is ?",
    },
    hints: [
      "Which benchmark family does 3/4 belong to?",
      "Rename 3/4 with denominator 100: the factor is 25.",
      "3 x 25 = ? out of 100, and that count is the percent full.",
    ],
    wrongFeedback:
      "Rename 3/4 with denominator 100: factor 25 gives 75/100, and 75 out of 100 is 75%. This question only renames the relationship - no calculation \"of\" the tank's size is needed.",
  },
];

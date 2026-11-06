// Lesson G5U07 L3 - transcribed from curriculum/content/G5U07-ratios.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U07L3_GOAL =
  "I can read a real situation, decide whether it asks for a part-to-part or a part-to-whole ratio, and write the relationship as a ratio, fraction, decimal, or percent as asked.";

export const G5U07L3_VOCAB = [
  { term: "Ratio", def: "a comparison of two quantities in a specific situation, written with a colon." },
  { term: "Part-to-part ratio", def: "one part compared to another part (flour to eggs)." },
  { term: "Part-to-whole ratio", def: "one part compared to everything counted together (boys to all singers)." },
  { term: "Percent", def: "a part-whole ratio out of 100 (13 out of 25 = 52%)." },
];

export const G5U07L3_TEACHING = {
  workedExample:
    "A drink mix uses 3 scoops of powder and 7 glasses of water. Question 1: ratio of powder to water -> part-to-part: 3 : 7. Question 2: ratio of powder to the whole drink -> first build the whole: 3 + 7 = 10, then part-to-whole: 3 : 10. Say it plainly: the words after \"to\" decide the second number. \"To water\" = the other part. \"To the whole\" = add everything first.",
  selfExplanation: {
    prompt: "Why did the second number change from 7 to 10 between the two questions?",
    choices: [
      "Because the comparison changed: first powder was compared to water alone, then to powder + water together",
      "Because part-to-whole ratios always end in 10",
      "Because the second question counted the powder twice",
    ],
    answer: "Because the comparison changed: first powder was compared to water alone, then to powder + water together",
  },
  paired: "A trail mix has 5 handfuls of nuts and 3 handfuls of raisins. Write the ratio of raisins to the whole mix -> 3 : 8 (whole = 5 + 3)",
  faded:
    "\"A class has 11 students with hats and 9 without. The ratio of students with hats to all students is 11 : ___\" -> 20",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "3 parts powder, 7 parts water — 10 parts drink in all", parts: 10, shaded: 3, shadedB: 7 }],
      caption:
        "One bar for both questions: powder to water compares the two sections — 3 : 7. Powder to the whole drink compares the powder section with the whole 10-part bar — 3 : 10. The words after \"to\" decide the second number.",
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [{ label: "3 parts raisins, 5 parts nuts — 8 parts mix in all", parts: 8, shaded: 3, shadedB: 5 }],
      caption:
        "Raisins to the whole mix: the raisins section is 3 parts, and the whole bar is 5 + 3 = 8 parts — 3 : 8.",
    } satisfies VisualSpec,
  },
};

export const G5U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A recipe uses 2 eggs for every 3 cups of flour. Write the ratio of flour to eggs.",
    answer: "3 : 2", accept: ["3:2"],
    visual: {
      kind: "fraction",
      bars: [{ label: "3 parts flour, 2 parts eggs", parts: 5, shaded: 3, shadedB: 2 }],
      caption:
        "The question names flour first, so the flour section leads the bar — question order, not recipe order, sets the sections' order.",
    },
    hints: [
      "Which ingredient does the question name first? How much of it is used?",
      "Ratio table in question order: flour row = 3, eggs row = 2.",
      "Write (flour count) : (eggs count).",
    ],
    wrongFeedback:
      "The question names flour first. Question order, not recipe order, sets the ratio order.",
  },
  {
    n: 2, type: "short",
    question: "A choir has 14 girls and 6 boys. Write the ratio of boys to all the singers.",
    answer: "6 : 20", accept: ["6:20"],
    visual: {
      kind: "fraction",
      bars: [{ label: "6 parts boys of 20 parts singers in all", parts: 20, shaded: 6, shadedB: 14 }],
      caption:
        "The whole bar is all the singers: the girls' section and the boys' section together. The question compares the boys' section with that whole bar.",
    },
    hints: [
      "\"To all the singers\" - what must the second number be?",
      "Bar: 14 girl parts + 6 boy parts = a 20-part bar; the boys' 6 parts are the part.",
      "Whole = 14 + 6; write (boys) : (that whole).",
    ],
    wrongFeedback:
      "Build the whole choir first: 14 + 6 = 20 singers. Boys are 6 of them.",
  },
  {
    n: 3, type: "short",
    question: "13 out of 25 students passed a swim test. Write this relationship as a percent.",
    answer: "52%",
    hints: [
      "Percent means out of 100. What do you multiply 25 by to get 100?",
      "Rename the fraction with that multiplier on both numbers: 13/25 = ?/100.",
      "The renamed numerator, with a % sign, is the answer.",
    ],
    wrongFeedback:
      "Rename 13/25 with denominator 100: multiply both numbers by 4.",
  },
  {
    n: 4, type: "mc",
    question: "The ratio of red counters to all counters is 4 : 9. Which fraction matches this part-whole relationship?",
    choices: ["4/5", "9/4", "4/9", "5/9"], answer: "4/9",
    visual: {
      kind: "fraction",
      bars: [{ label: "4 parts red of 9 parts counters in all", parts: 9, shaded: 4, shadedB: 5 }],
      caption:
        "The ratio in the question, drawn: the red section is the part, the whole 9-part bar is the whole. A part-whole fraction puts the part over the whole — match the positions to one of the choices.",
    },
    hints: [
      "In a part-whole ratio, which number is the part and which is the whole?",
      "A fraction for part-whole is part over whole - match the positions.",
      "Eliminate B (upside down) and A and D (they use 5, which appears nowhere in the ratio).",
    ],
    wrongFeedback:
      "Part-to-whole ratio a : b is the fraction a/b - part over whole, same numbers.",
  },
  {
    n: 5, type: "short",
    question: "A smoothie mix has 4 parts banana and 5 parts yogurt. Write the ratio of banana to the whole mix.",
    answer: "4 : 9", accept: ["4:9"],
    visual: {
      kind: "fraction",
      bars: [{ label: "4 parts banana of 9 parts mix in all", parts: 9, shaded: 4, shadedB: 5 }],
      caption:
        "\"The whole mix\" is not one of the given numbers — build it: the banana section and the yogurt section together make the whole bar.",
    },
    hints: [
      "Is \"the whole mix\" one of the given numbers, or must you build it?",
      "Bar: 4 banana parts and 5 yogurt parts make the whole bar. Count all the parts.",
      "Write (banana parts) : (all parts counted together).",
    ],
    wrongFeedback:
      "The whole mix is 4 + 5 = 9 parts. Banana is 4 of those parts.",
  },
  {
    n: 6, type: "short",
    question: "Write 60% three other ways: as a part-whole ratio, a fraction, and a decimal.",
    answer: "60 : 100; 60/100; 0.6", accept: ["60:100; 60/100; 0.6", "60 : 100, 60/100, 0.6"],
    visual: {
      kind: "array",
      layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 60,
      caption:
        "60% shades 60 small squares of the hundred grid — 60 out of 100. The ratio and the fraction both come straight from this picture; the decimal is 60 hundredths.",
    },
    hints: [
      "What does 60% literally say, in \"out of\" words?",
      "Hundred grid: 60 of 100 squares. Ratio and fraction both come straight from that picture.",
      "Ratio: 60 : 100. Fraction: 60 over 100. Decimal: 60 hundredths in decimal notation.",
    ],
    wrongFeedback:
      "60% is 60 out of 100. That one fact gives the ratio and fraction directly; 60 hundredths is 0.6.",
  },
  {
    n: 7, type: "short",
    question: "A basketball team won 8 of its 10 games. Write the wins relationship as a percent.",
    answer: "80%", accept: ["80% (8/10 = 80/100)"],
    visual: {
      kind: "array",
      layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 80,
      caption:
        "8 out of 10 wins fills 8 full rows of the hundred grid. Count the shaded squares by tens — the percent is that count out of 100.",
    },
    hints: [
      "What fraction of its games did the team win?",
      "Hundred grid: 8 out of 10 rows-groups renames to 80 out of 100.",
      "Write the renamed amount with a % sign.",
    ],
    wrongFeedback:
      "8/10 renames to 80/100 - count by tens on the hundred grid.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A class has 5 boys and 15 girls. Ana says: \"The ratio of girls to all students is 15 : 5.\" Find Ana's error and write the correct ratio.",
    answer: "15 : 20", accept: ["Error: the second number must be the whole class, 5 + 15 = 20 students - Ana used the boys (the other part). Correct ratio: 15 : 20.", "15:20"],
    visual: {
      kind: "fraction",
      bars: [{ label: "15 parts girls of 20 parts students in all", parts: 20, shaded: 15, shadedB: 5 }],
      caption:
        "Ana's second number counted only the boys' section — that is girls to boys, part-to-part. \"To all students\" compares the girls' section with the whole bar: count every part in it.",
    },
    hints: [
      "What comparison did Ana actually write - girls to boys, or girls to everyone?",
      "Bar model: 5 boy parts + 15 girl parts. Ana's second number counts only one section of the bar.",
      "Correct second number = 5 + 15. Rewrite: girls : (that total).",
    ],
    wrongFeedback:
      "Ana compared girls to boys - that is part-to-part. \"To all students\" needs the total.",
  },
  {
    n: 9, type: "mc",
    question: "Which percent equals 11 out of 20?",
    choices: ["11%", "20%", "55%", "45%"], answer: "55%",
    visual: {
      kind: "fraction",
      bars: [{ label: "11 parts of 20 parts students in all", parts: 20, shaded: 11 }],
      caption:
        "11 shaded parts of a 20-part bar. A percent renames this amount out of 100 — the multiplier that takes the whole bar to 100 acts on the shaded count too.",
    },
    hints: [
      "Rename 11/20 out of 100. What multiplier takes 20 to 100?",
      "Apply the multiplier to the numerator too: 11 x 5 over 100.",
      "Eliminate A (the part alone) and B (the whole alone); the renamed numerator is the percent.",
    ],
    wrongFeedback:
      "11/20: multiply both numbers by 5 to rename out of 100 -> 55/100.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "In a survey, 23 out of 25 students said they like art. Write this relationship all four ways: ratio, fraction, decimal, percent.",
    answer: "23 : 25; 23/25; 0.92; 92%", accept: ["23:25; 23/25; 0.92; 92%", "23 : 25, 23/25, 0.92, 92%"],
    visual: {
      kind: "array",
      layout: "groups", clusters: [{ dots: [{ tone: "a", count: 23 }, { tone: "neutral", count: 2 }] }],
      caption:
        "The whole survey in one group of counters: the maple counters said they like art; the 2 plain counters are the rest of the 25 students. Keep the part count and the whole count fixed in all four forms — rename them out of 100 for the decimal and the percent.",
    },
    hints: [
      "Name the part and the whole - they appear in all four forms unchanged.",
      "Rename 23/25 to hundredths (x4 on both numbers); the decimal and percent are read off that rename.",
      "Ratio: 23 : (whole). Fraction: 23/(whole). Decimal: 92 hundredths. Percent: 92 with a % sign.",
    ],
    wrongFeedback:
      "Rename 23/25 by multiplying both numbers by 4: 92/100. Decimal 0.92 and percent 92% both come from that rename.",
  },
];

// Lesson G7U10 L1 - transcribed from curriculum/content/G7U10-L1-expressing-probability.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U10L1_GOAL =
  "I can express the probability of an event three ways - as a ratio, a fraction and a percent - always using favourable outcomes out of ALL possible outcomes.";

export const G7U10L1_VOCAB = [
  { term: "Probability", def: "a number that describes how likely an event is, from 0 (impossible) to 1, or 0% to 100% (certain)." },
  { term: "Outcome", def: "one possible result of an experiment, like rolling a 4 or drawing a red marble." },
  { term: "Favourable outcome", def: "an outcome that makes the event happen. If the event is \"draw a red marble,\" every red marble is a favourable outcome." },
  { term: "Event", def: "the result you are interested in, described in words before you count anything." },
];

export const G7U10L1_TEACHING = {
  workedExample:
    "A bag holds 4 red marbles and 6 green marbles. Step 1: Name the event first: \"draw a red marble.\" Favourable outcomes: the 4 red marbles. Step 2: Count ALL possible outcomes: 4 + 6 = 10 marbles in total. Step 3: P(red) = favourable / total = 4/10 = 2/5. As a percent: 2/5 = 40%. Step 4: P(green) = 6/10 = 3/5 = 60%. Check: 40% + 60% = 100% - every draw is red or green, so the two probabilities must complete the whole. Model both ways: the bag drawn as 10 marble circles with the 4 red ones circled, AND the probability placed on a 0%-100% number line - 40% sits between \"half as likely as not\" territory and impossible, closer to 50% than to 0%. Say it plainly: the bottom number is ALWAYS the total number of possible outcomes - never just \"the other group.\"",
  selfExplanation: {
    prompt: "In P(red) = 4/10, what does the 10 stand for?",
    choices: [
      "All the marbles in the bag - every outcome that could happen",
      "The green marbles only",
      "Every marble except the one you draw",
    ],
    answer: "All the marbles in the bag - every outcome that could happen",
  },
  paired:
    "A spinner has 10 equal sections; 3 are yellow. What is P(yellow) as a fraction and a percent? -> 3/10 = 30%",
  faded:
    "\"Rolling a six-sided die: P(rolling an even number) = 3/6 = 1/2 = ___ %.\" -> 50%",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "4/10", parts: 10, shaded: 4, tone: "a" }, { label: "6/10", parts: 10, shaded: 6, tone: "b" }],
      caption:
      "The bag as two bars of 10 equal parts — every marble is one part. Red fills 4 parts: 4/10 = 2/5 = 40%. Green fills 6 parts: 6/10 = 3/5 = 60%. The two shares complete the whole bar: 40% + 60% = 100%.",
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      sectors: [{ angle: 36, tone: "a", label: "yellow" }, { angle: 36, tone: "a" }, { angle: 36, tone: "a" }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }],
      caption:
      "The spinner: 10 equal sections, and the 3 yellow sections are shaded. P(yellow) is the yellow share of all 10 sections — write it as a fraction, then as a percent.",
    } satisfies VisualSpec,
  },
};

export const G7U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bag holds 2 red pens and 8 blue pens. A pen is drawn at random. Express P(blue) as a percent.",
    answer: "80%", accept: ["8/10", "0.8", "80"],
    visual: {
      kind: "fraction",
      bars: [{ label: "8/10", parts: 10, shaded: 8, tone: "a" }],
      caption:
      "The pens as one bar of 10 equal parts: 8 parts are the blue pens, out of all 10 pens in the bag. The bottom number is the total — now turn the blue share into a percent.",
    },
    hints: [
      "Name the event, then count: favourable outcomes on top, total outcomes on the bottom.",
      "Total pens = 2 + 8 = 10. Blue pens = 8. On the number line, 8 out of 10 sits close to certain.",
      "P(blue) = 8/10 = 80%.",
    ],
    wrongFeedback:
      "Count favourable over total: 8 blue pens out of 2 + 8 = 10 pens in total. P(blue) = 8/10 = 80%.",
  },
  {
    n: 2, type: "short",
    question: "Express P(rolling a 3) on a six-sided die as a fraction.",
    answer: "1/6",
    visual: {
      kind: "fraction",
      bars: [{ label: "1/6", parts: 6, shaded: 1, tone: "a" }],
      caption:
      "A six-sided die as a bar of 6 equal parts — one part per face. Exactly 1 part is the face showing 3; the other 5 parts are the remaining faces.",
    },
    hints: [
      "How many faces are favourable, and how many faces are there in total?",
      "The favourable faces: just the 3 - one face. Total faces: 6.",
      "P(3) = 1/6.",
    ],
    wrongFeedback:
      "Only one face is favourable - the 3 - out of 6 faces in total: P(3) = 1/6.",
  },
  {
    n: 3, type: "mc",
    question: "Which percent is the same probability as 3/5?",
    choices: ["35%", "60%", "30%", "53%"], answer: "60%",
    visual: {
      kind: "fraction",
      bars: [{ label: "3/5", parts: 5, shaded: 3, tone: "a" }],
      caption:
      "The probability 3/5 as a bar: 3 shaded parts out of 5 equal parts. A percent is the same share out of 100 — scale this bar up to hundredths.",
    },
    hints: [
      "Convert 3/5 to a fraction out of 100.",
      "3/5 = 6/10 = 60/100.",
      "3/5 = 60%.",
    ],
    wrongFeedback:
      "Convert to hundredths: 3/5 = 6/10 = 60/100 = 60%.",
  },
  {
    n: 4, type: "short",
    question: "A spinner has 8 equal sections; 2 are green. Express P(green) as a fraction in lowest terms and as a percent.",
    answer: "1/4, 25%", accept: ["1/4; 25%", "1/4, 25%"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 45, tone: "a", label: "green" }, { angle: 45, tone: "a" }, { angle: 45 }, { angle: 45 }, { angle: 45 }, { angle: 45 }, { angle: 45 }, { angle: 45 }],
      caption:
      "The spinner: 8 equal sections, and the 2 green sections are shaded. P(green) is the green share of all 8 sections — simplify the fraction, then convert it to a percent.",
    },
    hints: [
      "Favourable sections over total sections, then simplify, then convert.",
      "2 favourable out of 8 total: 2/8. Both numbers divide by 2.",
      "2/8 = 1/4, and 1/4 = 25%.",
    ],
    wrongFeedback:
      "Favourable over total: 2/8. Simplify by dividing top and bottom by 2: 1/4, and 1/4 = 25%. Both forms are required - the fraction alone is half the answer.",
  },
  {
    n: 5, type: "short",
    question: "A teacher puts the names of 20 students in a hat. Seven of the students are girls. A name is drawn at random. Express P(girl) as a percent.",
    answer: "35%", accept: ["7/20", "0.35", "35"],
    visual: {
      kind: "fraction",
      bars: [{ label: "7/20", parts: 20, shaded: 7, tone: "a" }],
      caption:
      "The hat as a bar of 20 equal parts — one part per student's name. The 7 shaded parts are the girls' names, out of all 20 names. Scale 7/20 up to a denominator of 100 for the percent.",
    },
    hints: [
      "Favourable names over total names - then make the denominator 100.",
      "7 favourable out of 20 total: 7/20. Multiply top and bottom by 5 to get hundredths.",
      "7/20 = 35/100 = 35%.",
    ],
    wrongFeedback:
      "Favourable over total: 7/20. Scale to hundredths (multiply top and bottom by 5): 35/100 = 35%.",
  },
  {
    n: 6, type: "mc",
    question: "A probability of 90% written as a fraction in lowest terms is:",
    choices: ["9/100", "9/10", "90/10", "1/9"], answer: "9/10",
    hints: [
      "Start with the percent over 100, then simplify.",
      "90% = 90/100. Divide top and bottom by 10.",
      "90/100 = 9/10.",
    ],
    wrongFeedback:
      "Write the percent over 100 and simplify: 90% = 90/100 = 9/10.",
  },
  {
    n: 7, type: "short",
    question: "A coin is flipped once. Express P(heads) as a ratio, a fraction and a percent.",
    answer: "1 : 2; 1/2; 50%", accept: ["1:2, 1/2, 50%", "1 : 2, 1/2, 50%"],
    visual: {
      kind: "fraction",
      bars: [{ label: "1/2", parts: 2, shaded: 1, tone: "a" }],
      caption:
      "One coin flip as a bar of 2 equal parts: 1 part is heads, out of 2 possible outcomes. That single share must be written three ways — ratio, fraction and percent — and all three must agree.",
    },
    hints: [
      "Favourable outcomes: 1 (heads). Total outcomes: 2 (heads, tails). Write that share three ways.",
      "Fraction: 1/2. Ratio: favourable to total. Percent: 1/2 is half of 100%.",
      "1 : 2, 1/2, 50%.",
    ],
    wrongFeedback:
      "1 : 2, 1/2 and 50% are the same probability in three spellings. If your three forms disagree, one of the conversions is wrong - find it.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah says: \"A bag has 3 red marbles and 7 blue marbles, so P(red) = 3/7, about 43%.\" Find Noah's mistake and give the correct probability as a percent.",
    answer: "30%", accept: ["3/10 = 30%", "3/10", "30"],
    visual: {
      kind: "fraction",
      bars: [{ label: "3/10", parts: 10, shaded: 3, tone: "a" }],
      caption:
      "Noah's bag drawn whole: 3 red marbles shaded out of 10 marbles in total — the bar's whole length is every marble in the bag, red and blue together. Compare Noah's denominator with the bar's 10 parts.",
    },
    hints: [
      "The bottom of a probability fraction is the total number of outcomes. Did Noah use the total?",
      "Count everything in the bag: 3 red + 7 blue = 10 marbles. Noah's 7 counts only the blue ones.",
      "P(red) = 3/10 = 30%, not 3/7.",
    ],
    wrongFeedback:
      "The bottom number is the TOTAL number of outcomes, not the other group. Count everything that could happen: 3 red + 7 blue = 10 outcomes, so P(red) = 3/10.",
  },
  {
    n: 9, type: "short",
    question: "The forecast says there is a 30% chance of rain tomorrow. Express this probability as a fraction in lowest terms and as a ratio.",
    answer: "3/10; 3 : 10", accept: ["3/10, 3:10", "3/10; 3:10"],
    hints: [
      "A percent is a share out of 100 - write it, then simplify.",
      "30% = 30/100; divide top and bottom by 10.",
      "30/100 = 3/10, and as a ratio of favourable to total: 3 : 10.",
    ],
    wrongFeedback:
      "A percent is a share out of 100: 30% = 30/100. Simplify by 10: 3/10, and as favourable to total, 3 : 10.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - all three forms",
    question:
      "A box holds 20 pens: 12 black, 5 blue and 3 red. A pen is drawn at random. Express P(blue) as a ratio, a fraction in lowest terms, and a percent.",
    answer: "1 : 4; 1/4; 25%", accept: ["1:4, 1/4, 25%", "5 : 20; 1/4; 25%", "5:20, 5/20, 25%", "1: 4, 1/4, 25%"],
    visual: {
      kind: "fraction",
      bars: [{ label: "5/20", parts: 20, shaded: 5, tone: "a" }],
      caption:
      "The box as a bar of 20 equal parts — one part per pen. The 5 shaded parts are the blue pens; the 15 unshaded parts are all the other pens (12 black and 3 red). P(blue) is the shaded share of the whole bar, in all three forms.",
    },
    hints: [
      "Before writing any form: what is favourable, and what is the total?",
      "Favourable = 5 blue. Total = 12 + 5 + 3 = 20. Fraction: 5/20, which divides by 5.",
      "Ratio 5 : 20 = 1 : 4; fraction 5/20 = 1/4; percent 25%. All three forms say the same thing: 1 in every 4.",
    ],
    wrongFeedback:
      "In this course the ratio form is favourable to TOTAL: 5 favourable out of 20 total is 5 : 20. Count the total before you write the ratio.",
  },
];

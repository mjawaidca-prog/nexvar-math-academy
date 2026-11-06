// Lesson G5U04 L5 - transcribed from curriculum/content/G5U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U04L5_GOAL =
  "I can estimate a product or quotient by rounding to friendly numbers, and use the estimate to judge whether a calculated answer is reasonable.";

export const G5U04L5_VOCAB = [
  { term: "Estimate", def: "a careful guess at an answer, made by rounding the numbers first. An estimate is close, not exact." },
  { term: "Round", def: "replace a number with a nearby friendly number: 487 rounds to 500, 32 rounds to 30." },
  { term: "Compatible numbers", def: "numbers that are easy to divide mentally because they fit together: for / 8, 720 is compatible because 72 / 8 = 9." },
  { term: "Reasonable", def: "an answer is reasonable if it lands near the estimate. An answer ten times too big is not reasonable, even if the arithmetic \"worked.\"" },
];

export const G5U04L5_TEACHING = {
  workedExample:
    "Estimate 487 x 32. Step 1: Round each factor to a friendly number: 487 -> 500; 32 -> 30. Step 2: Multiply the friendly numbers: 500 x 30 = 15,000. Step 3: That is the estimate. The exact product (15,584, if you compute it) lands close to 15,000 - the estimate did its job: it tells you the answer's size before you compute. Say it plainly: an estimate is a fence, not a target. An answer of 1,558 or 155,840 for 487 x 32 would crash through the fence and expose a place-value slip immediately.",
  selfExplanation: {
    prompt: "Why round BOTH factors instead of just one?",
    choices: [
      "Rounding both gives a multiplication you can do mentally, and the size of the answer is what you are checking",
      "Because the rules say every number must be rounded",
      "Because rounding one factor up and one down cancels the error exactly",
    ],
    answer: "Rounding both gives a multiplication you can do mentally, and the size of the answer is what you are checking",
  },
  paired: "Estimate 213 x 47. -> 200 x 50 = 10,000 (exact: 10,011).",
  faded:
    "\"Estimate 618 x 52: round to ___ x ___ = ___\" -> 600 x 50 = 30,000 (exact: 32,136)",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 400,
      max: 500,
      step: 50,
      points: [{ value: 487, label: "487" }, { value: 450, label: "halfway: 450", tone: "attention" }],
      bracket: { from: 400, to: 500, label: "neighbours: 400 and 500" },
      caption:
        "487 × 32 estimated: 487 sits near the top of its hundred, so it rounds to 500; 32 rounds to 30. The estimate is 500 × 30 = 15,000 — a fence, not a target: the exact 15,584 lands close, while 1,558 or 155,840 would crash through it.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 200,
      max: 300,
      step: 50,
      points: [{ value: 213, label: "213" }, { value: 250, label: "halfway: 250", tone: "attention" }],
      bracket: { from: 200, to: 300, label: "neighbours: 200 and 300" },
      caption:
        "213 rounds down to 200, and 47 rounds up to 50: the estimate for 213 × 47 is 200 × 50 = 10,000 (exact: 10,011).",
    } satisfies VisualSpec,
  },
};

export const G5U04L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate 62 x 48. State the two rounded factors you used.",
    answer: "About 3,000", accept: ["3,000", "About 3,000 (60 x 50; exact 2,976)"],
    visual: {
      kind: "numberLine",
      min: 40,
      max: 50,
      step: 5,
      points: [{ value: 48, label: "48" }, { value: 45, label: "halfway: 45", tone: "attention" }],
      bracket: { from: 40, to: 50, label: "neighbours: 40 and 50" },
      caption:
        "48 between its tens neighbours, past halfway. Round it to one friendly digit, round 62 the same way, multiply, and state the two rounded factors you used.",
    },
    hints: [
      "Round each factor to one friendly digit.",
      "62 -> 60 and 48 -> 50: now the problem is 6 x 5 with zeros.",
      "6 x 5 = 30, attach two zeros total - the estimate is in the thousands.",
    ],
    wrongFeedback:
      "Round each factor to ONE friendly digit: 62 -> 60, 48 -> 50. Then the multiplication is a basic fact with zeros attached.",
  },
  {
    n: 2, type: "short",
    question: "Estimate 391 x 24 by rounding only the 3-digit factor. State your rounded factor.",
    answer: "About 9,600", accept: ["9,600", "About 9,600 (400 x 24; exact 9,384)"],
    visual: {
      kind: "numberLine",
      min: 300,
      max: 400,
      step: 50,
      points: [{ value: 391, label: "391" }, { value: 350, label: "halfway: 350", tone: "attention" }],
      bracket: { from: 300, to: 400, label: "neighbours: 300 and 400" },
      caption:
        "Only the 3-digit factor is rounded here: 391 sits near the top of its hundred. Round it, keep 24 exact, and multiply.",
    },
    hints: [
      "Which factor gets rounded, and to what place?",
      "391 -> 400. Now compute 4 x 24 and place the zeros.",
      "4 x 24 = 96; with the two zeros from 400, the estimate is 96 hundreds.",
    ],
    wrongFeedback:
      "Round 391 to the nearest hundred: 400. Keep 24 as it is and multiply: 4 x 24 = 96, then attach the two zeros.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the best estimate for 518 x 6?",
    choices: ["300", "3,000", "30,000", "312"], answer: "3,000",
    visual: {
      kind: "numberLine",
      min: 500,
      max: 600,
      step: 50,
      points: [{ value: 518, label: "518" }, { value: 550, label: "halfway: 550", tone: "attention" }],
      bracket: { from: 500, to: 600, label: "neighbours: 500 and 600" },
      caption:
        "518 between its hundreds neighbours. Round it first — then 5 × 6 with the zeros counted carefully decides which choice is even the right size.",
    },
    hints: [
      "Round 518 first.",
      "500 x 6: do 5 x 6, then count the zeros in 500.",
      "30 with two zeros attached lands in the thousands - one option matches.",
    ],
    wrongFeedback:
      "Round 518 to 500, then 500 x 6. Count the zeros carefully: 5 x 6 = 30, with two zeros from the 500 - the result is in the thousands, not the hundreds or ten-thousands.",
  },
  {
    n: 4, type: "short",
    question: "Estimate 845 / 4 using a compatible number. State the number you chose.",
    answer: "About 210", accept: ["210", "About 210 (840 / 4; exact 211 r 1)"],
    visual: {
      kind: "numberLine",
      min: 800,
      max: 880,
      step: 20,
      points: [{ value: 845, label: "845" }, { value: 840, label: "840", tone: "a" }],
      bracket: { from: 840, to: 845, label: "the slide: ?" },
      caption:
        "845, and just below it a number 4 divides cleanly: 840, because 84 ÷ 4 = 21. Slide to the compatible number, divide THAT, and state the number you chose.",
    },
    hints: [
      "What makes a number \"compatible\" with 4?",
      "Check 840: is 84 divisible by 4?",
      "84 / 4 = 21, so 840 / 4 = 210 - that is your estimate.",
    ],
    wrongFeedback:
      "Don't divide 845 - slide to a nearby multiple of 4. 84 is divisible by 4 (84 / 4 = 21), so 840 is your compatible number.",
  },
  {
    n: 5, type: "short",
    question: "A school orders 28 boxes of pencils with 195 pencils in each box. About how many pencils is that? Give an estimate, not the exact count.",
    answer: "About 6,000 pencils", accept: ["About 6,000", "6,000 pencils (30 x 200; exact 5,460)"],
    visual: {
      kind: "numberLine",
      min: 100,
      max: 200,
      step: 50,
      points: [{ value: 195, label: "195 pencils" }, { value: 150, label: "halfway: 150", tone: "attention" }],
      bracket: { from: 100, to: 200, label: "neighbours: 100 and 200" },
      caption:
        "195 sits near the top of its hundred, and 28 rounds to 30. 'About' in the question means the estimate IS the answer — round both factors and multiply.",
    },
    hints: [
      "The word \"about\" tells you the answer type. Round both factors.",
      "28 -> 30; 195 -> 200. Multiply 3 x 2 and attach all the zeros.",
      "30 x 200 = 6,000 - that is the estimate, stated as \"about.\"",
    ],
    wrongFeedback:
      "Round both numbers: 28 -> 30 and 195 -> 200. Multiply 3 x 2 and attach the zeros: 30 x 200. 'About' in the question means an estimate is the answer.",
  },
  {
    n: 6, type: "short",
    question: "Estimate 673 / 8 using a compatible number. State the number you chose.",
    answer: "About 84 or 85", accept: ["About 84", "About 85", "About 84 or 85 (672 / 8 = 84, or 680 / 8 = 85; exact 84 r 1)"],
    visual: {
      kind: "numberLine",
      min: 640,
      max: 720,
      step: 20,
      points: [
        { value: 673, label: "673" },
        { value: 672, label: "672 = 8 × 84", tone: "a" },
        { value: 680, label: "680 = 8 × 85", tone: "b" },
      ],
      caption:
        "673 flanked by two multiples of 8 — one just below, one just above, and both divide cleanly. Pick either neighbour, divide it by 8, and state your estimate as 'about.'",
    },
    hints: [
      "List multiples of 8 near 673.",
      "672 = 8 x 84 sits just below 673; 680 = 8 x 85 sits just above. Both divide cleanly.",
      "Pick one, divide it, and state the estimate as \"about 84\" or \"about 85.\"",
    ],
    wrongFeedback:
      "Find a multiple of 8 near 673 and divide THAT: 672 = 8 x 84 and 680 = 8 x 85 are both compatible. Either estimate is right - what matters is that you chose a number 8 divides exactly.",
  },
  {
    n: 7, type: "short",
    question: "Sam calculates 214 x 39 = 8,346. Use an estimate to decide: is Sam's answer reasonable? Show your estimate.",
    answer: "Yes - reasonable", accept: ["Yes - estimate 200 x 40 = 8,000, and 8,346 is close to 8,000. (Sam's answer is in fact exact.)", "Yes"],
    visual: {
      kind: "numberLine",
      min: 200,
      max: 300,
      step: 50,
      points: [{ value: 214, label: "214" }, { value: 250, label: "halfway: 250", tone: "attention" }],
      bracket: { from: 200, to: 300, label: "neighbours: 200 and 300" },
      caption:
        "Build your estimate before judging Sam's: 214 rounds to the lower neighbour, and 39 rounds to 40. Multiply, then hold Sam's 8,346 next to your estimate — near it, or ten times off?",
    },
    hints: [
      "Ignore Sam's answer; build your own estimate.",
      "214 -> 200, 39 -> 40. Multiply.",
      "Estimate 8,000; Sam's 8,346 is near it, so it is reasonable.",
    ],
    wrongFeedback:
      "Estimate FIRST, without looking at Sam's digits: 214 -> 200 and 39 -> 40. Compare sizes: is 8,346 near your estimate, or is it ten times off?",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai estimates 497 x 21 by rounding to 500 x 20, and writes \"= 1,000.\" Find Kai's slip and give the correct estimate.",
    answer: "About 10,000", accept: ["The rounding is fine; the mental multiplication is not: 500 x 20 = 10,000, not 1,000 - Kai dropped a zero. Correct estimate: about 10,000 (exact product 10,437).", "10,000"],
    hints: [
      "Kai's rounding is allowed. Test only his final multiplication: 500 x 20.",
      "Compute 5 x 2 = 10, then count ALL the zeros: two in 500, one in 20.",
      "Three zeros must appear: the estimate is 10,000.",
    ],
    wrongFeedback:
      "Check Kai's last step on its own: 500 x 20. Count it out: 5 x 2 = 10, and there are three zeros in total across the two factors. Where must they all go?",
  },
  {
    n: 9, type: "short",
    question: "A project lasts 1,460 days. About how many weeks is that? Use a compatible number to estimate.",
    answer: "About 200 weeks", accept: ["About 200", "About 200 weeks (1,400 / 7; exact about 208.6)"],
    visual: {
      kind: "numberLine",
      min: 1400,
      max: 1500,
      step: 50,
      points: [{ value: 1460, label: "1,460 days" }, { value: 1400, label: "1,400", tone: "a" }],
      bracket: { from: 1400, to: 1460, label: "the slide: ?" },
      caption:
        "Days become weeks by dividing by 7. Slide 1,460 down to 1,400 — a number 7 divides cleanly, because 14 ÷ 7 = 2 — and divide that instead.",
    },
    hints: [
      "Which operation turns days into weeks, and which divisor?",
      "Slide 1,460 down to 1,400: 14 / 7 is a known fact.",
      "1,400 / 7 = 200 - the estimate is about 200 weeks.",
    ],
    wrongFeedback:
      "Days / 7 = weeks. Slide 1,460 to a number 7 divides cleanly: 14 / 7 = 2, so 1,400 / 7 is a one-fact division.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A stadium stand has 48 rows of 213 seats. (a) Estimate the number of seats. (b) A report claims the stand holds 102,240 people. Use your estimate to decide whether the claim can be right.",
    answer: "(a) About 10,000 seats (b) No", accept: ["(a) About 10,000 seats (50 x 200; exact 10,224). (b) No - 102,240 is about ten times the estimate; the claim must be wrong (a place-value slip).", "About 10,000; no"],
    visual: {
      kind: "numberLine",
      min: 200,
      max: 300,
      step: 50,
      points: [{ value: 213, label: "213 seats" }, { value: 250, label: "halfway: 250", tone: "attention" }],
      bracket: { from: 200, to: 300, label: "neighbours: 200 and 300" },
      caption:
        "One row of the stand: 213 seats, rounding to its lower neighbour; 48 rows round to 50. Multiply for part (a)'s estimate — then hold the report's 102,240 against it for part (b): is the claim even the same size?",
    },
    hints: [
      "Round 48 and 213 to one friendly digit each.",
      "50 x 200: 5 x 2 = 10 with three zeros.",
      "Estimate is about 10,000; the claim 102,240 is roughly 10x bigger, so it fails the reasonableness test.",
    ],
    wrongFeedback:
      "Estimate with 50 x 200 first - one fact, three zeros. Then hold the claim next to your estimate: are they even the same size? A claim ten times bigger cannot be saved by rounding.",
  },
];

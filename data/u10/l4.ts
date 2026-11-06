// Lesson U10 L4 - transcribed from curriculum/content/U10-L4-predicting-likelihood.md
import type { PracticeItem } from "../u04";
import type { U10LessonData } from "./index";

export const U10L4_GOAL =
  "I can use a relative frequency from past trials to predict about how many times an outcome will happen in a future set of trials - and I know a prediction is an estimate, not a promise.";

export const U10L4_VOCAB = [
  { term: "Predict", def: "to use past results to say what will probably happen next." },
  { term: "Estimate", def: "a sensible answer that is close but not exact; predictions from relative frequency are estimates." },
  { term: "Expected count", def: "the predicted number of times an outcome will happen in a future set of trials: relative frequency x future trials." },
  { term: "Likely / unlikely", def: "words comparing chances: an outcome with a bigger relative frequency is more likely; one close to 0 is unlikely." },
];

export const U10L4_TEACHING: U10LessonData["teaching"] = {
  workedExample:
    "In practice, Ana made 18 of her 24 free throws. Step 1: Find her relative frequency: 18/24 = 3/4 (or 75%). Step 2: To predict her next 20 shots, take that share of 20: 3/4 x 20 = 15. Step 3: Say it honestly: she will make about 15 of the next 20. The relative frequency describes the share, and the share is applied to the new number of trials.",
  selfExplanation: {
    prompt: "We multiply the relative frequency by the future trials because...",
    choices: [
      "The relative frequency is the share of trials that succeed, so the same share of the new trials is the expected count",
      "Multiplying always gives the exact future result",
      "Because the future trials are added to the relative frequency",
    ],
    answer: "The relative frequency is the share of trials that succeed, so the same share of the new trials is the expected count",
  },
  paired: "A spinner landed on the star sector 30 times in 50 spins. Predict the number of star landings in the next 100 spins. -> Relative frequency 30/50 = 3/5; 3/5 x 100 = 60, so about 60 star landings",
  faded:
    "\"Relative frequency = 1/4. In 80 future trials, the expected count is 1/4 x 80 = ___.\" -> 20",
  visuals: {
      workedExample: {"kind": "fraction", "bars": [{"label": "18/24", "parts": 24, "shaded": 18, "tone": "a"}], "caption": "Ana's practice share as a bar: 18 of 24 equal parts shaded. The worked example simplifies the share first — 18/24 = 3/4 — and then takes that share of the NEW number of trials: 3/4 of 20 = 15, so about 15 makes in the next 20. Say 'about': the share is applied, but the future is an estimate, not a promise."},
      paired: {"kind": "array", "layout": "grid", "rows": 5, "cols": 10, "cell": "tile", "filledCells": 30, "caption": "The star's share on a 50-grid: 30 of 50 squares filled (30 star landings in 50 spins). The paired prediction simplifies the share (30/50 = 3/5) and applies it to the next 100 spins: 3/5 × 100 = 60 — about 60 star landings."},
  },
};

export const U10L4_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "fraction", "bars": [{"label": "2/5", "parts": 5, "shaded": 2, "tone": "a"}], "caption": "The given share as a bar: 2 of 5 equal parts shaded. An expected count is this share OF the future trials — multiply the relative frequency by the 50 future trials, and say 'about': a prediction is an estimate, not a promise."},
    n: 1, type: "short",
    question: "An outcome's relative frequency is 2/5. Predict how many times it will happen in the next 50 trials.",
    answer: "About 20", accept: ["20", "About 20 times"],
    hints: [
      "What two numbers do you combine to get an expected count?",
      "Expected count = relative frequency x future trials: 2/5 x 50.",
      "2/5 of 50 = 20 - and say \"about\", because it is an estimate.",
    ],
    wrongFeedback:
      "Expected count = relative frequency x future trials: 2/5 x 50 = 20.",
  },
  {
    visual: {"kind": "array", "layout": "grid", "rows": 5, "cols": 8, "cell": "tile", "filledCells": 10, "caption": "Sector A's share on a grid: 10 of 40 squares filled (10 landings in 40 spins). First turn the grid's share into its simplest fraction, then apply that share to the next 100 spins. Two steps — simplify, then scale — and the answer is 'about', never exact."},
    n: 2, type: "short",
    question: "In 40 spins, a spinner landed on sector A 10 times. Predict how many times it will land on sector A in the next 100 spins.",
    answer: "About 25", accept: ["25", "About 25 times"],
    hints: [
      "First find the relative frequency from the spins you already have.",
      "10/40 = 1/4. Apply that share to the new total: 1/4 x 100.",
      "About 25 times.",
    ],
    wrongFeedback:
      "First the relative frequency: 10/40 = 1/4. Then 1/4 x 100 = about 25 landings in the next 100 spins.",
  },
  {
    n: 3, type: "mc",
    question: "An outcome's relative frequency is 0.1. In the next 200 trials, the expected count is about:",
    choices: ["10", "20", "100", "200"],
    answer: "20",
    hints: [
      "0.1 is what share - one tenth. One tenth of 200 is...?",
      "Expected count = 0.1 x 200.",
      "20.",
    ],
    wrongFeedback:
      "0.1 of the next 200 trials: 0.1 x 200 = 20. Multiply the share by the new number of trials.",
  },
  {
    visual: {"kind": "array", "layout": "grid", "rows": 4, "cols": 7, "cell": "tile", "filledCells": 21, "caption": "The shooter's past share on a grid: 21 of 28 squares filled (21 makes in 28 shots). Simplify the share first — it reduces to quarters — then take that share of the next 16 shots for the expected count. About, not exactly."},
    n: 4, type: "short",
    question: "A free-throw shooter made 21 of his last 28 shots. Predict how many he will make in his next 16 shots.",
    answer: "About 12", accept: ["12", "About 12 makes"],
    hints: [
      "Find his relative frequency first, in simplest form.",
      "21/28 = 3/4. Take 3/4 of the new number of shots: 3/4 x 16.",
      "About 12 makes.",
    ],
    wrongFeedback:
      "His relative frequency is 21/28 = 3/4; 3/4 of the next 16 shots is 12.",
  },
  {
    visual: {"kind": "fraction", "bars": [{"label": "6/20", "parts": 20, "shaded": 6, "tone": "a"}], "caption": "The town's rainy share as a bar: 6 of 20 equal parts shaded. Simplify the share (it reduces to tenths), then apply it to the next 30 days: the expected count is that share OF 30. Rain does not take orders — the honest word is 'about'."},
    n: 5, type: "short",
    question: "It rained on 6 of the last 20 days in a town. Using that relative frequency, predict about how many rainy days there will be in the next 30 days.",
    answer: "About 9", accept: ["9", "About 9 rainy days"],
    hints: [
      "What share of days were rainy? Simplify it.",
      "6/20 = 3/10. Apply the share to 30 days: 3/10 x 30.",
      "About 9 days.",
    ],
    wrongFeedback:
      "Rain's relative frequency is 6/20 = 3/10; 3/10 of 30 days is about 9 rainy days.",
  },
  {
    n: 6, type: "short",
    question: "Which is more likely: outcome X, with relative frequency 12/25, or outcome Y, with relative frequency 9/20? Show both as percents to decide.",
    answer: "Outcome X (48% vs 45%)", accept: ["X is more likely: 48% vs 45%", "X; 48% > 45%"],
    hints: [
      "The denominators differ - how can you put both shares on the same scale?",
      "Rewrite both out of 100: 12/25 (x4) and 9/20 (x5).",
      "48% vs 45% - X is more likely.",
    ],
    wrongFeedback:
      "Raw counts against different totals are not a fair comparison - the two relative frequencies were counted out of different totals (25 and 20), so compare them as percents instead: 48% vs 45%.",
  },
  {
    n: 7, type: "mc",
    question: "A prediction made from a relative frequency is:",
    choices: [
      "A guarantee of exactly what will happen",
      "An estimate that can be wrong",
      "Always exact",
      "Impossible to make",
    ],
    answer: "An estimate that can be wrong",
    hints: [
      "If a player's relative frequency is 3/4, must she make exactly 15 of the next 20 - or about 15?",
      "Real trials vary; the relative frequency only gives the expected share.",
      "It is an estimate.",
    ],
    wrongFeedback:
      "A prediction from relative frequency is an estimate - the next trials can land above or below it. It is never a promise of the exact count.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam's spinner landed on green 3 times in 10 spins. Sam says: \"In the next 10 spins it will land on green exactly 3 times, for sure.\" Find the mistake in Sam's claim.",
    answer: "It is an estimate: about 3 times, not exactly 3 for sure", accept: ["About 3 times, not exactly", "Sam made it a guarantee; a prediction is only an estimate", "The honest claim is \"about 3 times\""],
    hints: [
      "Which word in Sam's claim is too strong?",
      "A relative frequency describes what happened before and what to expect - it cannot control the next spins.",
      "The honest claim is \"about 3 times\", not \"exactly 3, for sure\".",
    ],
    wrongFeedback:
      "A relative frequency can only say 'about'. The next set of trials is a new experiment - it may land a little above or below the expected count.",
  },
  {
    visual: {"kind": "array", "layout": "grid", "rows": 6, "cols": 10, "cell": "tile", "filledCells": 15, "caption": "The striped counter's share on a grid: 15 of 60 squares filled (15 striped in 60 draws). Simplify the share — it reduces to a quarter — then apply it to the NEW total: a quarter of 200 draws, not another 15. The original count (15) belongs to the original 60 draws only."},
    n: 9, type: "short",
    question: "In 60 draws from a bag (counter replaced each time), a striped counter came out 15 times. Predict how many striped counters will come out in the next 200 draws.",
    answer: "About 50", accept: ["50", "About 50 striped counters"],
    hints: [
      "Find the relative frequency from the 60 draws, in simplest form.",
      "15/60 = 1/4. One quarter of the new total: 1/4 x 200.",
      "About 50 striped counters.",
    ],
    wrongFeedback:
      "The bag gave 15 striped in 60 draws - that is a share of 1/4, not a promise of 15 every time. The next set has 200 draws, so the expected count is 1/4 of 200 = about 50.",
  },
  {
    visual: {"kind": "array", "layout": "grid", "rows": 5, "cols": 8, "cell": "tile", "filledCells": 8, "caption": "The hockey player's scoring share on a grid: 8 of 40 squares filled. Part (a) converts this share to a percent — simplify first (it reduces to fifths, and fifths read straight into hundredths). Part (b) applies the SAME share to her next 25 shots. One share, two uses: convert it, then predict with it — 'about', as always."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - full prediction: convert, then predict",
    question: "A hockey player has scored on 8 of her 40 shots this season. a) Write her scoring relative frequency as a percent. b) Predict how many goals she will score in her next 25 shots.",
    answer: "20%; about 5 goals", accept: ["20%; 5", "a) 20% b) about 5", "20%; about 5"],
    hints: [
      "For part (a), simplify the fraction first - fifths are easy to read as percents.",
      "8/40 = 1/5 = 20/100 = 20%. For part (b), apply the same share to 25 shots.",
      "1/5 x 25 = 5, so about 5 goals.",
    ],
    wrongFeedback:
      "Her scoring relative frequency is 8/40 = 1/5 = 20%. Predicted goals: 1/5 of 25 shots = about 5. Both parts use the same share - first as a percent, then as a multiplier.",
  },
];

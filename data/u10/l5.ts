// Lesson U10 L5 - transcribed from curriculum/content/U10-L5-sample-size.md
import type { PracticeItem } from "../u04";
import type { U10LessonData } from "./index";

export const U10L5_GOAL =
  "I can explain why a relative frequency from many trials is a better estimate of the true likelihood than one from few trials, and I can choose which of two estimates to trust - and use the better one to predict.";

export const U10L5_VOCAB = [
  { term: "Sample size", def: "the number of trials in an experiment or survey: 10 spins is a small sample; 1,000 spins is a large one." },
  { term: "Long run", def: "what happens over very many trials: \"in the long run\" means after hundreds or thousands of tries." },
  { term: "Reliable", def: "an estimate is reliable when you can trust it to be close to the truth." },
  { term: "Settle", def: "as trials add up, a relative frequency stops bouncing around and settles near one value - the true likelihood." },
];

export const U10L5_TEACHING: U10LessonData["teaching"] = {
  workedExample:
    "A fair coin's likelihood of heads is 1/2. A class recorded tosses in growing batches: after 4 tosses, heads came up 3 times - relative frequency 3/4 = 75%. After 100 tosses, heads came up 54 times - 54/100 = 54%. After 1,000 tosses, heads came up 498 times - 498/1000 = 49.8%. Step 1: Compare each with the true likelihood, 50%: the errors are 25 points, then 4 points, then 0.2 points. Step 2: With few trials, luck bounces the relative frequency far from the truth. With many trials, the lucky and unlucky streaks balance out, and the relative frequency settles close to the true likelihood.",
  selfExplanation: {
    prompt: "The 4-toss result of 75% heads happened because...",
    choices: [
      "The coin must be unfair",
      "In very few trials, a short lucky streak can push the relative frequency far from 1/2",
      "Because heads becomes more likely the fewer times the coin is tossed",
    ],
    answer: "In very few trials, a short lucky streak can push the relative frequency far from 1/2",
  },
  paired: "A die is rolled to count 6s (true likelihood 1/6, about 16.7%). After 6 rolls, a 6 came up 3 times (relative frequency 1/2). After 600 rolls, a 6 came up 98 times (about 16.3%). Which relative frequency is the better estimate of 1/6? -> The 600-roll one (16.3% is very close to 16.7%; the 6-roll one is far away)",
  faded:
    "\"As the number of trials grows, the relative frequency usually gets ___ to the true likelihood.\" -> closer",
  visuals: {
      workedExample: {"kind": "graph", "xRange": [0, 1000], "yRange": [0, 100], "xStep": 200, "yStep": 10, "axisLabels": {"x": "tosses", "y": "relative frequency of heads (%)"}, "points": [{"at": [4, 75], "label": "4 tosses: 75%"}, {"at": [100, 54], "label": "100 tosses: 54%"}, {"at": [1000, 49.8], "label": "1,000 tosses: 49.8%"}], "caption": "The class coin's relative frequency of heads at three batch sizes, plotted as separate points — deliberately NOT joined: each point is a separate experiment's final share. Read the settling: 75% after 4 tosses, 54% after 100, 49.8% after 1,000 — the misses from the true 50% shrink (25 points, then 4, then 0.2) as trials add up. With few trials, luck bounces the share far from the truth; with many, the streaks balance out."},
      paired: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 60], "yStep": 10, "bars": [{"label": "6 rolls", "value": 50}, {"label": "600 rolls", "value": 16.3}], "axisLabels": {"y": "relative frequency of a 6 (%)"}, "caption": "The die's two estimates of the same likelihood as bars: 50% from just 6 rolls, about 16.3% from 600 rolls, both neutral. The true likelihood of a 6 is 1/6 ≈ 16.7%. Judge each bar by its DISTANCE from 16.7% — and by the trial count under it: the tall bar came from the tiny sample."},
  },
};

export const U10L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Which of these is the bigger sample size for a spinner experiment: 12 spins or 120 spins?",
    answer: "120 spins", accept: ["120"],
    hints: [
      "Sample size means the number of trials. Which experiment did more trials?",
      "Compare the trial counts directly: 120 is ten times 12.",
      "120 spins is the bigger sample.",
    ],
    wrongFeedback:
      "120 spins is the bigger sample - ten times the trials of 12 spins. Bigger samples give the more trustworthy estimate.",
  },
  {
    n: 2, type: "short",
    question: "A coin was tossed 10 times and landed heads 8 times (relative frequency 80%). The same coin was tossed 1,000 times and landed heads 503 times (50.3%). Which relative frequency is the better estimate of the coin's true likelihood of heads?",
    answer: "The 1,000-toss relative frequency (50.3%)", accept: ["The 1000-toss one (50.3%)", "50.3% - the 1,000-toss estimate", "The 1,000-toss one"],
    hints: [
      "What is a fair coin's true likelihood of heads?",
      "1/2 = 50%. Compare: 80% is 30 points away; 50.3% is 0.3 points away. More trials settle the estimate.",
      "The 1,000-toss estimate, 50.3%, is far closer to the truth.",
    ],
    wrongFeedback:
      "Judge by distance from the truth (50%): the 10-toss result (80%) is 30 points away, the 1,000-toss result (50.3%) only 0.3 points away. More trials settle the estimate closer.",
  },
  {
    n: 3, type: "mc",
    question: "Doing more trials usually makes a relative-frequency estimate:",
    choices: [
      "Always exactly right",
      "Closer to the true likelihood",
      "Less reliable",
      "Completely useless",
    ],
    answer: "Closer to the true likelihood",
    hints: [
      "Think of the coin: 4 tosses gave 75%, 1,000 tosses gave 49.8%. What happened as trials grew?",
      "The estimate settled toward 50% - closer, but even 1,000 tosses did not land exactly on it.",
      "More trials make it closer to the true likelihood.",
    ],
    wrongFeedback:
      "Even 1,000 tosses gave 49.8%, not exactly 50%. More trials make the estimate closer and more reliable - never exact.",
  },
  {
    n: 4, type: "short",
    question: "A spinner's counted likelihood of blue is 1/5 = 20%. Experiment 1: 10 spins, blue landed 5 times (50%). Experiment 2: 500 spins, blue landed 106 times (21.2%). Which experiment's relative frequency is closer to the true likelihood, and why?",
    answer: "Experiment 2 (21.2%)", accept: ["Exp 2 - 21.2%, because 500 spins settle close to 20%", "Experiment 2, because it used many more trials"],
    hints: [
      "Measure the distance of each result from 20%.",
      "50% is 30 points away; 21.2% is 1.2 points away - and the 500-spin experiment is the one with the large sample.",
      "Experiment 2, because more trials give a more reliable estimate.",
    ],
    wrongFeedback:
      "Compare each result with the counted likelihood, 20%: Experiment 1 is 30 points away (50%), Experiment 2 only 1.2 points away (21.2%). The 500-spin experiment is far closer because it has far more trials.",
  },
  {
    n: 5, type: "short",
    question: "A town wants to estimate the percent of households that recycle. One survey asks 6 households; another asks 300 households. Which survey gives the better estimate, and why?",
    answer: "The 300-household survey - a sample of 6 could be all recyclers or none just by luck", accept: ["The 300-household survey - a sample of 6 could be all recyclers or none just by luck"],
    hints: [
      "Picture the 6-household survey happening to pick one unusual street. Could its percent be way off?",
      "Bigger samples smooth out that luck and mirror the whole group better.",
      "The 300-household survey.",
    ],
    wrongFeedback:
      "Six households can easily be unrepresentative - one unusual street could swing the percent wildly. The 300-household survey samples far more of the town, so its estimate is the trustworthy one.",
  },
  {
    n: 6, type: "short",
    question: "For rolling a 6 on a fair die, the true likelihood is 1/6 (about 16.7%). After 12 rolls, a 6 came up 0 times (relative frequency 0%). After 600 rolls, a 6 came up 102 times (17%). Which result matches the true likelihood better?",
    answer: "The 600-roll result (17%)", accept: ["The 600-roll result", "17% - the 600-roll result", "The 600-roll one"],
    hints: [
      "Compare each relative frequency with 16.7%: which is nearer?",
      "0% is about 17 points away - with only 12 rolls, missing every 6 is just a cold streak. 17% is about 0.3 points away.",
      "The 600-roll result.",
    ],
    wrongFeedback:
      "Compare distances from the true 16.7%: 0% is 16.7 points away, while 17% is only 0.3 points away. The 600-roll result, with far more trials, has settled close to the truth.",
  },
  {
    n: 7, type: "mc",
    question: "A coin is tossed only 2 times, and both tosses land heads (relative frequency 100%). The best conclusion is:",
    choices: [
      "This coin always lands heads",
      "2 tosses is far too few to trust - the estimate could be way off",
      "Heads is certain on the next toss",
      "Tails is impossible with this coin",
    ],
    answer: "2 tosses is far too few to trust - the estimate could be way off",
    hints: [
      "How much can you really learn from two tosses? What is the sample size?",
      "Two trials is a tiny sample; two heads in a row happens often with a perfectly fair coin.",
      "The sample is too small to trust.",
    ],
    wrongFeedback:
      "Two tosses prove almost nothing - both heads can happen by luck (it happens 1 time in 4 with a fair coin). Far more trials are needed before trusting the estimate.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A spinner has 4 equal sectors, so the counted likelihood of red is 1/4 (25%). After 8 spins, red landed 4 times (50%). Dev says: \"Red came up 50% of the time, so this spinner must be unfair.\" Find the mistake in Dev's conclusion.",
    answer: "His sample is too small - 8 spins cannot judge fairness", accept: ["The sample is too small", "8 spins is too few; he needs many more trials", "Dev judged fairness from a tiny sample"],
    hints: ["How many trials is Dev's conclusion built on? Is that a big or small sample?", "Recall the coin data: even honest fair-coin experiments show 75% after 4 tosses but 49.8% after 1,000.", "The sample is too small to conclude anything - that is the mistake."],
    wrongFeedback:
      "Eight spins cannot judge a spinner. In a tiny sample, streaks are normal - the class's fair coin showed 75% heads after 4 tosses and 49.8% after 1,000. Judge fairness only after many trials.",
  },
  {
    n: 9, type: "short",
    question: "A spinner's counted likelihood of landing on the star is 1/4. Results: in 20 spins the star landed 9 times (45%); in 400 spins it landed 97 times (24.25%). About what percent would you predict for the star in the long run, and which set of results supports your answer?",
    answer: "About 25% - supported by the 400-spin results", accept: ["25%; the 400-spin set", "About 25%, from the 400-spin results (24.25%)"],
    hints: [
      "Which result is nearer to the counted likelihood of 25%?",
      "24.25% is less than a point away; 45% is 20 points away, on only 20 spins.",
      "About 25%, from the 400-spin data.",
    ],
    wrongFeedback:
      "Trust the bigger sample: the 400-spin result (97/400 = 24.25%) sits close to the counted likelihood of 25%, while the 20-spin 45% is a small-sample streak. About 25% is the supported answer.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - pick the trustworthy estimate, then use it",
    question: "Two estimates of the relative frequency of drawing a red marble: Mia made 10 draws and got 6 red (60%). Chen made 250 draws and got 128 red (51.2%). a) Whose estimate should you trust more, and why? b) Using the better estimate, predict about how many reds to expect in the next 100 draws.",
    answer: "Chen's estimate - 250 draws is much larger; about 51 reds", accept: ["Chen's - 250 draws is much larger; about 51"],
    hints: [
      "Compare the sample sizes first: 10 draws against 250 draws.",
      "Trust the larger sample: Chen's 51.2%. Apply that share to 100 draws.",
      "0.512 x 100 = 51.2, so about 51 reds.",
    ],
    wrongFeedback:
      "Trust is earned by trial count, not by who ran the experiment. 250 honest draws beat 10 honest draws every time, because the luck has had a chance to smooth out.",
  },
];

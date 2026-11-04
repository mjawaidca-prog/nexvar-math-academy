// Lesson U10 L5 - transcribed from curriculum/content/U10-L5-sample-size.md
import type { PracticeItem } from "../u04";

export const U10L5_GOAL =
  "I can explain why a relative frequency from many trials is a better estimate of the true likelihood than one from few trials, and I can choose which of two estimates to trust - and use the better one to predict.";

export const U10L5_VOCAB = [
  { term: "Sample size", def: "the number of trials in an experiment or survey: 10 spins is a small sample; 1,000 spins is a large one." },
  { term: "Long run", def: "what happens over very many trials: \"in the long run\" means after hundreds or thousands of tries." },
  { term: "Reliable", def: "an estimate is reliable when you can trust it to be close to the truth." },
  { term: "Settle", def: "as trials add up, a relative frequency stops bouncing around and settles near one value - the true likelihood." },
];

export const U10L5_TEACHING = {
  workedExample:
    "A fair coin's likelihood of heads is 1/2. A class recorded tosses in growing batches: after 4 tosses, heads came up 3 times - relative frequency 3/4 = 75%. After 100 tosses, heads came up 54 times - 54/100 = 54%. After 1,000 tosses, heads came up 498 times - 498/1000 = 49.8%. Step 1: Compare each with the true likelihood, 50%: the errors are 25 points, then 4 points, then 0.2 points. Step 2: With few trials, luck bounces the relative frequency far from the truth. With many trials, the lucky and unlucky streaks balance out, and the relative frequency settles close to the true likelihood.",
  selfExplanation: {
    prompt: "The 4-toss result of 75% heads happened because...",
    choices: [
      "The coin must be unfair",
      "In very few trials, a short lucky streak can push the relative frequency far from 1/2",
    ],
    answer: "In very few trials, a short lucky streak can push the relative frequency far from 1/2",
  },
  paired: "A die is rolled to count 6s (true likelihood 1/6, about 16.7%). After 6 rolls, a 6 came up 3 times (relative frequency 1/2). After 600 rolls, a 6 came up 98 times (about 16.3%). Which relative frequency is the better estimate of 1/6? -> The 600-roll one (16.3% is very close to 16.7%; the 6-roll one is far away)",
  faded:
    "\"As the number of trials grows, the relative frequency usually gets ___ to the true likelihood.\" -> closer",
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
      "Even 1,000 tosses gave 50.3%, not exactly 50%. More trials make the estimate closer and more reliable - never exact.",
  },
  {
    n: 4, type: "short",
    question: "A spinner's counted likelihood of blue is 1/5 = 20%. Experiment 1: 10 spins, blue landed 5 times (50%). Experiment 2: 500 spins, blue landed 106 times (21.2%). Which experiment's relative frequency is closer to the true likelihood, and why?",
    answer: "Experiment 2 (21.2%)", accept: ["Experiment 2", "Exp 2 - 21.2%, because 500 spins settle close to 20%", "Experiment 2, because it used many more trials"],
    hints: [
      "Measure the distance of each result from 20%.",
      "50% is 30 points away; 21.2% is 1.2 points away - and the 500-spin experiment is the one with the large sample.",
      "Experiment 2, because more trials give a more reliable estimate.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A town wants to estimate the percent of households that recycle. One survey asks 6 households; another asks 300 households. Which survey gives the better estimate, and why?",
    answer: "The 300-household survey", accept: ["The 300 household survey", "The 300-household survey - a sample of 6 could be all recyclers or none just by luck"],
    hints: [
      "Picture the 6-household survey happening to pick one unusual street. Could its percent be way off?",
      "Bigger samples smooth out that luck and mirror the whole group better.",
      "The 300-household survey.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "After tossing a fair coin 4 times and getting 3 heads, Priya says: \"Heads came up 75% of the time, so this coin must be unfair.\" Find the mistake in Priya's conclusion.",
    answer: "Her sample is too small - 4 tosses cannot judge fairness", accept: ["The sample is too small", "4 tosses is too few; she needs many more trials", "Priya judged fairness from a tiny sample"],
    hints: [
      "How many trials is Priya's conclusion built on? Is that a big or small sample?",
      "Recall the class coin data: even honest fair-coin experiments show 75% after 4 tosses but 49.8% after 1,000.",
      "The sample is too small to conclude anything - that is the mistake.",
    ],
    wrongFeedback:
      "Four tosses cannot judge a coin. In a tiny sample, streaks are normal - the class's fair coin showed 75% heads after 4 tosses and 49.8% after 1,000. Judge fairness only after many trials.",
  },
  {
    n: 9, type: "short",
    question: "A spinner's counted likelihood of landing on the star is 1/4. Results: in 20 spins the star landed 9 times (45%); in 400 spins it landed 97 times (24.25%). About what percent would you predict for the star in the long run, and which set of results supports your answer?",
    answer: "About 25% - supported by the 400-spin results", accept: ["About 25%", "25%; the 400-spin set", "About 25%, from the 400-spin results (24.25%)"],
    hints: [
      "Which result is nearer to the counted likelihood of 25%?",
      "24.25% is less than a point away; 45% is 20 points away, on only 20 spins.",
      "About 25%, from the 400-spin data.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - pick the trustworthy estimate, then use it",
    question: "Two estimates of the relative frequency of drawing a red marble: Mia made 10 draws and got 6 red (60%). Chen made 250 draws and got 128 red (51.2%). a) Whose estimate should you trust more, and why? b) Using the better estimate, predict about how many reds to expect in the next 100 draws.",
    answer: "Chen's estimate; about 51 reds", accept: ["Chen; about 51", "Chen's; about 50", "Chen; 51", "Chen's - 250 draws is much larger; about 51"],
    hints: [
      "Compare the sample sizes first: 10 draws against 250 draws.",
      "Trust the larger sample: Chen's 51.2%. Apply that share to 100 draws.",
      "0.512 x 100 = 51.2, so about 51 reds.",
    ],
    wrongFeedback:
      "Trust is earned by trial count, not by who ran the experiment. 250 honest draws beat 10 honest draws every time, because the luck has had a chance to smooth out.",
  },
];

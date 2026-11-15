// Lesson USG7U01 L2 - CCSS 7.SP.A.2 (using a random sample to draw inferences)
import type { PracticeItem } from "../u04";
import type { USG7U01LessonData } from "./index";

export const USG7U01L2_GOAL =
  "I can use data from a random sample to estimate a proportion or total for a whole population, and I know that different random samples give different estimates - that variation is expected.";

export const USG7U01L2_VOCAB = [
  { term: "Inference", def: "a conclusion about a population drawn from sample data - for example, estimating how many of 800 students ride the bus from a sample of 40." },
  { term: "Estimate", def: "an approximate value computed from a sample. An estimate is a reasoned guess, not an exact count." },
  { term: "Proportion", def: "the fraction of a sample (or population) with a feature: 14 out of 40 is the proportion 14/40 = 0.35 = 35%." },
  { term: "Variability of estimates", def: "different random samples from the same population give different estimates. Larger samples usually give estimates closer to the truth." },
];

export const USG7U01L2_TEACHING: USG7U01LessonData["teaching"] = {
  workedExample:
    "A school has 800 students. A random sample of 40 students finds 14 who ride the bus. Step 1 (sample proportion): 14/40 = 0.35 = 35% of the sample rides the bus. Step 2 (scale up to the population): 0.35 x 800 = 280. The inference: about 280 of the 800 students ride the bus. Step 3 (expect variation): a second random sample of 40 finds 17 bus riders: 17/40 = 0.425, giving an estimate of 0.425 x 800 = 340. A third sample finds 15, giving 300. None of these is exact - estimates from random samples vary - but they cluster in a range (here, roughly 280 to 340), and larger samples usually land closer to the true value.",
  selfExplanation: {
    prompt: "Two random samples from the same school give estimates of 280 and 340 bus riders. What does that show?",
    choices: [
      "The second sample must have been biased",
      "Estimates from random samples vary; neither is exact, but both are reasonable guesses",
      "Only a census can ever be used to describe a population of any size at all, so both samples are worthless",
    ],
    answer: "Estimates from random samples vary; neither is exact, but both are reasonable guesses",
  },
  paired:
    "A random sample of 50 of a town's 2,000 households finds 20 with a dog. Estimate how many households in the town have a dog. -> 20/50 = 0.40 = 40%. 0.40 x 2,000 = 800 households.",
  faded:
    "\"In a random sample of 25 students, 10 walk to school. The proportion is 10/25 = ___. For a school of 600 students, the estimated number of walkers is ___.\" -> 0.4 (40%); 240",
};

export const USG7U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In a random sample of 60 voters, 36 support a new measure. What percent of the sample supports it?",
    answer: "60%", accept: ["60", "60 percent", "0.6"],
    hints: [
      "Percent means the proportion out of 100.",
      "Compute 36/60 and convert to a percent.",
      "36/60 = 0.6 - now write it as a percent.",
    ],
    wrongFeedback: "36/60 = 0.6, and 0.6 as a percent is 60%. The sample proportion is 60%.",
  },
  {
    n: 2, type: "short",
    question: "A random sample of 50 of a school's 900 students finds 15 who belong to a club. Estimate the number of club members in the whole school.",
    answer: "270", accept: ["270 students", "about 270"],
    hints: [
      "First find the sample proportion: 15 out of 50.",
      "15/50 = 0.30 = 30%. Apply 30% to the population of 900.",
      "0.30 x 900 = ?",
    ],
    wrongFeedback: "The sample proportion is 15/50 = 30%. Scaling up: 0.30 x 900 = 270. The estimate is about 270 club members.",
  },
  {
    n: 3, type: "mc",
    question: "A random sample of 200 of 10,000 products finds 6 defective. The best estimate of the number of defective products in the whole run is:",
    choices: ["6", "60", "300", "3,000"], answer: "300",
    hints: [
      "Find the sample rate first: 6 out of 200.",
      "6/200 = 3%. Now take 3% of 10,000.",
      "0.03 x 10,000 = ?",
    ],
    wrongFeedback: "The defect rate in the sample is 6/200 = 3%. Applied to all 10,000 products: 0.03 x 10,000 = 300 defective products.",
  },
  {
    n: 4, type: "short",
    question: "Two random samples of 30 students are taken from a school of 600. Sample 1 finds 9 who prefer soccer; Sample 2 finds 13. (a) Estimate the number of soccer fans from Sample 1. (b) Estimate from Sample 2.",
    answer: "(a) 180 (b) 260", accept: ["180; 260", "(a) 180. (b) 260."],
    hints: [
      "For each sample: proportion first, then multiply by 600.",
      "Sample 1: 9/30 = 30%. Sample 2: 13/30 is a bit more than 40%.",
      "(a) 0.30 x 600. (b) 13/30 x 600 = 13 x 20.",
    ],
    wrongFeedback: "(a) 9/30 = 30%, and 0.30 x 600 = 180. (b) 13/30 of 600 = 260. The two estimates differ because estimates from random samples vary.",
  },
  {
    n: 5, type: "mc",
    question: "Why do larger random samples usually give estimates closer to the truth?",
    choices: [
      "They include more of the population's variety, so chance swings matter less",
      "They are always exactly right",
      "They take longer to collect",
      "They avoid using fractions",
    ],
    answer: "They include more of the population's variety, so chance swings matter less",
    hints: [
      "Think of a sample of 5 versus a sample of 500 from the same school.",
      "In a tiny sample, a few unusual members can swing the result a lot.",
      "More members means the sample mirrors the population more closely.",
    ],
    wrongFeedback: "A larger random sample contains more of the population's variety, so a few unusual members cannot swing the estimate much. Larger samples are still estimates - not exact - but they usually land closer.",
  },
  {
    n: 6, type: "short",
    question: "In a random sample of 80 concert tickets, 28 were bought online. Estimate the percent of tickets bought online.",
    answer: "35%", accept: ["35", "35 percent"],
    hints: [
      "Compute the proportion 28/80.",
      "28/80 = 0.35. Convert to a percent.",
      "0.35 as a percent is...?",
    ],
    wrongFeedback: "28/80 = 0.35, which is 35%. About 35% of tickets were bought online.",
  },
  {
    n: 7, type: "short",
    question: "A random sample of 25 members of a 500-member club reports a mean spending of $12 per month. Estimate the total monthly spending of the whole club.",
    answer: "$6,000", accept: ["6000", "6000 dollars", "$6000"],
    hints: [
      "If the sample mean represents the population, each of the 500 members spends about $12.",
      "Multiply the mean by the population size.",
      "12 x 500 = ?",
    ],
    wrongFeedback: "Using the sample mean as the population mean: 500 members x $12 = $6,000 total monthly spending.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia surveys 10 friends, finds 8 who like spicy food, and announces: \"80% of our town's 20,000 people like spicy food - that is 16,000 people.\" Find Mia's mistake and fix it: a sample of friends cannot describe the town, so Mia takes a random sample of 100 townspeople and finds 55 who like spicy food. (a) What percent of the random sample likes spicy food? (b) Using the random sample, estimate how many of the town's 20,000 people like spicy food.",
    answer: "(a) 55% (b) 11,000",
    accept: ["55%; 11000", "(a) 55%. (b) 11,000", "55 percent; 11,000 people"],
    hints: [
      "Ignore the friends sample - use only the random sample of 100 townspeople.",
      "For (a): 55 out of 100 is the sample percent.",
      "For (b): apply that percent to the whole town: 0.55 x 20,000.",
    ],
    wrongFeedback:
      "Mia's first sample was 10 friends chosen for convenience - not random, so its 80% cannot describe the town. From the random sample: (a) 55 out of 100 = 55%. (b) 0.55 x 20,000 = 11,000 people - the trustworthy estimate.",
  },
  {
    n: 9, type: "short",
    question: "Three random samples of 40 from the same population find 16, 20, and 18 successes. For a population of 1,000, what is the middle (median) estimate?",
    answer: "450", accept: ["450 people", "about 450"],
    hints: [
      "Turn each count into an estimate for 1,000, then pick the middle one.",
      "16/40 = 400, 20/40 = 500, 18/40 = 450 (out of 1,000).",
      "Order the three estimates and take the middle value.",
    ],
    wrongFeedback: "The estimates are 16/40 x 1,000 = 400, 20/40 x 1,000 = 500, and 18/40 x 1,000 = 450. Ordered: 400, 450, 500 - the middle estimate is 450.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A random sample of 120 of a city's 6,000 bicycles finds 30 with a bell. Estimate the number of bicycles in the city with a bell. (b) A second random sample finds 36 of 120 with a bell. Does that prove the first estimate was wrong? Answer yes or no.",
    answer: "(a) 1,500 (b) No", accept: ["1500; no", "1,500; no", "(a) 1,500. (b) No - estimates from different random samples naturally vary."],
    hints: [
      "For (a): 30/120 is the sample proportion - apply it to 6,000.",
      "For (b): remember what the worked example showed about two samples.",
      "(a) 30/120 = 25%. (b) Different random samples are expected to differ.",
    ],
    wrongFeedback:
      "(a) 30/120 = 0.25 = 25%, and 0.25 x 6,000 = 1,500 bicycles. (b) No - the second sample just gives a different estimate (1,800). Estimates from random samples vary; a different estimate does not make the first one 'wrong'.",
  },
];

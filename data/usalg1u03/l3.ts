// Lesson USALG1U03 L3 - US Algebra I HSS-ID.C.8, HSS-ID.C.9, HSS-ID.A.4 (correlation, causation, standard deviation, normal models)
import type { PracticeItem } from "../u04";
import type { USALG1U03LessonData } from "./index";

export const USALG1U03L3_GOAL =
  "I can interpret a correlation coefficient, explain why correlation does not prove causation and name a lurking variable, compute the population standard deviation of a small data set step by step, and use the empirical rule with a normal model, including recognizing when a normal model is not appropriate.";

export const USALG1U03L3_VOCAB = [
  { term: "Correlation coefficient (r)", def: "a number from -1 to 1 that measures the direction and strength of a linear association: near 1 is strong positive, near -1 is strong negative, and near 0 is weak or none." },
  { term: "Lurking variable", def: "a hidden variable that affects both variables in a study and can create a misleading association between them." },
  { term: "Standard deviation", def: "a measure of spread found by squaring each deviation from the mean, averaging the squares (dividing by n for a population), and taking the square root." },
  { term: "Empirical rule", def: "for data modeled by a normal (bell-shaped) distribution, about 68% of values fall within 1 standard deviation of the mean, about 95% within 2, and about 99.7% within 3." },
];

export const USALG1U03L3_TEACHING: USALG1U03LessonData["teaching"] = {
  workedExample:
    "Part A (reading r): r = 0.9 is a strong positive linear association, r = -0.85 is a strong negative linear association, and r = 0.1 is a very weak linear association - the sign gives the direction and how close |r| is to 1 gives the strength. Part B (correlation is not causation): ice cream sales and drowning deaths rise together over the summer, with a strong positive correlation. That does NOT prove ice cream causes drowning. The lurking variable is hot weather: it makes more people buy ice cream AND more people go swimming. Part C (standard deviation, step by step): for the data set 7, 9, 10, 11, 13, the mean is 10. Deviations from the mean: -3, -1, 0, 1, 3. Square each deviation: 9, 1, 0, 1, 9, which add to 20. Average the squares (population, so divide by n = 5): 20 / 5 = 4 - this is the variance. Take the square root: sqrt(4) = 2, so the standard deviation is 2. Part D (empirical rule): test scores follow a normal model with mean 70 and standard deviation 10. About 68% of scores fall within 1 standard deviation, between 60 and 80; about 95% fall within 2, between 50 and 90; about 99.7% fall within 3, between 40 and 100. Since 5% of scores fall outside 50 to 90, about half of that, 2.5%, are above 90. Part E (when NOT to use a normal model): a normal model fits only roughly symmetric, bell-shaped data. Strongly skewed data - like household incomes, where a few extremely large values stretch one side - or categorical data should not be modeled as normal.",
  selfExplanation: {
    prompt: "The standard deviation of 7, 9, 10, 11, 13 is 2, not 0, even though the deviations -3, -1, 0, 1, 3 add to 0, because...",
    choices: [
      "Deviations are squared before averaging, so negatives do not cancel",
      "The mean of the data was rounded up",
      "Standard deviation is always exactly 2 for any set of five numbers, no matter what the numbers are",
    ],
    answer: "Deviations are squared before averaging, so negatives do not cancel",
  },
  paired:
    "Find the population standard deviation of 17, 19, 20, 21, 23. -> Mean: 20. Deviations: -3, -1, 0, 1, 3. Squares: 9, 1, 0, 1, 9, adding to 20. Variance: 20 / 5 = 4. Standard deviation: sqrt(4) = 2.",
  faded:
    "\"Scores follow a normal model with mean 50 and standard deviation 5. About 95% of scores fall between 40 and ___\" -> 60",
};

export const USALG1U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A study finds a correlation coefficient of r = 0.92 between hours of practice and free throw percentage. How should r be interpreted?",
    choices: ["Strong positive linear association", "Weak positive linear association", "Strong negative linear association", "No linear association"], answer: "Strong positive linear association",
    hints: [
      "The sign of r gives the direction, and how close |r| is to 1 gives the strength.",
      "Here r is positive and 0.92 is very close to 1.",
      "Combine the direction and the strength into one description.",
    ],
    wrongFeedback:
      "r = 0.92 is positive, so the direction is positive, and 0.92 is close to 1, so the association is strong: a strong positive linear association. Reading only the sign and calling it weak misses that strength comes from how close |r| is to 1.",
  },
  {
    n: 2, type: "mc",
    question: "A study finds a correlation coefficient of r = -0.15 between minutes of homework and minutes of video games. How should r be interpreted?",
    choices: ["Strong negative linear association", "Very weak negative linear association", "Moderate positive linear association", "Perfect negative linear association"], answer: "Very weak negative linear association",
    hints: [
      "Check the sign first, then how close |r| is to 0 or to 1.",
      "The sign is negative, and 0.15 is much closer to 0 than to 1.",
      "A value near 0 means the linear association is very weak.",
    ],
    wrongFeedback:
      "r = -0.15 has a negative sign, so the direction is negative, but 0.15 is near 0, so the association is very weak. A perfect negative association would need r = -1 exactly - any r with a small absolute value is weak, whatever its sign.",
  },
  {
    n: 3, type: "short",
    question: "A town finds that months with higher ice cream sales also have more bicycle accidents. Both go up in the summer months. Name the lurking variable that best explains this association.",
    answer: "Hot weather", accept: ["Temperature", "Warm weather", "Summer heat", "Hot summer weather"],
    hints: [
      "A lurking variable affects both variables at the same time.",
      "Ask what summer brings that raises both ice cream sales and bicycle riding.",
      "Name the seasonal condition behind both increases.",
    ],
    wrongFeedback:
      "The lurking variable is hot weather (temperature): warm months make more people buy ice cream and more people ride bicycles, so accidents rise too. Ice cream does not cause the accidents - a hidden third variable drives both, which is exactly why correlation alone cannot prove causation.",
  },
  {
    n: 4, type: "short",
    question: "Find the population standard deviation of the data set 14, 18, 20, 22, 26.",
    answer: "4", accept: ["4.0"],
    hints: [
      "Start with the mean, then list each deviation from the mean.",
      "The mean is 20. The deviations are -6, -2, 0, 2, 6, and their squares add to 80.",
      "Variance: 80 / 5 = 16. The standard deviation is the square root of the variance.",
    ],
    wrongFeedback:
      "Mean = 20. Deviations: -6, -2, 0, 2, 6. Squares: 36, 4, 0, 4, 36, adding to 80. Variance = 80 / 5 = 16, and standard deviation = sqrt(16) = 4. Stopping at 16 reports the variance, not the standard deviation - the final square root step cannot be skipped.",
  },
  {
    n: 5, type: "short",
    question: "Quiz scores follow a normal model with mean 100 and standard deviation 15. About what percent of scores fall between 85 and 115? Give your answer as a percent.",
    answer: "68%", accept: ["68 percent", "about 68%"],
    hints: [
      "First express the endpoints as distances from the mean in standard deviations.",
      "85 is 15 below the mean and 115 is 15 above it, and the standard deviation is 15.",
      "Use the empirical rule value for within 1 standard deviation of the mean.",
    ],
    wrongFeedback:
      "The interval 85 to 115 is exactly 1 standard deviation on each side of the mean (100 - 15 and 100 + 15), so the empirical rule gives about 68%. Using the 95% value would be for an interval 2 standard deviations wide on each side, 70 to 130.",
  },
  {
    n: 6, type: "short",
    question: "Heights follow a normal model with mean 66 inches and standard deviation 3 inches. About what percent of people are taller than 72 inches? Give your answer as a percent.",
    answer: "2.5%", accept: ["2.5 percent", "about 2.5%"],
    hints: [
      "Express 72 inches as a distance from the mean in standard deviations.",
      "72 is 6 inches above the mean, and 6 / 3 = 2 standard deviations.",
      "About 95% fall within 2 standard deviations, so 5% fall outside - split that evenly between the two tails.",
    ],
    wrongFeedback:
      "72 inches is 2 standard deviations above the mean. About 95% of values fall within 2 standard deviations, leaving 5% outside, split evenly: about 2.5% above 72 and 2.5% below 60. Answering 5% forgets to split the outside share between the upper and lower tails.",
  },
  {
    n: 7, type: "mc",
    question: "Which data set should NOT be modeled with a normal distribution?",
    choices: ["Heights of adult women, roughly symmetric and bell-shaped", "Test scores clustered symmetrically around the mean", "Household incomes, strongly skewed with a few extremely large incomes", "Lengths of newborn babies, roughly bell-shaped"], answer: "Household incomes, strongly skewed with a few extremely large incomes",
    hints: [
      "A normal model fits roughly symmetric, bell-shaped data only.",
      "Three choices describe symmetric, bell-shaped data. One describes a lopsided distribution.",
      "Pick the strongly skewed data set.",
    ],
    wrongFeedback:
      "Household incomes are strongly skewed - a few extremely large incomes stretch the right side - so a symmetric normal model does not fit them. Heights, symmetric test scores and newborn lengths are all roughly bell-shaped, which is exactly when a normal model is appropriate.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the data set 12, 14, 15, 16, 18, Priya correctly finds that the mean is 15 and the variance is 4, then says: \"So the standard deviation is 4.\" Find Priya's mistake: what is the correct standard deviation?",
    answer: "2", accept: ["2.0", "Priya forgot the square root. Standard deviation = sqrt(4) = 2."],
    hints: [
      "Priya's variance of 4 is correct - check what step comes after the variance.",
      "Standard deviation is the square root of the variance, not the variance itself.",
      "Compute: sqrt(4).",
    ],
    wrongFeedback:
      "The standard deviation is the square root of the variance: sqrt(4) = 2. Priya stopped one step early and reported the variance, 4, as the standard deviation. The square root also returns the spread to the original units of the data.",
  },
  {
    n: 9, type: "mc",
    question: "A study finds r = 0.85 between hours spent watching TV and lower quiz averages. Which statement is correct?",
    choices: ["Watching TV is proven to cause lower quiz averages", "The correlation alone does not prove that watching TV causes lower averages", "A correlation of 0.85 means there is no association", "Quiz averages cause the TV hours"], answer: "The correlation alone does not prove that watching TV causes lower averages",
    hints: [
      "A strong r shows a strong association - ask whether association alone can prove cause.",
      "Other variables, like sleep or study time, could sit behind both variables.",
      "Pick the choice that separates association from proof of causation.",
    ],
    wrongFeedback:
      "r = 0.85 shows a strong association, but correlation alone never proves causation - a lurking variable such as lost sleep or less study time could explain both. Claiming proof of cause from a correlation is the error this lesson targets.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Find the population standard deviation of the data set 22, 24, 25, 26, 28. (b) Jump distances follow a normal model with mean 80 inches and standard deviation 5 inches. About what percent of jumps fall between 75 and 85 inches?",
    answer: "(a) 2 (b) 68%", accept: ["2; 68%", "(a) 2 (b) 68 percent"],
    hints: [
      "For (a): mean, deviations, squares, average the squares, square root. For (b): count standard deviations from the mean.",
      "(a) The mean is 25 and the deviations are -3, -1, 0, 1, 3. (b) 75 and 85 are each 5 inches - one standard deviation - from 80.",
      "Compute: (a) squares add to 20, variance 20 / 5, then take the square root; (b) use the empirical rule for 1 standard deviation.",
    ],
    wrongFeedback:
      "Part (a): mean 25; deviations -3, -1, 0, 1, 3; squares 9, 1, 0, 1, 9 add to 20; variance 20 / 5 = 4; standard deviation sqrt(4) = 2. Part (b): 75 to 85 inches is within 1 standard deviation of the mean, so the empirical rule gives about 68%.",
  },
];

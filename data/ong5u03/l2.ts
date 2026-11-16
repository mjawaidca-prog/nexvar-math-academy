// Lesson ONG5U03 L2 - ON G5 D1.5 mean and median and mode(s) for whole-number and decimal data; D2.1 expressing probability with fractions and placing it on a probability line
import type { PracticeItem } from "../u04";
import type { ONG5U03LessonData } from "./index";

export const ONG5U03L2_GOAL = "I can find the mean and median of data with decimals, and use fractions to describe probability and place it on a probability line.";

export const ONG5U03L2_VOCAB = [
  { term: "Mean", def: "the fair share: add all the values and divide by how many values there are. It works the same way with decimals." },
  { term: "Median", def: "the middle value when the data are in order from smallest to largest." },
  { term: "Probability", def: "how likely an event is, written as a fraction: the outcomes you want divided by all equally likely outcomes." },
  { term: "Probability line", def: "a line from 0 (impossible) to 1 (certain). A probability of 1/2 sits exactly in the middle." },
];

export const ONG5U03L2_TEACHING: ONG5U03LessonData["teaching"] = {
  workedExample: "Five long jumps, in metres: 1.2, 1.5, 1.5, 1.8, 2.0. They are already in order. MEAN: add them: 1.2 + 1.5 + 1.5 + 1.8 + 2.0 = 8.0, then divide by 5: 8.0 / 5 = 1.6 m. MEDIAN: the middle (third) value is 1.5 m. MODE: 1.5 appears twice, so the mode is 1.5 m. Decimals change nothing about the method - sort, add, divide, and pick the middle, exactly as with whole numbers. Now probability: a bag holds 3 red counters and 5 blue counters, 8 in all, all equally likely to be picked. P(red) = 3/8. On the probability line, 3/8 sits between 0 and 1/2, a bit below the middle - red is possible but less likely than not.",
  selfExplanation: {
    prompt: "Why do we sort decimal data before finding the median?",
    choices: ["Because the mean needs sorted data", "Because the median is the middle value in order, and decimals are easy to misorder", "Because sorting the data first changes every value into a completely different and larger number"],
    answer: "Because the median is the middle value in order, and decimals are easy to misorder",
  },
  paired: "Jumps in metres: 0.8, 1.0, 1.4, 1.4, 1.9. Find the median and the mode. -> Median 1.4 m (the middle value); mode 1.4 m (appears twice).",
  faded: "A bag holds 2 red and 6 blue counters (8 in all). P(red) = 2/8, which in lowest terms is ___. -> 1/4",
};

export const ONG5U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Data in metres: 2.4, 1.8, 3.0, 2.4, 2.1. Find the median.",
    answer: "2.4",
    accept: ["2.4 m", "2.4 metres"],
    hints: ["Sort the data first: 1.8, 2.1, 2.4, 2.4, 3.0.", "The median is the middle of the five values.", "The third value is 2.4."],
    wrongFeedback: "In order: 1.8, 2.1, 2.4, 2.4, 3.0. The middle value is 2.4, so the median is 2.4.",
  },
  {
    n: 2, type: "short",
    question: "Find the mean of: 1.5, 2.5, 3.5, 2.5.",
    answer: "2.5",
    accept: ["2.5 m", "two point five"],
    hints: ["Add the four values first.", "1.5 + 2.5 + 3.5 + 2.5 = 10.0.", "10.0 / 4 = 2.5."],
    wrongFeedback: "Sum = 10.0 and there are 4 values, so the mean is 10.0 / 4 = 2.5.",
  },
  {
    n: 3, type: "mc",
    question: "Find the mode of: 0.5, 1.5, 0.5, 2.5, 0.5.",
    choices: ["0.5", "1.5", "2.5"],
    answer: "0.5",
    hints: ["Count how many times each value appears.", "0.5 appears three times.", "0.5 is the mode."],
    wrongFeedback: "0.5 appears three times, more than 1.5 or 2.5 (once each), so the mode is 0.5.",
  },
  {
    n: 4, type: "short",
    question: "A bag holds 3 green marbles and 5 yellow marbles (8 in all). What is the probability of picking a green marble?",
    answer: "3/8",
    accept: ["three eighths", "3 out of 8"],
    hints: ["Probability = outcomes you want / all outcomes.", "You want green: 3. All marbles: 8.", "P(green) = 3/8."],
    wrongFeedback: "P(green) = green marbles / all marbles = 3/8.",
  },
  {
    n: 5, type: "mc",
    question: "Where does a probability of 3/4 sit on a probability line from 0 to 1?",
    choices: ["Between 1/2 and 1, closer to 1", "Between 0 and 1/2", "Exactly at 0"],
    answer: "Between 1/2 and 1, closer to 1",
    hints: ["Compare 3/4 with 1/2: 3/4 is bigger.", "3/4 is halfway between 1/2 and 1 - on the right half of the line.", "3/4 sits between 1/2 and 1."],
    wrongFeedback: "3/4 is greater than 1/2 and less than 1, so it sits on the right half of the line, between 1/2 and 1.",
  },
  {
    n: 6, type: "short",
    question: "A spinner gives P(win) = 1/4. About how many wins would you predict in 40 spins?",
    answer: "10",
    accept: ["10 wins", "ten"],
    hints: ["Multiply the probability by the number of trials.", "1/4 of 40 spins.", "40 / 4 = 10 wins."],
    wrongFeedback: "Predicted wins = 1/4 x 40 = 10 wins.",
  },
  {
    n: 7, type: "mc",
    question: "Which probability is greater?",
    choices: ["5/8", "3/8", "4/8"],
    answer: "5/8",
    hints: ["The denominators are the same, so compare the numerators.", "5 is greater than 3.", "5/8 is greater than 3/8."],
    wrongFeedback: "With the same denominator, the bigger numerator wins: 5/8 > 3/8.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Race times in seconds: 1.1, 2.3, 1.7, 2.3, 2.6. (a) Find the mean. (b) Find the median.",
    answer: "(a) 2.0 (b) 2.3",
    accept: ["2.0; 2.3", "2; 2.3", "(a) 2 (b) 2.3"],
    hints: ["For (a): the sum is 1.1 + 2.3 + 1.7 + 2.3 + 2.6 = 10.0; divide by 5. For (b): sort first.", "Sorted: 1.1, 1.7, 2.3, 2.3, 2.6 - the middle value is 2.3.", "(a) 2.0. (b) 2.3."],
    wrongFeedback: "Part (a): sum = 10.0, mean = 10.0 / 5 = 2.0. Part (b): in order the middle value is 2.3, so the median is 2.3.",
  },
  {
    n: 9, type: "mc",
    question: "The median jump is 1.5 m. What does that mean?",
    choices: ["Every jump was exactly 1.5 m", "Half the jumps were at or below 1.5 m and half were at or above", "The longest jump was 1.5 m"],
    answer: "Half the jumps were at or below 1.5 m and half were at or above",
    hints: ["The median is the middle value of ordered data.", "Values sit on both sides of the median.", "Half at or below, half at or above the median."],
    wrongFeedback: "The median splits the ordered data in half: half the jumps were 1.5 m or less and half were 1.5 m or more. The jumps themselves were not all 1.5 m.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A bag holds 4 red, 4 blue and 2 green counters (10 in all). (a) What is P(red), in lowest terms? (b) Is red more likely to be picked than green? Answer yes or no.",
    answer: "(a) 2/5 (b) Yes",
    accept: ["2/5; yes", "(a) 2/5 (b) yes"],
    hints: ["For (a): red is 4 out of 10 - simplify 4/10. For (b): compare the counts of red and green.", "4/10 = 2/5. Red has 4 counters, green has 2.", "(a) 2/5. (b) Yes."],
    wrongFeedback: "Part (a): P(red) = 4/10 = 2/5 in lowest terms. Part (b): red (4 counters) is more likely than green (2 counters) - yes.",
  },
];

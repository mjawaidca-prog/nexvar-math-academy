// Lesson ONG4U03 L2 - ON G4 D1.5 mean, median and mode(s); D2.2 predicting whether mean, median and mode(s) match for different populations; D2.1 likelihood language and the probability line
import type { PracticeItem } from "../u04";
import type { ONG4U03LessonData } from "./index";

export const ONG4U03L2_GOAL = "I can find the mean, median and mode of a data set, test predictions about other populations, and place events on a probability line from 0 to 1.";

export const ONG4U03L2_VOCAB = [
  { term: "Median", def: "the middle value when the data are written in order. Half the values are at or below it and half are at or above it." },
  { term: "Mean", def: "the fair share: add all the values and divide by how many values there are." },
  { term: "Mode", def: "the value that appears most often, if one does." },
  { term: "Probability line", def: "a line from 0 (impossible) to 1 (certain). Every event's likelihood sits somewhere on this line." },
];

export const ONG4U03L2_TEACHING: ONG4U03LessonData["teaching"] = {
  workedExample: "Data set: 3, 5, 5, 7, 10. It is already in order. MEAN: add the values, 3 + 5 + 5 + 7 + 10 = 30, divide by 5 values: 30 / 5 = 6. MEDIAN: the middle value of the five is the third one, 5. MODE: 5 appears twice, more than any other value, so the mode is 5. The three measures can differ: here the mean (6) is pulled up by the big value 10, while the median and mode sit at 5. Each measure tells you something different about the data - the mean uses every value, the median is the middle value, and the mode is the most common value. Always sort the data first: the median can only be found on ordered data.",
  selfExplanation: {
    prompt: "Why must the data be sorted before you find the median?",
    choices: ["Because the mode can only be found after the data has been sorted into order first", "Because sorting makes the numbers smaller", "Because the median is defined as the middle value in order"],
    answer: "Because the median is defined as the middle value in order",
  },
  paired: "Data: 2, 4, 4, 6, 9. Find the mean, median and mode. -> Sum = 25, mean = 25 / 5 = 5; median = 4 (the middle value); mode = 4 (appears twice).",
  faded: "Flipping a coin and landing heads is equally likely, so it goes in the ___ of the probability line, at 1/2. -> middle",
};

export const ONG4U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Data: 4, 8, 6, 2, 10. Write the data in order, then find the median.",
    answer: "6",
    accept: ["6 - the middle value", "six"],
    hints: ["Sort first: 2, 4, 6, 8, 10.", "The median is the middle of the five values.", "The third value is 6."],
    wrongFeedback: "In order the data is 2, 4, 6, 8, 10. The middle (third) value is 6, so the median is 6.",
  },
  {
    n: 2, type: "short",
    question: "Find the mean of: 5, 7, 8, 4, 6.",
    answer: "6",
    accept: ["six"],
    hints: ["Add all five values first.", "5 + 7 + 8 + 4 + 6 = 30.", "30 / 5 = 6."],
    wrongFeedback: "Sum = 30 and there are 5 values, so the mean is 30 / 5 = 6.",
  },
  {
    n: 3, type: "short",
    question: "Find the mode of: 9, 3, 9, 5, 9, 3.",
    answer: "9",
    accept: ["nine"],
    hints: ["Count frequencies: 9 appears three times.", "3 appears twice and 5 appears once.", "9 appears the most, so the mode is 9."],
    wrongFeedback: "9 appears three times, more than 3 (twice) or 5 (once), so the mode is 9.",
  },
  {
    n: 4, type: "mc",
    question: "The median of a data set is...",
    choices: ["The middle value when the data are in order", "The value that appears most often", "The total divided by the count"],
    answer: "The middle value when the data are in order",
    hints: ["Think of standing in the middle of a sorted line of values.", "Mode is 'most often' and mean is 'total divided by count' - median is the remaining idea.", "The median is the middle value of ordered data."],
    wrongFeedback: "The median is the middle value once the data are in order. 'Most often' describes the mode, and 'total divided by count' describes the mean.",
  },
  {
    n: 5, type: "mc",
    question: "Where does 'impossible' go on a probability line from 0 to 1?",
    choices: ["At 0", "In the middle", "At 1"],
    answer: "At 0",
    hints: ["0 means the event can never happen.", "Impossible events have likelihood zero.", "Impossible goes at 0."],
    wrongFeedback: "Impossible means the event can never happen - a likelihood of 0 - so it sits at 0 on the probability line. Certain sits at 1.",
  },
  {
    n: 6, type: "mc",
    question: "A bag holds 9 red marbles and 1 blue marble. Picking a red marble is...",
    choices: ["Likely", "Unlikely", "Impossible"],
    answer: "Likely",
    hints: ["Almost every marble in the bag is red.", "9 out of 10 marbles are red - that will happen most of the time.", "Picking red is likely."],
    wrongFeedback: "9 of the 10 marbles are red, so a red pick will happen most of the time - it is likely. It is not certain, because the one blue marble could be picked.",
  },
  {
    n: 7, type: "short",
    question: "A spinner has 8 equal parts and only 1 part is green. Landing on green is closer to 0, closer to 1/2, or closer to 1 on the probability line?",
    answer: "Closer to 0",
    accept: ["closer to 0", "0 - it is unlikely"],
    hints: ["Green is 1 out of 8 parts - a small likelihood.", "1/8 is less than 1/2.", "A small likelihood sits close to 0."],
    wrongFeedback: "Landing on green has likelihood 1/8, which is small and much nearer to 0 than to 1/2 or 1, so it goes closer to 0.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 2, 8, 3, 8, 5. (a) Find the median. (b) Find the mode.",
    answer: "(a) 5 (b) 8",
    accept: ["5; 8", "(a) 5 (b) 8", "median 5, mode 8"],
    hints: ["Sort first: 2, 3, 5, 8, 8.", "The middle value is the third one. For the mode, 8 appears twice.", "(a) 5. (b) 8."],
    wrongFeedback: "In order: 2, 3, 5, 8, 8. The middle value is 5, so (a) the median is 5. The value 8 appears twice, so (b) the mode is 8.",
  },
  {
    n: 9, type: "mc",
    question: "Class A has mean 6, median 5 and mode 5. Class B is a different class in the same school. Which is the best prediction?",
    choices: ["Class B's mean, median and mode will likely match Class A's, but not for sure", "Class B's mean is certainly exactly 6", "Class B cannot have a median"],
    answer: "Class B's mean, median and mode will likely match Class A's, but not for sure",
    hints: ["A different population can give somewhat different results.", "Similar classes usually give similar measures - likely, not certain.", "Predict 'likely the same', never 'certainly the same'."],
    wrongFeedback: "Class B is a similar but different population, so its measures will likely be close to Class A's - but different students can shift the mean, median and mode, so nothing is certain.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Your prediction was that Class B's mean would be 6, like Class A's. Class B data: 4, 6, 8, 6, 6. (a) Did the mean prediction hold? Answer yes or no. (b) Drawing a black marble from a bag that holds ONLY black marbles goes where on the probability line: 0, 1/2, or 1?",
    answer: "(a) Yes (b) 1",
    accept: ["Yes; 1", "yes, 1", "(a) Yes (b) 1"],
    hints: ["For (a): Class B sum = 4 + 6 + 8 + 6 + 6 = 30, divided by 5. For (b): the event always happens.", "(a) 30 / 5 = 6, so the mean matches. (b) An event that always happens is certain.", "(a) Yes. (b) 1."],
    wrongFeedback: "Part (a): Class B's sum is 30, so its mean is 30 / 5 = 6 - yes, the prediction held. Part (b): with only black marbles, drawing black is certain, which sits at 1 on the probability line.",
  },
];

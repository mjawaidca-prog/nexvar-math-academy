// Lesson ONG3U02 L2 - ON G3 D1.4 mean and mode(s) for whole-number data; D2.2 predicting whether mean and mode(s) will be the same for different populations
import type { PracticeItem } from "../u04";
import type { ONG3U02LessonData } from "./index";

export const ONG3U02L2_GOAL = "I can find the mean and the mode of a data set, say what each tells me, and test whether another population has the same mean and mode.";

export const ONG3U02L2_VOCAB = [
  { term: "Mean", def: "the value found by adding all the values and dividing by how many values there are. It is the fair share of the total." },
  { term: "Mode", def: "the value that appears most often. A data set can have one mode, two modes, or no mode." },
  { term: "Fair share", def: "what each value would be if the total were shared out equally. The mean is the fair share." },
  { term: "Data set", def: "a collection of values gathered about a group, like goals scored in each game." },
];

export const ONG3U02L2_TEACHING: ONG3U02LessonData["teaching"] = {
  workedExample: "A soccer team scored these goals in 5 games: 2, 4, 4, 6, 4. Find the mean: add the values, 2 + 4 + 4 + 6 + 4 = 20, then divide by how many values, 20 / 5 = 4. The mean is 4 - if the goals were shared equally, each game would have 4. Find the mode: 4 appears three times, more than any other value, so the mode is 4. The mean tells you the fair share; the mode tells you the most common value. Now predict: will a different team in the same league have the same mean and mode? Their data: 3, 5, 4, 4, 4. Sum = 20, mean = 20 / 5 = 4, and the mode is 4. This time BOTH matched - but that is not guaranteed for every new population.",
  selfExplanation: {
    prompt: "Why is the mean called a fair share?",
    choices: ["Because it is always the biggest value in the set, bigger than every other value in the data", "Because it is what every value would be if the total were shared equally", "Because the teacher picks it fairly"],
    answer: "Because it is what every value would be if the total were shared equally",
  },
  paired: "Books read in 5 days: 3, 5, 4, 4, 4. Find the mean and the mode. -> Sum = 20, mean = 20 / 5 = 4; mode = 4 (it appears three times).",
  faded: "Scores: 6, 2, 6, 6, 5. Sum = 25, so the mean is 25 / 5 = ___, and the mode is ___. -> 5; 6",
};

export const ONG3U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "How do you find the mean of a data set?",
    choices: ["Add all the values and divide by how many values there are", "Pick the value that appears most often", "Take the biggest value minus the smallest value"],
    answer: "Add all the values and divide by how many values there are",
    hints: ["The mean shares the total out equally.", "First total the values, then share the total among them.", "Add all values, then divide by the count of values."],
    wrongFeedback: "The mean is the fair share: add all the values to get the total, then divide by how many values there are. Picking the most frequent value gives the mode instead.",
  },
  {
    n: 2, type: "short",
    question: "Find the mean of: 4, 6, 5, 5.",
    answer: "5",
    accept: ["5 goals", "five"],
    hints: ["Add the values first.", "4 + 6 + 5 + 5 = 20. There are 4 values.", "20 / 4 = 5."],
    wrongFeedback: "Sum = 4 + 6 + 5 + 5 = 20, and there are 4 values, so the mean is 20 / 4 = 5.",
  },
  {
    n: 3, type: "short",
    question: "Find the mode of: 7, 3, 7, 5, 7, 3.",
    answer: "7",
    accept: ["seven"],
    hints: ["Count how many times each value appears.", "7 appears three times; 3 appears twice; 5 appears once.", "7 appears the most, so the mode is 7."],
    wrongFeedback: "Frequencies: 7 appears 3 times, 3 appears 2 times, 5 appears once. The mode is 7.",
  },
  {
    n: 4, type: "mc",
    question: "A shoe shop finds the mode of shoe sizes sold is size 3. What does that tell the shop?",
    choices: ["Size 3 sold most often, so stock more of size 3", "Every customer wears size 3", "Size 3 is the most expensive size"],
    answer: "Size 3 sold most often, so stock more of size 3",
    hints: ["The mode is the most common value.", "Most common size sold = the size to stock most.", "Mode = most often, so size 3 sold most often."],
    wrongFeedback: "The mode is the most frequent value, so size 3 was sold most often - useful for stocking. It does not mean everyone wears size 3.",
  },
  {
    n: 5, type: "short",
    question: "A team's mean goals per game is 4. If the goals were shared equally among the games, how many goals would each game have?",
    answer: "4",
    accept: ["4 goals", "four"],
    hints: ["The mean IS the fair share.", "Sharing equally gives every game the mean value.", "Each game would have 4 goals."],
    wrongFeedback: "The mean is the fair share, so shared equally each game would have 4 goals.",
  },
  {
    n: 6, type: "mc",
    question: "Data: 2, 4, 6, 8. Each value appears exactly once. What is the mode?",
    choices: ["There is no mode", "2", "8"],
    answer: "There is no mode",
    hints: ["Is any value more frequent than the others?", "Every value appears once - a four-way tie.", "No value appears most often, so there is no mode."],
    wrongFeedback: "Every value appears exactly once, so no value appears most often - the data set has no mode.",
  },
  {
    n: 7, type: "short",
    question: "Find the modes of: 1, 3, 3, 5, 5, 7.",
    answer: "3 and 5",
    accept: ["5 and 3", "3 and 5 - both appear twice"],
    hints: ["Count each value: 3 and 5 both appear twice.", "1 and 7 appear only once.", "3 and 5 tie for the most, so both are modes."],
    wrongFeedback: "3 appears twice and 5 appears twice, while 1 and 7 appear once. The modes are 3 and 5.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 5, 5, 6, 9, 5. (a) Find the mean. (b) Find the mode.",
    answer: "(a) 6 (b) 5",
    accept: ["6; 5", "(a) 6 (b) 5", "mean 6, mode 5"],
    hints: ["For (a): add all five values, then divide by 5.", "Sum = 5 + 5 + 6 + 9 + 5 = 30, so the mean is 30 / 5. For (b): 5 appears three times.", "(a) 6. (b) 5."],
    wrongFeedback: "Part (a): sum = 30, mean = 30 / 5 = 6. Part (b): 5 appears three times, more than any other value, so the mode is 5.",
  },
  {
    n: 9, type: "mc",
    question: "Team A has mean 4 and mode 4 for goals. Team B is a different team in the same league. Which is the best prediction?",
    choices: ["Team B's mean and mode will likely be the same as Team A's, but not for sure", "Team B's mean is certainly exactly 4", "Team B does not have a mean"],
    answer: "Team B's mean and mode will likely be the same as Team A's, but not for sure",
    hints: ["A different population can behave a bit differently.", "Similar teams often have similar results - likely, not certain.", "Predict 'likely the same', never 'certainly the same'."],
    wrongFeedback: "Teams in the same league are similar populations, so Team B's mean and mode will likely match Team A's - but a different team can score differently, so it is never certain.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Your prediction was that Team B would have mean 4 and mode 4, like Team A. Team B's data: 2, 6, 6, 4, 2. (a) Did Team B's mean match the prediction? Answer yes or no. (b) Did Team B's mode match the prediction? Answer yes or no.",
    answer: "(a) Yes (b) No",
    accept: ["Yes; no", "yes, no", "(a) Yes (b) No"],
    hints: ["First work out Team B's mean and modes from its data.", "Team B sum = 20, so mean = 4. Its values 2 and 6 each appear twice, 4 appears once.", "(a) Yes - the mean is 4. (b) No - the modes are 2 and 6, not 4."],
    wrongFeedback: "Team B: sum = 2 + 6 + 6 + 4 + 2 = 20, mean = 20 / 5 = 4, so (a) Yes, the mean matched. But 2 and 6 each appear twice while 4 appears once, so the modes are 2 and 6 - (b) No, the mode did not match.",
  },
];

// Lesson ONG2U02 L1 - ON G2 D2.2 predicting whether the mode(s) of one population will be the same for a different population
import type { PracticeItem } from "../u04";
import type { ONG2U02LessonData } from "./index";

export const ONG2U02L1_GOAL = "I can find the mode of a data set and make and test a prediction about whether a different population will have the same mode.";

export const ONG2U02L1_VOCAB = [
  { term: "Mode", def: "the value that appears most often in a data set. A data set can have one mode, two modes, or no mode." },
  { term: "Population", def: "the whole group we collect data about, like all the students in one class." },
  { term: "Prediction", def: "a sensible guess about data we have not collected yet. We test it by collecting the data." },
];

export const ONG2U02L1_TEACHING: ONG2U02LessonData["teaching"] = {
  workedExample: "Room 1 has 20 students. Their recess game choices: Tag 7, Soccer 5, Skipping 3, Drawing 5. Step 1 - find the mode: Tag has 7, the biggest count, so the mode is Tag. Step 2 - predict: Room 2 is a different class of 20 students, so predict its mode will also be Tag. Step 3 - test: Room 2 data is Tag 8, Soccer 5, Skipping 3, Drawing 4. Room 2's mode is Tag (8), so the prediction held. A prediction like this is likely, not certain: Room 2 has different students, and they might choose differently. Finding the mode works by comparing frequencies - the mode is simply the category with the highest frequency.",
  selfExplanation: {
    prompt: "Why is the prediction 'likely' but not 'certain'?",
    choices: ["Because Tag is always the mode in every school in Canada, in every grade, every year", "Because modes are never allowed to change", "Because Room 2 has different students who may choose differently"],
    answer: "Because Room 2 has different students who may choose differently",
  },
  paired: "Lunch choices in Room 3: Pizza 6, Pasta 6, Salad 4, Soup 4. What is the mode? -> There are two modes: Pizza and Pasta, tied at 6 each.",
  faded: "Favourite colours: Red 5, Blue 9, Green 2. The mode is ___ with ___ votes. -> Blue; 9",
};

export const ONG2U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is the mode of a data set?",
    choices: ["The value that appears most often", "The value that appears least often", "The first value on the list"],
    answer: "The value that appears most often",
    hints: ["Think about the recess games: Tag won with 7, the biggest count.", "The mode is about frequency - how often a value appears.", "The mode is the value that appears most often."],
    wrongFeedback: "The mode is the value with the highest frequency - the one that appears most often. It is not the least common value, and its place on the list does not matter.",
  },
  {
    n: 2, type: "short",
    question: "Fruit votes: Apple 4, Banana 7, Orange 3. What is the mode?",
    answer: "Banana",
    accept: ["banana"],
    hints: ["Compare the counts: 4, 7, 3.", "The biggest count is 7.", "7 belongs to Banana."],
    wrongFeedback: "Banana has 7 votes, more than Apple 4 and Orange 3, so the mode is Banana.",
  },
  {
    n: 3, type: "short",
    question: "Pet votes: Dog 5, Cat 5, Fish 2. Name the modes.",
    answer: "Dog and Cat",
    accept: ["cat and dog", "Dog and Cat - both with 5", "dogs and cats"],
    hints: ["Find the biggest count first.", "Dog and Cat both have 5 - they tie for the most.", "A tie at the top means two modes."],
    wrongFeedback: "Dog and Cat tie at 5 votes each, and 5 is the biggest count, so the data set has two modes: Dog and Cat.",
  },
  {
    n: 4, type: "mc",
    question: "Data: 3, 5, 3, 7, 3, 5. What is the mode?",
    choices: ["3", "5", "7"],
    answer: "3",
    hints: ["Count how many times each number appears.", "3 appears three times, 5 appears twice, 7 appears once.", "3 appears the most, so 3 is the mode."],
    wrongFeedback: "Count the frequencies: 3 appears 3 times, 5 appears 2 times and 7 appears once. The mode is 3.",
  },
  {
    n: 5, type: "mc",
    question: "In Room A, the mode for favourite book type is Adventure, with 9 votes. Room B is a different class in the same grade. Which is the best prediction?",
    choices: ["Room B's mode will likely be Adventure too", "Room B's mode is certainly Adventure", "Room B cannot have a mode"],
    answer: "Room B's mode will likely be Adventure too",
    hints: ["Room B is a similar group, but it has different students.", "A good prediction says 'likely', because the new group might choose differently.", "Predict Adventure - but only as likely, not certain."],
    wrongFeedback: "Room B is a similar population, so its mode will likely match Room A's mode, Adventure. It is not certain - different students can choose differently - and every data set like this can have a mode.",
  },
  {
    n: 6, type: "short",
    question: "Your prediction was that Room B's mode would be Adventure books. Room B data: Adventure 8, Mystery 6, Comics 6. Did the prediction hold? Answer yes or no.",
    answer: "Yes",
    accept: ["yes"],
    hints: ["Find Room B's mode from its data.", "Adventure has 8, the biggest count.", "Room B's mode is Adventure, so the prediction held: yes."],
    wrongFeedback: "Room B's biggest count is Adventure with 8, so Room B's mode is Adventure and the prediction held.",
  },
  {
    n: 7, type: "short",
    question: "Your prediction was that the new group's mode would be Tag. The new group's data is: Tag 4, Soccer 7, Skipping 5. What is the group's actual mode?",
    answer: "Soccer",
    accept: ["soccer"],
    hints: ["Do not just repeat the prediction - read the new data.", "Compare 4, 7 and 5. The biggest is 7.", "7 belongs to Soccer."],
    wrongFeedback: "The new data shows Soccer with 7, more than Skipping 5 and Tag 4. The actual mode is Soccer - the prediction failed, which can happen.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Kai says the mode of Red 6, Blue 6, Green 3 is Red, because Red is listed first. Is Kai right?",
    choices: ["No - Red and Blue tie, so both are modes", "Yes - the first one listed always wins", "No - Green is the mode"],
    answer: "No - Red and Blue tie, so both are modes",
    hints: ["Compare the counts, not the order on the list.", "Red and Blue both have 6 - the biggest count.", "A tie at the top means both values are modes."],
    wrongFeedback: "Kai is wrong. The mode depends on frequency, not list order. Red and Blue tie at 6, so both are modes. Green, with 3, is not a mode.",
  },
  {
    n: 9, type: "mc",
    question: "A data set where every value appears the same number of times, like A 3, B 3, C 3, has...",
    choices: ["No mode", "One mode", "Ten modes"],
    answer: "No mode",
    hints: ["Is any value more frequent than the others?", "All three values appear 3 times - none appears MOST often.", "With no value ahead of the others, there is no mode."],
    wrongFeedback: "No value appears more often than the others - they are all tied - so the data set has no mode.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Class A has 20 students. Favourite fruits: Apple 8, Banana 5, Orange 7, so the mode is Apple. (a) What would you predict Class B's mode to be? (b) Class B data: Apple 6, Banana 9, Orange 5. Did the prediction hold? Answer (a) the fruit (b) yes or no.",
    answer: "(a) Apple (b) No",
    accept: ["Apple; no", "apple, no", "(a) Apple (b) no"],
    hints: ["For (a): predict Class A's mode. For (b): find Class B's real mode first.", "Class B's biggest count is Banana with 9.", "(a) Apple. (b) Class B's mode is Banana, not Apple, so no."],
    wrongFeedback: "Part (a): Class A's mode is Apple, so predict Apple. Part (b): Class B's mode is Banana (9 votes), not Apple - so the prediction did not hold. Predictions about a different population can fail.",
  },
];

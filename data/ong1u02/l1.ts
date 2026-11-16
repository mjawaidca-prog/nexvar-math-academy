// Lesson ONG1U02 L1 - ON G1 D1.1/D2.2 sorting by one attribute; predicting category frequencies for a different population of the same size
import type { PracticeItem } from "../u04";
import type { ONG1U02LessonData } from "./index";

export const ONG1U02L1_GOAL = "I can sort data about people or things by one attribute, say the sorting rule, and make and test a prediction about a different group of the same size.";

export const ONG1U02L1_VOCAB = [
  { term: "Attribute", def: "a feature we sort by, like kind or colour. A sort uses one attribute at a time." },
  { term: "Category", def: "one of the groups in a sort. In a fruit sort, Apple is one category." },
  { term: "Prediction", def: "a sensible guess about data we have not collected yet. We can test it by collecting the data." },
];

export const ONG1U02L1_TEACHING: ONG1U02LessonData["teaching"] = {
  workedExample: "Ms. Lee's class has 12 students. Each student picked a favourite fruit: Apple 6, Banana 4, Orange 2. Step 1 - sort: the attribute is KIND OF FRUIT, so every student goes in exactly one category. Step 2 - read the sort: Apple has the most (6) and Orange has the fewest (2). Step 3 - predict: Mr. Chen's class also has 12 students, so predict the categories will have about the same frequencies - Apple will be the most again. Step 4 - test: Mr. Chen's class data is Apple 5, Banana 4, Orange 3. Apple IS the most again, so the prediction held. The numbers are close (6 and 5) but not exactly the same. Sorting by one clear attribute works because every item fits exactly one category, so the counts can be compared fairly.",
  selfExplanation: {
    prompt: "Why must every student go in exactly ONE fruit category?",
    choices: ["So the chart has no empty spaces", "So the counts add up to 12 and can be compared fairly", "Because the teacher said apples must always be counted first in every sort we ever do"],
    answer: "So the counts add up to 12 and can be compared fairly",
  },
  paired: "Sort crayons by colour: Red 3, Blue 5, Green 4. Which colour has the most crayons? -> Blue, with 5.",
  faded: "Sort pets by kind: Dogs 4, Cats 6, Fish 2. The category with the fewest is ___ with ___. -> Fish; 2",
};

export const ONG1U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A sort shows: Apple 6, Banana 4, Orange 2. What attribute was used to sort?",
    choices: ["Kind of fruit", "Favourite colour", "How tall each student is"],
    answer: "Kind of fruit",
    hints: ["Look at what the three categories are.", "Apples, bananas and oranges are all kinds of one thing.", "The categories are kinds of fruit."],
    wrongFeedback: "The categories Apple, Banana and Orange are all kinds of fruit, so the attribute is kind of fruit - not colour or height.",
  },
  {
    n: 2, type: "short",
    question: "In the fruit sort, Apple 6, Banana 4, Orange 2. How many students were sorted in all?",
    answer: "12",
    accept: ["12 students", "twelve"],
    hints: ["Add the three category counts.", "6 + 4 = 10, then add 2.", "6 + 4 + 2 = 12."],
    wrongFeedback: "Add every category: 6 + 4 + 2 = 12 students were sorted.",
  },
  {
    n: 3, type: "mc",
    question: "Which is a good sorting rule for a box of buttons?",
    choices: ["By colour: red buttons in one group, blue buttons in another", "Put the buttons you like in one group and the rest anywhere", "Count some buttons twice so the groups look equal"],
    answer: "By colour: red buttons in one group, blue buttons in another",
    hints: ["A good rule uses ONE clear attribute.", "Every button must fit in exactly one group.", "Sorting by colour puts each button in exactly one group."],
    wrongFeedback: "A sorting rule must use one clear attribute so each item fits exactly one group. Sorting by colour does that. Liking a button is not an attribute, and counting twice breaks the sort.",
  },
  {
    n: 4, type: "short",
    question: "Pets are sorted by kind: Dogs 5, Cats 3, Birds 4. Which kind has the most pets?",
    answer: "Dogs",
    accept: ["dogs", "Dog"],
    hints: ["Compare the three counts: 5, 3, 4.", "The biggest count is 5.", "5 belongs to Dogs."],
    wrongFeedback: "Compare the counts: Dogs 5 is more than Birds 4 and Cats 3, so Dogs has the most.",
  },
  {
    n: 5, type: "mc",
    question: "Class A has 10 students. Their snack choices: Crackers 5, Fruit 3, Cheese 2. Class B also has 10 students. Which is the best prediction for Class B?",
    choices: ["Crackers will likely be the most chosen again", "Every category will have exactly the same count as Class A", "Cheese will surely be the most chosen"],
    answer: "Crackers will likely be the most chosen again",
    hints: ["Class B is the same size and is a similar group of students.", "The most-chosen category in Class A was Crackers.", "A good prediction says the same category will LIKELY be most again - not exactly the same counts."],
    wrongFeedback: "Class B is a different group of the same size, so its favourite will likely match Class A's favourite, Crackers. The exact counts will probably differ a little, and Cheese (the fewest in Class A) will not surely jump to first.",
  },
  {
    n: 6, type: "short",
    question: "Your prediction was that Apple would be the most chosen fruit in a second class. The second class data is: Apple 5, Banana 4, Orange 3. Was your prediction right? Answer yes or no.",
    answer: "Yes",
    accept: ["yes"],
    hints: ["Check the second class data: which fruit has the biggest count?", "Apple has 5, which is the biggest count.", "Apple is the most, so the prediction was right: yes."],
    wrongFeedback: "In the second class, Apple has 5 - more than Banana 4 and Orange 3 - so Apple is the most and the prediction was right.",
  },
  {
    n: 7, type: "mc",
    question: "A first group had Blue as the most chosen colour. The second group's data is: Red 2, Blue 6, Green 4. A prediction said Blue would be the most again. The prediction...",
    choices: ["Held - Blue is most again", "Failed - Red is most", "Cannot be tested with data"],
    answer: "Held - Blue is most again",
    hints: ["Read the second group's counts.", "Blue has 6, the biggest count in the second group.", "Blue is most again, so the prediction held."],
    wrongFeedback: "In the second group Blue has 6, more than Green 4 and Red 2. Blue is most again, so the prediction held - and data CAN test a prediction.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam sorts 8 students by shoe colour, but he counts one student in BOTH the Black group and the White group, so his groups add up to 9. How many should Sam's groups add up to?",
    answer: "8",
    accept: ["8 students", "eight"],
    hints: ["Each student belongs in exactly one category.", "Sam sorted 8 students, even though he counted one of them twice.", "The groups must add up to the number of students sorted: 8."],
    wrongFeedback: "Sam sorted 8 students, and each student goes in exactly one category, so the groups must add up to 8. Counting one student twice made the total 9, which is wrong.",
  },
  {
    n: 9, type: "mc",
    question: "When you sort by ONE attribute, each item belongs in...",
    choices: ["Exactly one category", "As many categories as you like", "No categories at all"],
    answer: "Exactly one category",
    hints: ["Think about the fruit sort: can one student be in Apple AND Banana?", "One attribute gives each item one home.", "Each item belongs in exactly one category."],
    wrongFeedback: "Sorting by one attribute gives every item exactly one category. That is why the category counts add up to the total number of items.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Group 1 has 12 students. Their favourite seasons: Winter 3, Spring 2, Summer 6, Fall 1. Group 2 is a different group of 12 students. Its data is: Winter 2, Spring 3, Summer 5, Fall 2. (a) Which season would you predict to be the most popular in Group 2? (b) Did the prediction hold? Answer (a) the season (b) yes or no.",
    answer: "(a) Summer (b) Yes",
    accept: ["Summer; yes", "summer, yes", "(a) Summer (b) yes"],
    hints: ["For (a): which season was most in Group 1? For (b): which season is most in Group 2's data?", "Group 1's most is Summer with 6. In Group 2, Summer has 5 - check if that is the biggest.", "(a) Summer. (b) Summer has 5 in Group 2, more than Spring 3, so yes, it held."],
    wrongFeedback: "Part (a): Summer was most in Group 1 (6), so predict Summer for Group 2. Part (b): in Group 2, Summer has 5, ahead of Spring 3, Winter 2 and Fall 2 - so yes, the prediction held.",
  },
];

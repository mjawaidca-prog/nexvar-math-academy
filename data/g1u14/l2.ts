// Lesson G1U14 L2 - transcribed from curriculum/content/G1U14-data.md
import type { PracticeItem } from "../u04";

export const G1U14L2_GOAL =
  "I can ask a question, gather the answers, and check that my counts add up.";

export const G1U14L2_VOCAB = [
  { term: "Gather", def: "to collect. We gather answers by asking everyone." },
  { term: "Data", def: "the answers we gather." },
  { term: "Count", def: "to say numbers in order to find how many." },
  { term: "Most", def: "the biggest count. The group with the most has the highest number." },
];

export const G1U14L2_TEACHING = {
  workedExample:
    "Our wondering: \"Which pet do you like best - cats or dogs?\" Step 1: We ask EVERY kid in the class. Each kid gives one answer. Step 2: We count the cat answers one by one: 4. Step 3: We count the dog answers one by one: 6. Say it plainly: every kid answers once, and every answer gets counted.",
  selfExplanation: {
    prompt: "Why do we count each group one by one?",
    choices: [
      "So no answer is missed or counted twice.",
      "Counting is just for fun.",
    ],
    answer: "So no answer is missed or counted twice.",
  },
  paired: "Votes: red 3, blue 5. How many kids voted in all? -> 8 (3 + 5)",
  faded:
    "\"Yes: 6. No: 2. In all, ___ kids answered.\" -> 8 (6 + 2)",
};

export const G1U14L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Our class voted: 6 kids like rain, 4 kids like snow. How many kids voted in all?",
    answer: "10",
    hints: [
      "How do we find how many voted in all - add or take away?",
      "Put the two jars together: 6 and 4 make the total.",
      "Count on from 6: 7, 8, 9, ... one more step.",
    ],
    wrongFeedback:
      "Add the two group counts: 6 + 4. Every kid voted once, so the total is the sum of the groups.",
  },
  {
    n: 2, type: "short",
    question: "Liam asked 8 friends. 5 play soccer. How many do NOT play soccer?",
    answer: "3",
    hints: [
      "Liam asked 8 friends in all. Some play soccer. What do we do to find the rest?",
      "Start at 8 and take away the 5 soccer players.",
      "Count back from 8 five steps: 7, 6, 5, 4, ... one more step.",
    ],
    wrongFeedback:
      "Start with all 8 friends and take away the 5 who play soccer: 8 - 5.",
  },
  {
    n: 3, type: "mc",
    question: "Maya counts answers: red 4, blue 4, green 2. Which colour got the most votes?",
    choices: ["Red", "Blue", "Red and blue are tied"], answer: "Red and blue are tied",
    hints: [
      "Compare the three counts: 4, 4, and 2.",
      "The biggest count wins. Is there only one biggest count?",
      "Two colours share the same biggest count, 4. That is a tie.",
    ],
    wrongFeedback:
      "Red and blue both have 4 - the same count. When two groups are the same, they are tied for most.",
  },
  {
    n: 4, type: "short",
    question: "Our class asked: \"Do you have a pet?\" Yes: 7. No: 5. How many kids answered?",
    answer: "12",
    hints: [
      "Every kid said yes or no. How do we get the total?",
      "Add the two groups: 7 + 5.",
      "Count on from 7 five steps: 8, 9, 10, 11, ... one more step.",
    ],
    wrongFeedback:
      "Add the yes count and the no count: 7 + 5.",
  },
  {
    n: 5, type: "short",
    question: "Nine kids picked a snack. 4 picked apple, 3 picked banana. The rest picked grapes. How many picked grapes?",
    answer: "2",
    hints: [
      "How many kids picked apple or banana together?",
      "4 + 3 = 7 kids are counted. The grapes are what is left of the 9.",
      "Take 7 away from 9 and count what is left.",
    ],
    wrongFeedback:
      "First add the known groups: 4 + 3 = 7. Then take them away from 9: 9 - 7.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar asked 10 kids. His counts are: cats 6, dogs 6. What is wrong?",
    answer: "6 + 6 = 12, but only 10 kids answered. Omar's counts are wrong - the groups must add up to 10.",
    accept: ["6 + 6 = 12, not 10 - the counts are wrong", "The counts add to 12 but only 10 kids answered, so a count is wrong"],
    hints: [
      "Add Omar's two counts. What do you get?",
      "6 + 6 = 12 answers. But Omar asked only 10 kids.",
      "The groups must add up to the kids who answered - 10, not 12. So something in the counts is wrong.",
    ],
    wrongFeedback:
      "Count Omar's groups: 6 + 6 = 12 answers. But only 10 kids answered. A count must be wrong.",
  },
  {
    n: 7, type: "mc",
    question: "Twelve kids answered. Which count can be right?",
    choices: ["Red 5, blue 7", "Red 5, blue 6", "Red 8, blue 8"], answer: "Red 5, blue 7",
    hints: [
      "The right pair must add up to 12.",
      "Add each pair: 5 + 7, 5 + 6, 8 + 8.",
      "Only one pair makes exactly 12.",
    ],
    wrongFeedback:
      "The two groups must add to 12. Check each pair: 5 + 7 = 12. The others add to 11 and 16.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Our class data: apples 5, pears 3, plums 2. How many kids answered, and which fruit got the most?",
    answer: "10 kids answered; apples got the most", accept: ["10; apples", "10 kids; apples got the most", "10, apples"],
    hints: [
      "First find the total: add 5, 3, and 2.",
      "5 + 3 = 8, and 8 + 2 is the total.",
      "Then compare 5, 3, and 2. The biggest count names the fruit with the most.",
    ],
    wrongFeedback:
      "Add all three groups for the total: 5 + 3 + 2. Then compare the counts: 5 is the biggest.",
  },
];

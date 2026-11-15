// Quiz A - first attempt form (BC Grade 9, statistics: samples, bias and fair data)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG9U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a population in a statistical study?",
    choices: ["The part of a group that is actually studied", "The whole group you want information about", "A group chosen by lot", "The answers collected in a survey"], answer: "The whole group you want information about",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A village asks EVERY household about its water use. Asking everyone in the population is called a what?",
    answer: "A census", accept: ["census"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A random sample is one in which:",
    choices: ["The first members to arrive are chosen", "Members choose themselves", "Every member of the population has an equal chance of being chosen", "Every 10th member is chosen"], answer: "Every member of the population has an equal chance of being chosen",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A gym surveys only people leaving the gym about how much the town exercises, and concludes the town is very active. The main problem is:",
    choices: ["The sample is too large", "The sample does not represent the population", "The questions were too short", "A census was used"], answer: "The sample does not represent the population",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A website posts a poll that any visitor may choose to answer. What kind of sample does this produce? Name it.",
    answer: "A voluntary response sample", accept: ["voluntary response", "voluntary response sample", "voluntary sample"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which survey question is neutral (not leading)?",
    choices: ["Don't you think the cafeteria food is terrible?", "How do you feel about the new school schedule?", "Should the city waste more money on the arena?", "Isn't it obvious the park needs no changes?"], answer: "How do you feel about the new school schedule?",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which action is an ethics violation in survey research?",
    choices: ["Keeping responses anonymous", "Explaining the survey's purpose to participants", "Publishing a student's survey answers together with their name, without asking", "Reporting all the results, including ones you dislike"], answer: "Publishing a student's survey answers together with their name, without asking",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A phone company tests 5 phones chosen at random from a production run of 10,000. All 5 work, so the company claims every phone in the run works. Find the flaw in the claim.",
    answer: "The sample is too small to support a claim about all 10,000 phones", accept: ["sample too small", "The sample (5) is far too small to conclude about the whole population (10,000)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A study asks: \"Do Grade 9 students in BC get enough sleep?\" What is the population?",
    answer: "All Grade 9 students in BC", accept: ["Grade 9 students in BC", "all BC Grade 9 students"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A city surveys 20 voters chosen randomly from the city's voter list. (a) What is the sample? (b) Is the method biased or fair?",
    answer: "(a) The 20 voters surveyed (b) Fair", accept: ["the 20 voters; fair", "(a) 20 randomly chosen voters (b) fair (random)"],
    hints: ["", "", ""],
  },
];

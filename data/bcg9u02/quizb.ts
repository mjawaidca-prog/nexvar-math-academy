// Quiz B - parallel retake form (BC Grade 9, statistics: samples, bias and fair data)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG9U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a sample in a statistical study?",
    choices: ["The whole group you want information about", "The part of the population that is actually studied", "Every answer a survey receives", "A group that is always biased"], answer: "The part of the population that is actually studied",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What do we call a sample in which every member of the population has an equal chance of being chosen?",
    answer: "A random sample", accept: ["random sample", "random"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Asking the first 20 people who enter a mall about shopping habits is an example of:",
    choices: ["A random sample", "A systematic sample", "A census", "A convenience sample"], answer: "A convenience sample",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "The question \"Should the city waste money on fixing the library?\" is a problem because it is:",
    choices: ["Too long", "A leading question", "A census", "Anonymous"], answer: "A leading question",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What do we call a sample that systematically favours some members or answers over others, so its results do not represent the population?",
    answer: "A biased sample", accept: ["biased", "biased sample", "bias"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which of these is NOT ethical survey practice?",
    choices: ["Keeping responses anonymous", "Explaining the survey's purpose", "Pressuring people to answer", "Reporting all results honestly"], answer: "Pressuring people to answer",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A school of 1,200 students wants student opinion on cafeteria food. Which method gives the most trustworthy result?",
    choices: ["Asking the first 30 students in the cafeteria line", "Posting a voluntary online poll", "Choosing 60 names randomly from the full student list", "Asking the cooking class only"], answer: "Choosing 60 names randomly from the full student list",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A sports website's online poll finds 78% of voters call hockey Canada's best sport, and the site announces: \"78% of Canadians agree.\" Find the flaw in the announcement.",
    answer: "The voters are a voluntary, self-chosen sample of website visitors, not a representative sample of all Canadians", accept: ["voluntary response sample", "The sample is voluntary/online voters only - it does not represent all Canadians"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A veterinarian studies 30 dogs from the 400 dogs registered at her clinic to learn about all her patients. What is the population?",
    answer: "The 400 dogs registered at the clinic", accept: ["400 dogs", "all 400 dogs at the clinic"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In the veterinarian's study, she picks the 30 friendliest dogs. (a) What is the sample? (b) Is her method random? Answer yes or no.",
    answer: "(a) The 30 dogs studied (b) No", accept: ["30 dogs; no", "(a) the 30 friendliest dogs (b) no"],
    hints: ["", "", ""],
  },
];

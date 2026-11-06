// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U13-data-graphs.md (outcome 3ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U13_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dot plot shows how many minutes students read each day. Stacks: 10 minutes - 3 dots; 20 minutes - 5 dots; 30 minutes - 2 dots. How many students read for exactly 20 minutes?",
    answer: "5", accept: ["5 students"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A bar graph titled \"Vegetables Students Choose\" has an axis counting by 1s. The bars stop at: Corn - 9, Peas - 7, Carrots - 4, Beans - 6. How many students chose peas?",
    answer: "7", accept: ["7 students"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is a statistical question?",
    choices: [
      "What time does Sam eat lunch?",
      "Which lunch do students in our school like best?",
      "How many legs does a dog have?",
      "What is Mia's favourite lunch?",
    ],
    answer: "Which lunch do students in our school like best?",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A bar graph titled \"Vegetables Students Choose\" has an axis counting by 1s. The bars stop at: Corn - 9, Peas - 7, Carrots - 4, Beans - 6. How many more students chose corn than carrots?",
    answer: "5", accept: ["5 more students", "5 more"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A dot plot shows how many minutes students read each day. Stacks: 10 minutes - 3 dots; 20 minutes - 5 dots; 30 minutes - 2 dots. How many students are shown on the reading dot plot in all?",
    answer: "10", accept: ["10 students"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You read in a book that a cheetah runs faster than a lion. For you, is that first-hand or second-hand data?",
    answer: "Second-hand data", accept: ["Second-hand"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A dot plot shows how many minutes students read each day. Stacks: 10 minutes - 3 dots; 20 minutes - 5 dots; 30 minutes - 2 dots. On the reading dot plot, each dot stands for:",
    choices: ["1 student", "2 students", "10 students", "1 minute"],
    answer: "1 student",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A class voted: Swim - 8 students, Run - 6 students, Jump - 4 students. Ali says: \"18 students chose Jump, because 8 + 6 + 4 = 18.\" Find Ali's mistake and give the correct number for Jump.",
    answer:
      "Ali added all three counts and called the total Jump's count. 18 is the number of students who voted in all. Jump's own count is 4 students.",
    accept: ["Ali used the total (18) as Jump's count; Jump is 4 students", "Jump is 4 students, not 18", "4 students", "4", "Jump is 4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A winter count shows a picture of deep snow for one year and a picture of many buffalo for another year. What is this record telling its readers?",
    answer:
      "The winter count records the most important event of each year: the deep-snow year was a hard winter the community remembered, and the buffalo year was a year of plenty. Read in order, the pictures tell the story of the community's years.",
    accept: ["It records the most important event of each year", "One picture for each year's biggest event", "The most important event of each year"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A bar graph (axis counting by 1s) shows books borrowed this week. The bars stop at: Grade 1 - 5, Grade 2 - 8, Grade 3 - 6, Grade 4 - 9. (a) Which grade borrowed the most books? (b) How many books were borrowed in all?",
    answer: "(a) Grade 4, with 9 books. (b) 28 books in all.",
    accept: ["Grade 4; 28", "(a) Grade 4 (9) (b) 28 books", "Grade 4, 28"],
    hints: ["", "", ""],
  },
];

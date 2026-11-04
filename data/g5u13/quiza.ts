// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U13-frequency-mode.md (outcome AB-G5-5ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U13_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Sixteen students named their favourite recess spot. The answers, in order: Swing, Slide, Swing, Climbing, Slide, Swing, Sandbox, Climbing, Slide, Swing, Climbing, Slide, Sandbox, Swing, Climbing, Slide. What is the frequency of Slide? What is the frequency of Climbing?",
    answer: "Slide 5; Climbing 4", accept: ["Slide: 5; Climbing: 4", "5; 4"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A frequency table shows fruit in lunchboxes: Apple 8, Banana 5, Orange 8, Grapes 3. (a) How many students are shown? (b) How many students chose a fruit that is not Apple and not Orange?",
    answer: "(a) 24 (b) 8", accept: ["24; 8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Colours of cars counted in a parking lot: Silver 6, Black 9, White 6, Red 4. What is the mode?",
    choices: ["Silver", "Black", "White", "No mode"], answer: "Black",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Marbles were drawn from a bag and their colours recorded: Red 5, Blue 5, Green 5, Yellow 5. What is the mode? Explain your answer in one sentence.",
    answer: "No mode", accept: ["No mode - all four colours have the same frequency (5), so no colour is the most frequent"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which of these survey questions is open-ended?",
    choices: ["Circle one: Bus / Walk / Car", "How do you usually get to school?", "Is pizza your favourite food? Circle: Yes / No", "Choose one: Apple / Banana / Orange"], answer: "How do you usually get to school?",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A bar graph shows favourite animals. The frequency axis is marked in steps of 1. The Horse bar rises to 7; the Dog bar rises to 11; the Cat bar rises to 9; the Rabbit bar rises to 4. (a) How many students are shown? (b) What is the mode?",
    answer: "(a) 31 (b) Dog", accept: ["31; Dog"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The ages of book club members are shown in this stem-and-leaf plot: 0 | 8 9 / 1 | 0 2 2 5 / 2 | 1 - Key: 1|2 means 12 years old. List all the ages in order. How many members are in the club?",
    answer: "8, 9, 10, 12, 12, 15, 21; 7 members", accept: ["8, 9, 10, 12, 12, 15, 21 (7 members)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Looking at the plot in Q7, Noah says, \"The mode is 2, because the leaf 2 appears twice.\" Find Noah's mistake and write the correct mode.",
    answer: "12", accept: ["12 years old", "The mode is 12 - Noah reported the leaf as the mode; the leaf 2 sits in the stem-1 row, so it builds the value 12, which appears twice"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A juice seller will stock more of the most popular juice. One day's sales: Apple 13, Berry 13, Orange 8, Mango 4. She says, \"Apple is the mode, so I'll stock more apple juice.\" Is she fully correct? Justify your answer using the frequencies.",
    answer: "Not fully correct", accept: ["No - Apple and Berry tie at 13, so there are two modes; she should stock more of both juices, not apple alone", "Not fully correct - Apple and Berry tie at 13 (two modes)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A principal asks which club should meet first. The votes are shown as a dot plot: Art has 6 dots, Music has 6 dots, Coding has 9 dots, Drama has 3 dots. (a) How many students voted? (b) What is the mode? (c) Write one sentence the principal can say to justify the choice, using the mode and its frequency.",
    answer: "(a) 24 (b) Coding (c) Coding is the mode - 9 students chose it, more than any other club - so Coding will meet first", accept: ["(a) 24 (b) Coding"],
    hints: ["", "", ""],
  },
];

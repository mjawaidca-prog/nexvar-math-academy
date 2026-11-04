// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G5U13-frequency-mode.md (outcome AB-G5-5ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U13_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Sixteen students named their favourite sandwich. The answers, in order: Cheese, Turkey, Cheese, Veggie, Turkey, Cheese, Jam, Veggie, Turkey, Cheese, Jam, Turkey, Veggie, Cheese, Turkey, Jam. What is the frequency of Cheese? What is the frequency of Jam?",
    answer: "Cheese 5; Jam 3", accept: ["Cheese: 5; Jam: 3", "5; 3"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A frequency table shows pets at home: Dog 10, Cat 7, Fish 4, No pet 5. (a) How many students answered? (b) How many students have a pet of some kind?",
    answer: "(a) 26 (b) 21", accept: ["26; 21"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Colours of backpacks in a classroom: Navy 9, Grey 5, Pink 7, Camo 2. What is the mode?",
    choices: ["Grey", "Camo", "Navy", "No mode"], answer: "Navy",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Counters were taken from a box and their colours recorded: Red 4, Blue 4, Green 4, Yellow 4. What is the mode? Explain your answer in one sentence.",
    answer: "No mode", accept: ["No mode - all four colours have the same frequency (4), so no colour is the most frequent"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which of these survey questions is closed-list?",
    choices: ["What games do you like to play?", "Tell us your favourite game.", "Choose one: Tag / Soccer / Jump rope / Four square", "Why do you like recess?"], answer: "Choose one: Tag / Soccer / Jump rope / Four square",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A bar graph shows favourite flowers. The frequency axis is marked in steps of 1. The Rose bar rises to 6; the Tulip bar rises to 10; the Daisy bar rises to 10; the Lily bar rises to 5. (a) How many students are shown? (b) What is the mode - or modes?",
    answer: "(a) 31 (b) Two modes: Tulip and Daisy", accept: ["31; Tulip and Daisy (10 each)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The heights of sunflower seedlings are shown in this stem-and-leaf plot (heights in centimetres): 1 | 3 6 / 2 | 0 4 4 7 / 3 | 2 - Key: 2|4 means 24 cm. List all the heights in order. How many seedlings are shown?",
    answer: "13, 16, 20, 24, 24, 27, 32; 7 seedlings", accept: ["13, 16, 20, 24, 24, 27, 32 (7 seedlings)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Looking at the plot in Q7, Ava says, \"The mode is 4, because the leaf 4 appears most often.\" Find Ava's mistake and write the correct mode.",
    answer: "24 cm", accept: ["24", "The mode is 24 cm - Ava reported the leaf as the mode; the leaf 4 sits in the stem-2 row, so it builds the value 24, which appears twice"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An ice cream seller will stock more of the most popular flavour. One day's sales: Vanilla 14, Chocolate 10, Mint 6, Berry 10. He says, \"Vanilla is the mode, so I'll stock more vanilla.\" Is he correct? Justify your answer using the frequencies.",
    answer: "Correct", accept: ["Yes - Vanilla's frequency, 14, is the highest and no other flavour ties it, so Vanilla is the single mode", "Correct - Vanilla (14) is the single mode"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Students vote for a new club. The votes are shown as a dot plot: Robotics has 9 dots, Choir has 4 dots, Dance has 6 dots, Art has 5 dots. (a) How many students voted? (b) What is the mode? (c) Write one sentence the teacher can say to justify the choice, using the mode and its frequency.",
    answer: "(a) 24 (b) Robotics (c) Robotics is the mode - 9 students chose it, more than any other club - so Robotics will be the new club", accept: ["(a) 24 (b) Robotics"],
    hints: ["", "", ""],
  },
];

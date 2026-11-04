// Lesson U10 L1 - transcribed from curriculum/content/U10-L1-frequency-and-relative-frequency.md
import type { PracticeItem } from "../u04";

export const U10L1_GOAL =
  "I can find the frequency of an outcome from an experiment's results, and its relative frequency - the frequency divided by the total number of trials - written as a fraction in simplest form. I know the relative frequencies of all the outcomes add to 1.";

export const U10L1_VOCAB = [
  { term: "Outcome", def: "one possible result of an experiment, like \"the spinner lands on red\"." },
  { term: "Frequency", def: "how many times an outcome actually happened. If red landed 8 times, its frequency is 8." },
  { term: "Total trials", def: "how many times the experiment was done altogether. Every spin, toss, or draw counts as one trial." },
  { term: "Relative frequency", def: "the frequency compared with the total: relative frequency = frequency / total trials. It is a fraction of 1, like 8/20 = 2/5." },
];

export const U10L1_TEACHING = {
  workedExample:
    "A spinner was spun 20 times. Results: red landed 8 times, blue 7 times, green 5 times. Step 1: The frequencies are the counts: red 8, blue 7, green 5. Check the total trials: 8 + 7 + 5 = 20 - matches the 20 spins. Step 2: The relative frequency compares the count with the total. For red: 8 / 20, written as the fraction 8/20. Step 3: Simplify: 8/20 = 2/5. Say it plainly: frequency is a count; relative frequency is the count's share of the total.",
  selfExplanation: {
    prompt: "The relative frequency of red is 2/5, not 8, because...",
    choices: [
      "2/5 compares red's count (8) with the total trials (20)",
      "Fractions are always better than whole numbers",
    ],
    answer: "2/5 compares red's count (8) with the total trials (20)",
  },
  paired: "A coin was tossed 30 times: heads 17, tails 13. What is the relative frequency of tails? -> 13/30 (13 / 30; 13/30 is already in simplest form)",
  faded:
    "\"A die was rolled 24 times and 6 came up 9 times. Relative frequency of 6: 9/24 = ___/8.\" -> 3 (9/24 = 3/8)",
};

export const U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 25 draws from a bag (the counter was put back each time), blue was drawn 11 times. What is the frequency of blue?",
    answer: "11",
    hints: [
      "Is the question asking for a count, or for a share of the total?",
      "Frequency is the plain count of how many times the outcome happened.",
      "Blue happened 11 times, so its frequency is 11.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A spinner was spun 40 times. Yellow landed 12 times. What is the relative frequency of yellow, in simplest form?",
    answer: "3/10", accept: ["12/40", "0.3"],
    hints: [
      "Which two numbers make a relative frequency?",
      "Frequency / total trials: 12 / 40 -> 12/40. Now simplify by dividing both numbers by 4.",
      "12/40 = 3/10.",
    ],
    wrongFeedback:
      "The bottom number of a relative frequency is always the total number of trials - every spin, toss, or draw - not the count of one outcome.",
  },
  {
    n: 3, type: "mc",
    question: "An outcome happened 14 times in an experiment with 50 trials. Which number is its relative frequency?",
    choices: ["14", "14/50", "50", "14 + 50"],
    answer: "14/50",
    hints: [
      "A relative frequency is a share of the whole - which choice compares the count with the total?",
      "The denominator of a relative frequency is always the total trials.",
      "14/50 (which simplifies to 7/25).",
    ],
  },
  {
    n: 4, type: "short",
    question: "An experiment's results table shows: outcome A - 7 times, outcome B - 9 times, outcome C - 4 times. How many trials were there in total?",
    answer: "20 trials", accept: ["20"],
    hints: [
      "Where does the total trials number come from when it is not told to you?",
      "Add all the frequencies: every trial produced exactly one outcome.",
      "7 + 9 + 4 = 20.",
    ],
  },
  {
    n: 5, type: "short",
    question: "In a survey of 30 students, 12 said they walk to school. What is the relative frequency of \"walk to school\", in simplest form?",
    answer: "2/5", accept: ["12/30", "0.4"],
    hints: [
      "What is the frequency, and what is the total here?",
      "Frequency 12, total 30: 12/30. Divide both by 6 to simplify.",
      "12/30 = 2/5.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A die was rolled 36 times. The number 4 appeared 8 times. What is the relative frequency of rolling a 4, in simplest form?",
    answer: "2/9", accept: ["8/36"],
    hints: [
      "Build the fraction: which number goes on the bottom?",
      "The total trials (36) is the denominator: 8/36. Divide both numbers by 4.",
      "8/36 = 2/9.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "The relative frequencies of all the outcomes in an experiment always add up to:",
    choices: ["100", "The total number of trials", "1", "10"],
    answer: "1",
    hints: [
      "Think of the sport survey: 9/20 + 3/10 + 1/4. What did those shares add to?",
      "Together the outcomes cover every trial, so their shares make the whole.",
      "They add to 1 (the whole is 1, or 100%).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Leah watched the weather for 40 days. It rained on 15 days. Leah says: \"The relative frequency of rain is 15/40, so the answer is 15.\" Find her mistake and give the relative frequency.",
    answer: "3/8", accept: ["15/40 = 3/8", "3/8 (15 is only the frequency)"],
    hints: [
      "In \"15/40\", what does the 15 count, and what does the fraction as a whole mean?",
      "A relative frequency is the share - frequency / total - so it must be a fraction between 0 and 1.",
      "The relative frequency is 15/40 = 3/8; 15 by itself is just the frequency.",
    ],
    wrongFeedback:
      "15 is the frequency - the count. A relative frequency compares that count with the total trials, so it is the fraction 15/40 = 3/8: a share of 1.",
  },
  {
    n: 9, type: "short",
    question: "A marble was drawn from a bag (and put back each time) 60 times: green 24 times, red 21 times, blue 15 times. What is the relative frequency of red, in simplest form?",
    answer: "7/20", accept: ["21/60"],
    hints: [
      "Find red's frequency in the list, then the total - is the total given or must you add?",
      "Red's frequency is 21 and the total is given as 60: 21/60. Divide both by 3.",
      "21/60 = 7/20. (Check: 24 + 21 + 15 = 60.)",
    ],
    wrongFeedback:
      "21/60 is correct, but dividing both numbers by 3 gives 7/20 - the same share in its simplest form, which is easier to compare with other fractions.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - all outcomes + the adds-to-1 check",
    question: "A spinner was spun 80 times: purple landed 20 times, orange 36 times, white 24 times. a) Find the relative frequency of orange in simplest form. b) Add all three relative frequencies and say what they must equal.",
    answer: "9/20", accept: ["36/80 = 9/20", "9/20; the three add to 1", "9/20 (1/4 + 9/20 + 3/10 = 1)"],
    hints: [
      "For part (a): which frequency, over which total? For part (b): what must shares of one whole add to?",
      "Orange: 36/80, simplify by 4 -> 9/20. For the check, rewrite all three with denominator 20.",
      "5/20 + 9/20 + 6/20 = 20/20 = 1.",
    ],
  },
];

// Lesson U10 L1 - transcribed from curriculum/content/U10-L1-frequency-and-relative-frequency.md
import type { PracticeItem } from "../u04";
import type { U10LessonData } from "./index";

export const U10L1_GOAL =
  "I can find the frequency of an outcome from an experiment's results, and its relative frequency - the frequency divided by the total number of trials - written as a fraction in simplest form. I know the relative frequencies of all the outcomes add to 1.";

export const U10L1_VOCAB = [
  { term: "Outcome", def: "one possible result of an experiment, like \"the spinner lands on red\"." },
  { term: "Frequency", def: "how many times an outcome actually happened. If red landed 8 times, its frequency is 8." },
  { term: "Total trials", def: "how many times the experiment was done altogether. Every spin, toss, or draw counts as one trial." },
  { term: "Relative frequency", def: "the frequency compared with the total: relative frequency = frequency / total trials. It is a fraction of 1, like 8/20 = 2/5." },
];

export const U10L1_TEACHING: U10LessonData["teaching"] = {
  workedExample:
    "A spinner was spun 20 times. Results: red landed 8 times, blue 7 times, green 5 times. Step 1: The frequencies are the counts: red 8, blue 7, green 5. Check the total trials: 8 + 7 + 5 = 20 - matches the 20 spins. Step 2: The relative frequency compares the count with the total. For red: 8 / 20, written as the fraction 8/20. Step 3: Simplify: 8/20 = 2/5. Say it plainly: frequency is a count; relative frequency is the count's share of the total.",
  selfExplanation: {
    prompt: "The relative frequency of red is 2/5, not 8, because...",
    choices: [
      "2/5 compares red's count (8) with the total trials (20)",
      "Because the count is written over the number of different outcomes instead of the total trials",
      "Because relative frequency is the count with the total subtracted from it",
    ],
    answer: "2/5 compares red's count (8) with the total trials (20)",
  },
  paired: "A coin was tossed 30 times: heads 17, tails 13. What is the relative frequency of tails? -> 13/30 (13 / 30; 13/30 is already in simplest form)",
  faded:
    "\"A die was rolled 24 times and 6 came up 9 times. Relative frequency of 6: 9/24 = ___/8.\" -> 3 (9/24 = 3/8)",
  visuals: {
      workedExample: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 9], "yStep": 1, "bars": [{"label": "Red", "value": 8}, {"label": "Blue", "value": 7}, {"label": "Green", "value": 5}], "axisLabels": {"y": "landings in 20 spins"}, "caption": "The spinner's 20 spins as bars: red 8, blue 7, green 5 — and the bar heights check against the total: 8 + 7 + 5 = 20 spins. The bars are the FREQUENCIES (plain counts). A relative frequency is one bar's share of that total: for red, 8/20, which simplifies to 2/5."},
      paired: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 18], "yStep": 2, "bars": [{"label": "Heads", "value": 17}, {"label": "Tails", "value": 13}], "axisLabels": {"y": "tosses in 30"}, "caption": "The coin's 30 tosses as bars: heads 17, tails 13 (17 + 13 = 30 — every toss landed one way or the other). Tails' relative frequency is its bar over the total: 13/30, already in simplest form."},
  },
};

export const U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An experiment with a bag was run 40 times in total: red was drawn 14 times, blue was drawn 6 times, and green was drawn 20 times. a) What is the frequency of red? b) What is the relative frequency of blue, in simplest form?",
    answer: "(a) 14 (b) 3/20", accept: ["14; 3/20", "(a) 14 (b) 6/40 = 3/20"],
    hints: ["Which part asks for a count, and which asks for a share of the total?", "Frequency is a count; relative frequency is count over total trials.", "Red's count is 14; blue's share is 6/40 = 3/20."],
    wrongFeedback:
      "Read each part from the table in its own way: red's FREQUENCY is its count, 14. Blue's RELATIVE frequency compares its count with the total: 6/40 = 3/20. The two parts ask for different kinds of number.",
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
    wrongFeedback:
      "Relative frequency compares the count with the total trials: 14 happened out of 50 trials, so it is 14/50. The bare 14 is the frequency - the count alone.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 10], "yStep": 1, "bars": [{"label": "A", "value": 7}, {"label": "B", "value": 9}, {"label": "C", "value": 4}], "axisLabels": {"y": "times"}, "caption": "The results table as bars: A happened 7 times, B 9 times, C 4 times. The total number of trials is not printed anywhere — it is hiding in these three bars: every trial produced exactly one outcome, so add the three frequencies."},
    n: 4, type: "short",
    question: "An experiment's results table shows: outcome A - 7 times, outcome B - 9 times, outcome C - 4 times. How many trials were there in total?",
    answer: "20 trials", accept: ["20"],
    hints: [
      "Where does the total trials number come from when it is not told to you?",
      "Add all the frequencies: every trial produced exactly one outcome.",
      "7 + 9 + 4 = 20.",
    ],
    wrongFeedback:
      "The total trials are the sum of every outcome's count: 7 + 9 + 4 = 20 trials.",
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
    wrongFeedback:
      "Relative frequency = 12/30, and both numbers divide by 6: 12/30 = 2/5 in simplest form.",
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
    wrongFeedback:
      "Relative frequency = 8/36; divide top and bottom by 4 to get 2/9 in simplest form.",
  },
  {
    n: 7, type: "mc",
    question: "The relative frequencies of all the outcomes in an experiment always add up to:",
    choices: ["100", "The total number of trials", "1", "10"],
    answer: "1",
    hints: [
      "Together the outcomes cover every trial: their shares must make the whole. What do shares of one whole add to?",
      "Together the outcomes cover every trial, so their shares make the whole.",
      "They add to 1 (the whole is 1, or 100%).",
    ],
    wrongFeedback:
      "The outcomes cover every trial between them, so their shares must make the whole: relative frequencies always add to 1.",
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
    visual: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 26], "yStep": 2, "bars": [{"label": "Green", "value": 24}, {"label": "Red", "value": 21}, {"label": "Blue", "value": 15}], "axisLabels": {"y": "draws in 60"}, "caption": "The 60 draws as bars: green 24, red 21, blue 15 (the heights rebuild the total: 24 + 21 + 15 = 60). Red's relative frequency is the red bar over 60 — simplify it by dividing top and bottom by the same number."},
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
    visual: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 40], "yStep": 4, "bars": [{"label": "Purple", "value": 20}, {"label": "Orange", "value": 36}, {"label": "White", "value": 24}], "axisLabels": {"y": "landings in 80 spins"}, "caption": "The 80 spins as bars: purple 20, orange 36, white 24. Part (a) takes ONE bar — orange — over the total 80, simplified. Part (b) is the audit of the whole chart: write all three bars as shares of 80, and the three shares must rebuild the whole — they add to 1."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - all outcomes + the adds-to-1 check",
    question: "A spinner was spun 80 times: purple landed 20 times, orange 36 times, white 24 times. a) Find the relative frequency of orange in simplest form. b) Add all three relative frequencies and say what they must equal.",
    answer: "9/20; the three add to 1", accept: ["36/80 = 9/20", "9/20; the three add to 1", "9/20 (1/4 + 9/20 + 3/10 = 1)"],
    hints: [
      "For part (a): which frequency, over which total? For part (b): what must shares of one whole add to?",
      "Orange: 36/80, simplify by 4 -> 9/20. For the check, rewrite all three with denominator 20.",
      "5/20 + 9/20 + 6/20 = 20/20 = 1.",
    ],
    wrongFeedback:
      "Orange's relative frequency is 36/80 = 9/20 in simplest form. For the check, rewrite all three with denominator 20: 5/20 + 9/20 + 6/20 = 20/20 = 1 - shares of one whole must add to 1.",
  },
];

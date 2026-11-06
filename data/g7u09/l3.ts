// Lesson G7U09 L3 - transcribed from curriculum/content/G7U09-L3-effect-of-outliers.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U09L3_GOAL =
  "I can describe what an outlier does to the mean, median and mode.";

export const G7U09L3_VOCAB = [
  { term: "Outlier", def: "a value that is far away from the rest of the data, much greater or much less than the others." },
  { term: "Pulled", def: "how the mean moves toward an outlier, because the mean uses every value, including the extreme one." },
  { term: "Resistant", def: "a measure that barely changes when an outlier is added. The median and the mode are resistant; the mean is not." },
];

export const G7U09L3_TEACHING = {
  workedExample:
    "Test scores: 10, 12, 11, 13, 14. Step 1: Before the outlier: mean = 60 / 5 = 12; median = 12; mode: none. Step 2: Now a score of 60 is added (a perfect paper from a much harder test got mixed in). New data: 10, 11, 12, 13, 14, 60. Step 3: New mean = 120 / 6 = 20 - the mean leapt from 12 to 20, even though five of the six scores are 14 or less. The outlier pulled the mean up. Step 4: New median: the two middle values are 12 and 13, so the median is 12.5 - it barely moved. Mode: still none. Say it plainly: the mean feels every value, so it chases the outlier. The median only feels positions, so it stays with the pack.",
  selfExplanation: {
    prompt: "Why did the mean jump so much while the median barely moved?",
    choices: [
      "The mean adds the outlier into its total, but the median only depends on the middle position of the ordered list",
      "The median is always larger than the mean",
    ],
    answer: "The mean adds the outlier into its total, but the median only depends on the middle position of the ordered list",
  },
  paired:
    "Points per game: 3, 4, 5, 4, 6. Then a 40-point game is added. Find the mean, median and mode before and after. -> Before: mean 4.4, median 4, mode 4. After (3, 4, 4, 5, 6, 40): mean about 10.3, median 4.5, mode 4. The mean changed by far the most.",
  faded:
    "\"Data 20, 22, 24, 26 has mean 23 and median 23. Add the outlier 100: the new mean is 192 / 5 = ___ , and the new median is ___.\" -> new mean 38.4; new median 24",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0,
      max: 65,
      step: 5,
      points: [
        { value: 10, label: "10", tone: "ink" },
        { value: 11, label: "11", tone: "ink" },
        { value: 12, label: "12", tone: "ink" },
        { value: 13, label: "13", tone: "ink" },
        { value: 14, label: "14", tone: "ink" },
        { value: 60, label: "60 — the outlier", tone: "attention" },
      ],
      caption: "Five scores huddle at 10–14 and one sits far away at 60. The mean chases it (12 → 20); the median barely moves (12 → 12.5).",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0,
      max: 45,
      step: 5,
      points: [
        { value: 3, label: "3", tone: "ink" },
        { value: 4, label: "4", tone: "ink" },
        { value: 4, label: "4", tone: "ink" },
        { value: 5, label: "5", tone: "ink" },
        { value: 6, label: "6", tone: "ink" },
        { value: 40, label: "40 — the outlier", tone: "attention" },
      ],
      caption: "Before the 40-point game: mean 4.4, median 4, mode 4. After: the mean leaps to about 10.3 — the other two stay with the pack.",
    } satisfies VisualSpec,
  },
};

export const G7U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Identify the outlier in the data set 4, 6, 5, 7, 45, 6.",
    answer: "45",
    hints: [
      "Plot the values mentally on a number line: where is the big gap?",
      "Five values cluster between 4 and 7; one value sits far away from the cluster.",
      "45 is far greater than every other value - it is the outlier.",
    ],
    wrongFeedback:
      "Five values cluster between 4 and 7; one value, 45, sits far away from the cluster. A value far from the rest of the data is the outlier: 45.",
  },
  {
    n: 2, type: "short",
    question: "Data: 8, 9, 10, 11, 12. Find the mean. Then the value 40 is added - find the new mean.",
    answer: "Mean 10; new mean 15", accept: ["10; 15", "10, then 15"],
    hints: [
      "The mean needs a total and a count - and the count changes when a value is added.",
      "Before: total 50 over 5 values. After: the total grows by 40 and there are now 6 values.",
      "Before: 50 / 5 = 10. After: 90 / 6 = 15. The outlier pulled the mean up by 5.",
    ],
    wrongFeedback:
      "Recompute both means with the right count: before, 50 / 5 = 10; after 40 is added, the total is 90 over 6 values, so 90 / 6 = 15. The outlier pulled the mean up by 5.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 45,
      step: 5,
      points: [
        { value: 8, label: "8", tone: "ink" },
        { value: 9, label: "9", tone: "ink" },
        { value: 10, label: "10", tone: "ink" },
        { value: 11, label: "11", tone: "ink" },
        { value: 12, label: "12", tone: "ink" },
        { value: 40, label: "40 joins the data", tone: "attention" },
      ],
      caption: "Watch where the new point lands — far from the pack. Which summary will it drag?",
    } satisfies VisualSpec,
  },
  {
    n: 3, type: "short",
    question: "With the outlier included, find the median and the mode of 15, 16, 17, 16, 18, 2.",
    answer: "Median 16, mode 16", accept: ["16, 16", "Median = 16, mode = 16"],
    hints: [
      "Both answers come from the ordered list - write it first.",
      "Ordered: 2, 15, 16, 16, 17, 18. Six values means two middle values.",
      "Middle values are 16 and 16 -> median 16. Most frequent value: 16 -> mode 16. The outlier 2 changed neither.",
    ],
    wrongFeedback:
      "Order the list first (2, 15, 16, 16, 17, 18), then read position and frequency: the middle pair is 16 and 16, so the median is 16, and 16 appears twice, more than any other value, so the mode is 16. (No total is needed - neither measure uses one.)",
  },
  {
    n: 4, type: "short",
    question: "Five students logged their reading minutes one evening: 30, 35, 40, 35, 320. (One student counted a whole weekend by mistake.) Find the mean and the median, and say which one better describes a typical student's evening of reading.",
    answer: "Mean 92 minutes; median 35 minutes - the median is the better description", accept: ["92; 35; median", "Median (35 minutes)", "Mean = 92, median = 35, median is better"],
    hints: [
      "Compute both measures first - which one will the 320 hurt?",
      "Total = 30 + 35 + 40 + 35 + 320 = 460. Ordered list: 30, 35, 35, 40, 320.",
      "Mean = 460 / 5 = 92; median = 35. The median sits with the four ordinary values, so it describes a typical evening.",
    ],
    wrongFeedback:
      "The 320-minute entry drags the mean to 92 minutes - longer than four of the five real evenings. The median, 35 minutes, sits with the ordinary values, so the median describes a typical evening.",
  },
  {
    n: 5, type: "mc",
    question: "A very small outlier is added to a data set. What happens to the mean?",
    choices: [
      "It is pulled down toward the outlier",
      "It is pushed up, away from the outlier",
      "It never changes",
      "It becomes equal to the mode",
    ], answer: "It is pulled down toward the outlier",
    hints: [
      "The mean is an equal share of the total - what does a very small value do to the share?",
      "The small value adds little to the total but adds a full share to divide by, dragging the share down.",
      "The mean is pulled down toward the low outlier.",
    ],
    wrongFeedback:
      "The mean is an equal share of the total: a very small value adds almost nothing to the total but adds a full share to divide by, so the mean is pulled down toward the outlier.",
  },
  {
    n: 6, type: "short",
    question: "Data: 22, 24, 26, 28. (a) Find the mean. (b) The outlier 200 is added. Find the new median.",
    answer: "(a) Mean 25. (b) New median 26.", accept: ["25; 26", "Mean 25; new median 26"],
    hints: [
      "Part (b) needs the ordered list with 200 placed - where does it go?",
      "(a) Total = 22 + 24 + 26 + 28 = 100 over 4 values. (b) With 200 at the far right, the list has 5 values and a single middle.",
      "(a) 100 / 4 = 25. (b) The middle of 22, 24, 26, 28, 200 is 26.",
    ],
    wrongFeedback:
      "The median only cares about position in the ordered list. One new value at the end moves the middle by at most one place - that is why the median is called resistant.",
  },
  {
    n: 7, type: "short",
    question: "The heights of five plants (in cm) are 148, 150, 152, 150, 195. (The 195 is a sunflower that got mixed in with the tomato plants.) Find the median and the mode.",
    answer: "Median 150 cm, mode 150 cm", accept: ["150, 150", "150 cm, 150 cm"],
    hints: [
      "Both measures come from the ordered list - the outlier does not need to be removed first.",
      "Ordered: 148, 150, 150, 152, 195. Count in from both ends to the middle; tally the values.",
      "Middle value: 150 -> median 150. Most frequent: 150 -> mode 150. (For comparison, the mean is 159 - the outlier pulled it up.)",
    ],
    wrongFeedback:
      "From the ordered list (148, 150, 150, 152, 195): the middle value is 150, and 150 also appears most often. Median 150 cm, mode 150 cm - the outlier moved neither.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"The outlier doesn't matter. The mean of 5, 6, 7, 8, 104 is 8, the same as the median, so both measures agree.\" Find Sam's mistakes and give the correct mean and median.",
    answer: "Mean 26, median 7", accept: ["Mean = 26, median = 7", "26; 7"],
    hints: [
      "Check Sam's claims by computing: what is the total, and what is the middle of the ordered list?",
      "Total = 5 + 6 + 7 + 8 + 104 = 130. Ordered list: 5, 6, 7, 8, 104 - the middle value is the third one.",
      "Mean = 130 / 5 = 26; median = 7. Sam's \"agreement\" was invented - the two measures disagree by 19 because of the outlier.",
    ],
    wrongFeedback:
      "The mean is built from the total, and the outlier is part of the total. A single far-away value can drag the mean far from every typical value - compute it and see.",
  },
  {
    n: 9, type: "short",
    question:
      "A game app records coins collected in 5 rounds: 4, 6, 8, 6, 6. Find the mean, median and mode.",
    answer: "Mean 6, median 6, mode 6",
    accept: ["6, 6, 6"],
    hints: [
      "The mean needs a total; the median and mode come from the ordered list.",
      "Total = 4 + 6 + 8 + 6 + 6 = 30 over 5 rounds. Ordered list: 4, 6, 6, 6, 8.",
      "Mean = 30 / 5 = 6; median = 6 (the middle value); mode = 6 (it appears three times).",
    ],
    wrongFeedback:
      "All three agree on this set: the total is 30 over 5 rounds, so the mean is 6; the ordered list (4, 6, 6, 6, 8) has middle value 6; and 6 appears most often, so the mode is 6.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - outlier effect",
    question:
      "The same app adds a bonus round of 36 coins, so the data is now 4, 6, 8, 6, 6, 36. Find the new mean, median and mode. Which measure changed the most?",
    answer: "New mean 11, new median 6, new mode 6 - the mean changed the most",
    accept: ["11, 6, 6; the mean", "Mean 11, median 6, mode 6; mean"],
    hints: [
      "Recompute with 36 included: the total and the count both grow by one value.",
      "New total = 66 over 6 rounds. Ordered list: 4, 6, 6, 6, 8, 36 - now 6 values, so the median uses the two middle values.",
      "New mean = 66 / 6 = 11; median = 6 (the middle two are both 6); mode = 6. Only the mean chased the outlier.",
    ],
    wrongFeedback:
      "Recompute all three WITH the 36 included. New mean: the total is now 66 over 6 rounds, 66 / 6 = 11. New median: the ordered list is 4, 6, 6, 6, 8, 36, and the middle pair is 6 and 6, so 6. Mode: still 6. The mean changed the most - it is the only measure that chased the outlier.",
  },
];

// Lesson G8U11 L2 - transcribed from curriculum/content/G8U11-distribution-shape.md
import type { PracticeItem } from "../u04";
import type { G8U11LessonData } from "./index";

export const G8U11L2_GOAL =
  "I can choose the statistic that best typifies a data set - mean, median, or mode - and justify the choice from the distribution's shape: in a symmetric distribution the mean and median are equal; in a skewed distribution the mean is pulled toward the tail, so the median (or the mode, for categories) usually typifies better.";

export const G8U11L2_VOCAB = [
  { term: "Typical value", def: "a single number that fairly represents a whole data set; the statistic you would quote to describe \"how much, usually.\"" },
  { term: "Tail", def: "the stretched-out side of a skewed distribution, where the few far-away values sit." },
  { term: "Outlier", def: "a value that lies far from the rest of the data." },
  { term: "Pulled", def: "what happens to the mean when a tail or outlier drags it away from the pile of data, because the mean is calculated from EVERY value." },
];

export const G8U11L2_TEACHING: G8U11LessonData["teaching"] = {
  workedExample:
    "Ages of 9 chess club members: 11, 12, 12, 13, 13, 13, 14, 14, 15. Step 1: Shape first. Counts by age: 11: one, 12: two, 13: three, 14: two, 15: one - 1, 2, 3, 2, 1 mirrors around 13, so the distribution is symmetric. Step 2: Mean: sum = 11 + 12 + 12 + 13 + 13 + 13 + 14 + 14 + 15 = 117; 117 / 9 = 13. Step 3: Median: the 5th of 9 ordered values = 13. Mode: 13. Step 4: In a symmetric distribution the mean and median are EQUAL - both flags land on 13. Either statistic typifies this data honestly. Say it plainly: symmetry means the balance point (mean) and the middle value (median) are the same point. Choosing between them only becomes a real decision when the shape is skewed.",
  selfExplanation: {
    prompt: "Why do the mean and median agree here?",
    choices: [
      "The distribution is symmetric, so its balance point and its middle value are the same",
      "It is a coincidence that happens with ages",
      "Because both statistics are always equal for any data set with an odd count",
    ],
    answer: "The distribution is symmetric, so its balance point and its middle value are the same",
  },
  paired:
    "Heights of 9 plants (cm): 140, 145, 145, 150, 150, 150, 155, 155, 160. Find the mean and median, and say which statistic(s) typify the heights. -> Mean = 1350 / 9 = 150 cm; median = 150 cm. The distribution is symmetric (counts 1, 2, 3, 2, 1 around 150), so either typifies; the typical height is 150 cm.",
  faded:
    "\"Data: 6, 8, 8, 10, 10, 10, 12, 12, 14. Mean = 90 / 9 = ___; median = ___. The shape is symmetric, so the two statistics ___.\" -> 10; 10; agree (are equal)",
  visuals: {
    workedExample: {
      kind: "dotPlot",
      min: 11,
      max: 15,
      step: 1,
      stacks: [
        { value: 11, count: 1 },
        { value: 12, count: 2 },
        { value: 13, count: 3 },
        { value: 14, count: 2 },
        { value: 15, count: 1 },
      ],
      axisLabel: "Age (years)",
      caption: "The chess club's ages as a dot plot: counts 1, 2, 3, 2, 1, mirroring around 13 — symmetric. So the balance point and the middle value land on the same spot: mean = 117 / 9 = 13 and median = 13. In a symmetric distribution the two statistics agree.",
    },
    paired: {
      kind: "dotPlot",
      min: 140,
      max: 160,
      step: 5,
      stacks: [
        { value: 140, count: 1 },
        { value: 145, count: 2 },
        { value: 150, count: 3 },
        { value: 155, count: 2 },
        { value: 160, count: 1 },
      ],
      axisLabel: "Plant height (cm)",
      caption: "The plant heights plotted: counts 1, 2, 3, 2, 1 around 150 — symmetric again. Mean = 1350 / 9 = 150 cm and the median is 150 cm: either statistic typifies these heights honestly.",
    },
  },
};

export const G8U11L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Data: 2, 4, 4, 6, 6, 6, 8, 8, 10. Find the mean and the median.",
    answer: "Mean = 6; median = 6", accept: ["Mean = 6 (sum 54, 54 / 9); median = 6 (5th value). They are equal.", "6; 6", "Both are 6"],
    hints: [
      "Two statistics to find - which one needs the SUM first?",
      "Count the values: 9 of them. The median is the 5th. For the mean, add in pairs: (2+10) + (4+8) + (4+8) + (6+6) + 6.",
      "The sum is 54; divide by 9 for the mean, and read the 5th ordered value for the median - then compare them.",
    ],
    wrongFeedback:
      "Add carefully: 2+4+4+6+6+6+8+8+10 = 54, and 54 / 9 = 6. The median is the middle (5th) value, also 6. The counts 1, 2, 3, 2, 1 are symmetric - in a symmetric distribution the two statistics must agree, so use that as your check.",
    visual: {
      kind: "dotPlot",
      min: 2,
      max: 10,
      step: 2,
      stacks: [
        { value: 2, count: 1 },
        { value: 4, count: 2 },
        { value: 6, count: 3 },
        { value: 8, count: 2 },
        { value: 10, count: 1 },
      ],
      axisLabel: "Value",
      caption: "The data plotted: counts 1, 2, 3, 2, 1 — a symmetric pattern, so the mean and the median must agree; use that as your check. The mean needs the sum first (add in pairs); the median is the 5th of the 9 values.",
    },
  },
  {
    n: 2, type: "short",
    question: "Data: 3, 4, 4, 4, 5, 6, 29. Find the median and the mode.",
    answer: "Median = 4; mode = 4", accept: ["Median = 4 (4th of 7 values); mode = 4 (occurs 3 times)", "4; 4"],
    hints: [
      "Which statistic is about POSITION and which is about FREQUENCY?",
      "Order the values and count to the 4th (the middle of 7). Then tally how often each value occurs.",
      "The 4th value and the most frequent value are the same number here - it is the value that appears three times.",
    ],
    wrongFeedback:
      "Order the data first: 3, 4, 4, 4, 5, 6, 29 - the middle value is the 4th, which is 4. The mode is the most frequent value: 4 appears three times. (The mean, about 7.9, is not asked for - notice how the 29 would pull it away from the pile.)",
    visual: {
      kind: "dotPlot",
      min: 0,
      max: 30,
      step: 5,
      stacks: [
        { value: 3, count: 1 },
        { value: 4, count: 3 },
        { value: 5, count: 1 },
        { value: 6, count: 1 },
        { value: 29, count: 1 },
      ],
      axisLabel: "Value",
      caption: "The data plotted. One value — 29 — sits far from the pile; the rest huddle at 3–6. The median is about POSITION (count to the 4th of 7 ordered values); the mode is about FREQUENCY (read the tallest stack). Neither needs the 29's size.",
    },
  },
  {
    n: 3, type: "mc",
    question: "In a RIGHT-skewed distribution, which statement is true?",
    choices: ["mean < median", "mean = median", "mean > median", "the median is pulled into the tail"], answer: "mean > median",
    hints: [
      "In a skewed distribution, which statistic gets pulled toward the tail - the one using every value, or the middle one?",
      "Right skew = tail at HIGH values. The mean is dragged toward the tail, so it ends up on the high side of the median.",
      "Mean on the high side of the median means mean ___ median. Pick the option that says that.",
    ],
    wrongFeedback:
      "The tail pulls the MEAN - the statistic built from every value. In a right-skewed distribution the mean is dragged toward the high tail, past the median: mean > median. A describes left skew; B describes symmetry; in D it is the mean, not the median, that gets pulled.",
  },
  {
    n: 4, type: "short",
    question: "Quiz marks out of 10: 3, 8, 9, 9, 10, 10, 10. Is the mean bigger or smaller than the median? Give both numbers.",
    answer: "The mean is smaller: mean = 59 / 7 ≈ 8.4, median = 9", accept: ["Mean = 59 / 7 ≈ 8.4, median = 9. (Left-skewed: the low mark 3 pulls the mean down.)", "Smaller - mean about 8.4, median 9"],
    hints: [
      "Find the median first (the 4th of 7 ordered marks). Then the mean: the sum is 59 - divide by 7.",
      "The mark 3 sits far below the pile. Toward which statistic does a low far-away value pull - and does it pull it up or down?",
      "Mean ≈ 8.4, median 9 - state which is smaller and name the skew direction that explains it.",
    ],
    wrongFeedback:
      "Sum = 3+8+9+9+10+10+10 = 59, so the mean is 59 / 7 ≈ 8.4. The median is the 4th value, 9. 8.4 < 9 - the mean was pulled toward the tail, and this tail is on the low side (skewed left).",
    visual: {
      kind: "dotPlot",
      min: 0,
      max: 10,
      step: 1,
      stacks: [{ value: 3, count: 1 }, { value: 8, count: 1 }, { value: 9, count: 2 }, { value: 10, count: 3 }],
      axisLabel: "Quiz mark (out of 10)",
      caption: "The marks plotted: the pile sits at 8–10 and one mark, 3, trails far below. Find the median (the 4th of 7) and the mean (the sum is 59, over 7) — then say which is smaller, and which way the tail points to explain it.",
    },
  },
  {
    n: 5, type: "short",
    question: "Bus wait times on 7 mornings (minutes): 2, 3, 3, 4, 5, 6, 35. A student tells a friend, \"You'll usually wait about 8 minutes,\" using the mean. Is that a fair claim? Give a better typical value and justify it.",
    answer: "No - the median, 4 minutes, typifies a usual wait", accept: ["No. The mean (58 / 7 ≈ 8.3 min) is pulled up by the single 35-minute delay. The distribution is skewed right, so the median - 4 minutes - typifies a usual wait."],
    hints: [
      "Before judging the claim, compute the mean AND find the median.",
      "Six of the seven waits are 6 minutes or less. Does \"about 8\" describe those six mornings? Which value is responsible for the mean being 8?",
      "Median = the 4th ordered wait. Quote that as the typical wait, and name the 35-minute morning as what pulled the mean.",
    ],
    wrongFeedback:
      "Check what the mean is made of: one 35-minute morning contributes more than the four shortest waits combined. Six of the seven waits are 6 minutes or less, so \"about 8\" describes almost none of them. The median, 4, sits in the pile.",
    visual: {
      kind: "dotPlot",
      min: 0,
      max: 35,
      step: 5,
      stacks: [
        { value: 2, count: 1 },
        { value: 3, count: 2 },
        { value: 4, count: 1 },
        { value: 5, count: 1 },
        { value: 6, count: 1 },
        { value: 35, count: 1 },
      ],
      axisLabel: "Bus wait (minutes)",
      caption: "The seven mornings plotted. Six waits are 6 minutes or less; one morning — 35 minutes — stands far to the right. Before judging the 'about 8 minutes' claim, ask which single morning is responsible for dragging the mean up there, and which value sits in the pile.",
    },
  },
  {
    n: 6, type: "short",
    question: "Favourite recess activity in a class: Soccer 14 students, Tag 9, Reading 5, Drawing 2. Which statistic typifies the class's choice, and what is it?",
    answer: "The mode: Soccer (14 students)", accept: ["The MODE: Soccer (14 students). Activities are categories - there is no mean or median of \"soccer, tag, reading.\"", "Mode - Soccer"],
    hints: [
      "Can you add \"soccer + tag + reading\" and divide by 3? What goes wrong?",
      "These data are categories, not numbers. Which of the three statistics is DEFINED for categories?",
      "The typifying statistic is the most frequent category - the one with 14 students.",
    ],
    wrongFeedback:
      "Mean and median need numbers you can order and average; activities cannot be averaged. For categorical data the typifying statistic is the mode - the most-chosen category.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 16],
      yStep: 2,
      bars: [
        { label: "Soccer", value: 14 },
        { label: "Tag", value: 9 },
        { label: "Reading", value: 5 },
        { label: "Drawing", value: 2 },
      ],
      caption: "The class's choices as bars — every bar neutral, including the tallest. These data are categories, not numbers: you cannot add 'soccer + tag' and divide. Which of the three statistics is even DEFINED for categories, and which bar does it name?",
    },
  },
  {
    n: 7, type: "short",
    question: "Two samples come from the same garden. Sample A is symmetric: mean 22 cm, median 22 cm. Sample B is right-skewed: mean 26 cm, median 21 cm. In which sample do the mean and median agree, and what does the gap in the other sample tell you?",
    answer: "They agree in Sample A (symmetry). In Sample B the mean sitting 5 cm ABOVE the median tells you a tail of unusually tall plants is pulling the mean up - the median (21 cm) typifies Sample B better.",
    hints: [
      "Which sample has mean = median, exactly?",
      "Equal mean and median is the fingerprint of which shape - and Sample A is stated to have that shape.",
      "In Sample B the mean moved ABOVE the median. The mean always moves toward the tail - so where is B's tail, and which statistic stayed in the pile?",
    ],
    wrongFeedback:
      "Agreement between mean and median is the fingerprint of symmetry. A gap means a tail: whichever side the mean has moved toward is the side the tail is on. Here the mean moved UP, matching the right skew.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Dev says: \"The mean must be the best typical value because it uses ALL the data - the median just throws most of the data away.\" Use the data 5, 6, 6, 7, 8, 9, 40 to show why Dev's rule fails.",
    answer: "Median = 7", accept: ["7", "Median", "The median (7) typifies the data; the mean (about 11.6) is pulled up by the 40", "Mean = 81 / 7 ≈ 11.6, which is higher than 6 of the 7 values - it typifies almost nothing. Because the mean uses every value, the single 40 drags it up; the median (7) sits in the pile and typifies the data. Using all the data is exactly what makes the mean vulnerable to an extreme value."],
    hints: [
      "Test Dev's rule on the data: compute the mean (sum 81, divide by 7) and the median (4th value).",
      "How many of the 7 values are BELOW the mean you computed? Is a \"typical value\" allowed to sit above almost everything?",
      "The mean ≈ 11.6 is beaten by only the 40 itself. The value that sits in the pile is the median - state it, and say in one sentence why using every value hurt the mean here.",
    ],
    wrongFeedback:
      "Compute both statistics before judging. The mean comes out at about 11.6 - bigger than every value except the 40 itself. A \"typical value\" that is bigger than almost every value in the set is failing at its job. The median is not discarding data; it is locating the middle of it.",
    visual: {
      kind: "dotPlot",
      min: 5,
      max: 40,
      step: 5,
      stacks: [
        { value: 5, count: 1 },
        { value: 6, count: 2 },
        { value: 7, count: 1 },
        { value: 8, count: 1 },
        { value: 9, count: 1 },
        { value: 40, count: 1 },
      ],
      axisLabel: "Value",
      caption: "Dev's data, plotted: six values huddle between 5 and 9, and one value — 40 — sits far away. Now test his rule: compute the mean (the sum is 81, over 7) and count how many of the seven values fall BELOW it. A typical value that sits above almost everything is failing at its job — which statistic stays in the pile?",
    },
  },
  {
    n: 9, type: "short",
    question: "A hockey team scored these goals in 8 games: 1, 2, 2, 3, 3, 3, 4, 12. The coach says, \"We typically score about 3 goals a game.\" Is the coach's claim fair? Support your answer with two statistics.",
    answer: "Yes - the median is 3 and the mode is 3", accept: ["Yes. The median is 3 and the mode is 3, so \"about 3\" is supported twice. (The mean, 30 / 8 = 3.75, is pulled up somewhat by the 12-goal game.)"],
    hints: [
      "Which two statistics could support \"about 3\"? Find the median: average the 4th and 5th ordered values.",
      "Count frequencies: which score occurs most often?",
      "Median and mode both equal the coach's number - the claim is fair; mention what the 12-goal game did to the mean (about 3.75) as your supporting detail.",
    ],
    wrongFeedback:
      "Find the median (average of the 4th and 5th values: (3 + 3) / 2 = 3) and the mode (3, occurring three times). Both sit at 3 - the claim is fair. Only the mean drifts, toward the 12.",
    visual: {
      kind: "dotPlot",
      min: 0,
      max: 12,
      step: 1,
      stacks: [
        { value: 1, count: 1 },
        { value: 2, count: 2 },
        { value: 3, count: 3 },
        { value: 4, count: 1 },
        { value: 12, count: 1 },
      ],
      axisLabel: "Goals in a game",
      caption: "The team's 8 games plotted, with one 12-goal game far to the right. Support or challenge the coach with TWO statistics: the median (average the 4th and 5th ordered values) and the mode (the tallest stack). Mention what the 12 did to the third statistic, the mean.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Heights of 11 students (cm): 138, 142, 145, 147, 150, 150, 152, 155, 158, 160, 178. A new student asks how tall students in this class typically are. Give a typical value, name the statistic you chose, and justify the choice using the shape of the distribution.",
    answer: "Median = 150 cm", accept: ["Median = 150 cm. Most heights spread fairly evenly from 138 to 160, but 178 is far above the rest, stretching a tail to the right (right-skewed). The mean (1675 / 11 ≈ 152.3 cm) is pulled toward that tail; the median, 150 cm, sits in the pile and typifies the class better."],
    hints: [
      "Sketch the shape mentally: where do the heights pile, and which single height sits far away from the rest?",
      "A far-away high value makes a right tail. With a tail, pick the statistic that is NOT pulled: order the 11 heights and take the 6th.",
      "The 6th ordered height is your typical value. Justify: \"right-skewed, so the median typifies; the mean (about 152.3) is pulled toward 178.\"",
    ],
    wrongFeedback:
      "Justify from the SHAPE, not from habit. Ten heights cluster between 138 and 160, and one height sits far above them - that is a right tail. With a tail present, which statistic stays in the pile? Compute it: the 6th of 11 ordered values.",
    visual: {
      kind: "dotPlot",
      min: 135,
      max: 180,
      step: 5,
      stacks: [
        { value: 138, count: 1 },
        { value: 142, count: 1 },
        { value: 145, count: 1 },
        { value: 147, count: 1 },
        { value: 150, count: 2 },
        { value: 152, count: 1 },
        { value: 155, count: 1 },
        { value: 158, count: 1 },
        { value: 160, count: 1 },
        { value: 178, count: 1 },
      ],
      axisLabel: "Height (cm)",
      caption: "The 11 heights plotted. Ten spread fairly evenly from 138 to 160 — and one, 178, stretches far to the right: a right tail. With a tail present, choose the statistic that is NOT pulled: order the heights and take the 6th. Justify the choice from the shape, not from habit.",
    },
  },
];

// Lesson G8U11 L5 - transcribed from curriculum/content/G8U11-distribution-shape.md
import type { PracticeItem } from "../u04";
import type { G8U11LessonData } from "./index";

export const G8U11L5_GOAL =
  "I can put the whole unit together on fresh data: name a distribution's shape, choose and justify a typifying statistic, spot when a histogram's intervals are misleading, and build and read circle graphs - running the checks (percents to 100, angles to 360) every time.";

export const G8U11L5_VOCAB = [
  { term: "Distribution", def: "a whole data set together with how often each value occurs. Its pattern can be drawn as a dot plot, a bar graph, or a histogram." },
  { term: "Typical value", def: "a single number that fairly represents a whole data set; the statistic you would quote to describe \"how much, usually.\"" },
  { term: "Sector", def: "one slice of the circle, standing for one category." },
  { term: "Central angle", def: "the angle at the centre of the circle that opens up a sector; angle = percent x 360°." },
];

export const G8U11L5_TEACHING: G8U11LessonData["teaching"] = {
  workedExample:
    "Texts sent per day by 8 teens: 5, 8, 9, 10, 10, 11, 12, 60. Step 1: Shape: the values pile from 5 to 12 and one value trails far to the right - skewed right. Step 2: Predict before computing: right skew means the mean will be pulled ABOVE the median. Step 3: Median: average of the 4th and 5th values = (10 + 10) / 2 = 10. Mean: sum = 125; 125 / 8 = 15.6. Prediction confirmed: 15.6 > 10. Step 4: Decide: a \"typical\" teen in this group sends about 10 texts a day (the median). The mean (15.6) describes the one 60-text day more than the group.",
  selfExplanation: {
    prompt: "Why was it possible to predict mean > median before any calculation?",
    choices: [
      "The shape - a right tail always pulls the mean above the median",
      "The mean is always the bigger statistic",
      "Because the mode sits in the pile, and the mean must sit above the mode",
    ],
    answer: "The shape - a right tail always pulls the mean above the median",
  },
  paired:
    "Quiz scores: 45, 70, 75, 80, 82, 85, 88, 90, 95. Name the shape, find the mean and median, and choose the typifying value. -> Skewed left (tail at 45). Median = 82 (5th value). Mean = 710 / 9 ≈ 78.9. The median (82) typifies - the mean is pulled down toward the tail.",
  faded:
    "\"Data: 2, 3, 3, 4, 5, 30. Mean = 47 / 6 ≈ 7.8 and median = 3.5. The shape is skewed ___ and the better typical value is ___.\" -> right; the median (3.5)",
  visuals: {
    workedExample: {
      kind: "dotPlot",
      min: 0,
      max: 60,
      step: 10,
      stacks: [
        { value: 5, count: 1 },
        { value: 8, count: 1 },
        { value: 9, count: 1 },
        { value: 10, count: 2 },
        { value: 11, count: 1 },
        { value: 12, count: 1 },
        { value: 60, count: 1 },
      ],
      axisLabel: "Texts sent per day",
      caption: "The eight teens plotted: seven pile between 5 and 12 texts, and one — 60 — trails far to the right: skewed right. So predict before computing: the mean will be pulled ABOVE the median. It is — median 10, mean 125 / 8 ≈ 15.6 — and the median is the honest 'typical' here.",
    },
    paired: {
      kind: "dotPlot",
      min: 40,
      max: 100,
      step: 5,
      stacks: [
        { value: 45, count: 1 },
        { value: 70, count: 1 },
        { value: 75, count: 1 },
        { value: 80, count: 1 },
        { value: 82, count: 1 },
        { value: 85, count: 1 },
        { value: 88, count: 1 },
        { value: 90, count: 1 },
        { value: 95, count: 1 },
      ],
      axisLabel: "Quiz score",
      caption: "The quiz scores plotted: a high pile from 70 to 95 and one score, 45, trailing to the left — skewed left. The median is the 5th value, 82; the mean (710 / 9 ≈ 78.9) is pulled DOWN toward the tail, so the median typifies.",
    },
  },
};

export const G8U11L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dot plot of test scores has these stack heights by score band: 50-59: 1 dot; 60-69: 1 dot; 70-79: 2 dots; 80-89: 5 dots; 90-100: 6 dots. Describe the shape.",
    answer: "Skewed left", accept: ["Skewed left - the pile is at the high scores and the tail stretches toward the low scores", "skewed left"],
    hints: [
      "Read the stack heights in order, from the lowest band to the highest.",
      "Where is the pile, and which end has only 1 dot per band - the thin end (tail)?",
      "Heights 1, 1, 2, 5, 6: the tail is at the low end. The skew is named: skewed ___.",
    ],
    wrongFeedback:
      "Read the heights: 1, 1, 2, 5, 6 - they grow toward the high end. The thin part of the graph (the tail) is at the LOW end, and the skew is named for the tail: skewed left.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 7],
      yStep: 1,
      bars: [
        { label: "50–59", value: 1 },
        { label: "60–69", value: 1 },
        { label: "70–79", value: 2 },
        { label: "80–89", value: 5 },
        { label: "90–100", value: 6 },
      ],
      caption: "The test-score dot plot's stacks, drawn as bars over the score bands — all neutral. Read the heights from the lowest band to the highest: 1, 1, 2, 5, 6. Where is the pile, and which end is thin — the tail? The skew is named for the tail.",
    },
  },
  {
    n: 2, type: "short",
    question: "A distribution is perfectly symmetric. Its median is 42. What is its mean?",
    answer: "42", accept: ["42 - in a symmetric distribution the mean and median are equal"],
    hints: [
      "What does symmetry do to the mean and median - do they sit in different places or the same place?",
      "Picture the two flags on the number line from L2: in a symmetric distribution they land on the same spot.",
      "The mean equals the median, and the median is 42 - so the mean is ___.",
    ],
    wrongFeedback:
      "No calculation is needed: symmetry forces the balance point (mean) and the middle value (median) to be the same number.",
  },
  {
    n: 3, type: "short",
    question: "With histogram intervals of width 10, a data set shows ONE tall peak. With intervals of width 2, the SAME data shows TWO peaks. Explain how both pictures can be honest.",
    answer: "The wide intervals merge two nearby clusters into single bars, hiding the valley between them; the narrow intervals reveal the two clusters", accept: ["The wide intervals merge two nearby clusters into single bars, hiding the valley between them; the narrow intervals reveal the two clusters. Interval size changes the visible shape - the data itself never changed.", "Wide intervals hide the two clusters", "Interval width changes the shape"],
    hints: [
      "What changed between the two drawings: the data or the grouping?",
      "A width-10 bar covers five width-2 bars. If two peaks sit inside one wide bar with a valley between them, what does the wide bar show?",
      "The wide intervals MERGE the clusters and hide the valley; narrow intervals reveal them. Say exactly that.",
    ],
    wrongFeedback:
      "Nothing about the data changed between the two drawings - only the grouping did. A wide bar swallows a peak and the valley beside it together. This is why you ask about interval size before trusting a histogram's shape.",
  },
  {
    n: 4, type: "short",
    question: "A café's daily customer counts for a week: 30, 32, 35, 33, 31, 34, 210 (the last day was a festival). The owner says, \"We typically get about 58 customers a day\" - that is the mean. Critique the claim and give a better typical value.",
    answer: "The median - 33 customers - typifies a normal day", accept: ["The mean (405 / 7 ≈ 57.9) is pulled up by the festival day; the distribution is skewed right. The median - 33 customers - typifies a normal day."],
    hints: [
      "Sort the seven days first. Where do six of them live, and where is the seventh?",
      "The owner's 58 is the mean (405 / 7). Which single day is responsible for dragging it up?",
      "The middle (4th) sorted value is your typical day - quote it and name the shape (skewed right) as your reason.",
    ],
    wrongFeedback:
      "Sort the week: 30, 31, 32, 33, 34, 35, 210. Six of the seven days are 35 or fewer - \"about 58\" describes none of them. The middle value, 33, sits in the pile of ordinary days.",
    visual: {
      kind: "dotPlot",
      min: 0,
      max: 210,
      step: 30,
      stacks: [
        { value: 30, count: 1 },
        { value: 31, count: 1 },
        { value: 32, count: 1 },
        { value: 33, count: 1 },
        { value: 34, count: 1 },
        { value: 35, count: 1 },
        { value: 210, count: 1 },
      ],
      axisLabel: "Customers in a day",
      caption: "The café's week plotted — and the axis must stretch to 210 to hold the festival day, which squeezes the six ordinary days (30–35) into one tight pile at the left. That squeeze IS the story: 'about 58' describes none of the ordinary days. The middle sorted value sits in the pile.",
    },
  },
  {
    n: 5, type: "short",
    question: "In a circle graph, what central angle does a category with 65% of the data receive?",
    answer: "234°", accept: ["234"],
    hints: [
      "Angle = percent of what?",
      "The whole circle is 360°; take 65% of it. Split 65% into 50% + 15%.",
      "50% of 360° is 180°, and 15% is 54° - add them.",
    ],
    wrongFeedback:
      "The angle is the percent OF the full circle: 65% x 360° = 234°. The percent itself (65) is not the angle.",
  },
  {
    n: 6, type: "short",
    question: "Of 45 students, 18 chose art as their favourite subject. For a circle graph, find art's percent and central angle.",
    answer: "40%; 144°", accept: ["40%; 144° (18/45 = 40%; 40% x 360° = 144°)", "40% and 144°"],
    hints: [
      "Two conversions: count -> percent -> angle. What is the whole?",
      "Percent = 18/45 - simplify the fraction (divide by 9).",
      "18/45 = 40%; angle = 40% x 360°.",
    ],
    wrongFeedback:
      "Count -> percent first: 18 out of 45. Simplify: 18/45 = 2/5 = 40%. Then percent -> angle: 40% of 360°.",
  },
  {
    n: 7, type: "short",
    question: "Two samples are drawn from the same population. Sample A's shape is symmetric; Sample B's shape is right-skewed. For EACH sample, which statistic(s) typify it well - and why?",
    answer: "Sample A: the mean or the median; Sample B: the median", accept: ["Sample A: the mean or the median (they agree, by symmetry). Sample B: the median - the mean is pulled above it by the right tail, so the median stays in the pile."],
    hints: [
      "Answer sample by sample. For Sample A, what does symmetry guarantee about the mean and median?",
      "For Sample B, the tail is on the right. Which statistic gets dragged toward a tail?",
      "A: mean or median (equal). B: median - because the mean is pulled up by the tail. State both with the reason.",
    ],
    wrongFeedback:
      "Match the statistic to each sample's own shape, not to the population. Symmetry makes the choice free; a right tail disqualifies the mean because the tail drags it.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A histogram of plant heights uses intervals 0-4 cm, 5-9 cm, and 10-29 cm. The last bar is the tallest of the three. Leo concludes: \"Most plants are 10-29 cm tall - the distribution peaks there.\" Find the flaw in Leo's reasoning.",
    answer: "The intervals are not equal", accept: ["The intervals are not equal: the last interval spans 20 cm (10-29) while the others span 5 cm each, so its bar collects plants from a range four times as wide. Bar heights cannot be compared - and no peak can be claimed - until the histogram uses equal intervals."],
    hints: [
      "Before the bars - check the INTERVALS. How wide is each one?",
      "0-4 and 5-9 each span 5 cm; 10-29 spans 20 cm - four times as wide. What does a wider net catch?",
      "The last bar is tall because its interval collects four times the range. Leo's flaw: comparing bars of a histogram whose intervals are not equal.",
    ],
    wrongFeedback:
      "Check the intervals before the bars. A bar covering 20 cm of heights will almost always beat bars covering 5 cm, no matter what the data looks like. Remember the rule from L1: a histogram's shape can only be trusted when its intervals are equal.",
  },
  {
    n: 9, type: "short",
    question: "A circle graph shows lunch choices of 200 students. The central angles are: Pizza 126°, Salad 90°, Sandwich 90°, Soup 54°. How many students chose pizza?",
    answer: "70 students", accept: ["70"],
    hints: [
      "Reverse chain for Pizza: angle -> percent -> count. What is the whole?",
      "Percent = 126 / 360. Simplify: divide top and bottom by 3.6, or note 126 = 90 + 36 - that is 25% + 10%.",
      "Percent = 35%; count = 35% of 200 = 70.",
    ],
    wrongFeedback:
      "First check the graph is complete: 126 + 90 + 90 + 54 = 360. Then reverse the chain for Pizza: angle / 360° = 35%, and 35% of the whole (200) is the count.",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 126, label: "Pizza 126°" },
        { angle: 90, label: "Salad 90°" },
        { angle: 90, label: "Sandwich 90°" },
        { angle: 54, label: "Soup 54°" },
      ],
      caption: "The lunch circle graph, labelled with angles only; the whole is 200 students. First check the graph is complete: the angles sum to 360°. Then run the reverse chain for Pizza alone: angle / 360° = percent, and that percent of 200 is the count.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 4, 5, 5, 5, 6, 7, 43. (a) Find the mean, the median and the mode. (b) Which single value best typifies this data? Justify your answer using the shape of the distribution.",
    answer: "(a) Mean ≈ 10.7; median = 5; mode = 5. (b) Median (5)", accept: ["(a) Mean = 75 / 7 ≈ 10.7; median = 5; mode = 5. (b) The median or the mode (both 5). The distribution is skewed right - 43 is a long tail - so the mean (about 10.7) is pulled above every value except 43 itself and does not typify; 5 sits in the pile.", "(a) Mean = 75 / 7 ≈ 10.7; median = 5; mode = 5. (b) The median or the mode (5)"],
    hints: [
      "Compute all three: sum is 75 (divide by 7); median is the 4th ordered value; mode is the most frequent.",
      "Now the shape: six values huddle between 4 and 7 - where is 43, and what does it do to the mean?",
      "Mean ≈ 10.7 sits above everything except 43; the pile sits at 5. Your typifying value is the one in the pile - justify it with the words \"skewed right.\"",
    ],
    wrongFeedback:
      "Part (b) is decided by the shape, not by which statistic you like. Six values live between 4 and 7; one value sits at 43. Any statistic dragged toward 43 fails to typify the group - check where your candidate sits relative to the pile.",
    visual: {
      kind: "dotPlot",
      min: 0,
      max: 45,
      step: 5,
      stacks: [
        { value: 4, count: 1 },
        { value: 5, count: 3 },
        { value: 6, count: 1 },
        { value: 7, count: 1 },
        { value: 43, count: 1 },
      ],
      axisLabel: "Value",
      caption: "The data plotted: six values huddle between 4 and 7, and one — 43 — sits far to the right. Compute all three statistics for part (a); then let the SHAPE decide part (b): any statistic dragged toward 43 fails to typify the group, and the pile sits at 5.",
    },
  },
];

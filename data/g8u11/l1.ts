// Lesson G8U11 L1 - transcribed from curriculum/content/G8U11-distribution-shape.md
import type { PracticeItem } from "../u04";
import type { G8U11LessonData } from "./index";

export const G8U11L1_GOAL =
  "I can describe the shape of a distribution - symmetric, uniform, or skewed left or right - from a dot plot, bar graph or histogram described in words, and I can say how many peaks it has. I know the skew is named for its tail, and that changing a histogram's interval size can change the shape I see.";

export const G8U11L1_VOCAB = [
  { term: "Distribution", def: "a whole data set together with how often each value occurs. Its pattern can be drawn as a dot plot, a bar graph, or a histogram." },
  { term: "Symmetric", def: "a distribution whose left and right sides are mirror images around the centre." },
  { term: "Uniform", def: "a distribution where every value (or interval) occurs about equally often: the bars are all about the same height, with no peak." },
  { term: "Skewed", def: "a distribution with a long tail on one side. Skewed right: the tail stretches toward the high values. Skewed left: the tail stretches toward the low values. The skew is named for the TAIL, not for where the data piles up." },
];

export const G8U11L1_TEACHING: G8U11LessonData["teaching"] = {
  workedExample:
    "A dot plot shows quiz scores out of 80 for 10 students. The dots stack like this: score 60: 1 dot; 65: 2 dots; 70: 4 dots; 75: 2 dots; 80: 1 dot. Step 1: Read the heights left to right: 1, 2, 4, 2, 1. Step 2: The stacks climb to one peak at 70, then come down in the same pattern - the right side mirrors the left side around 70. Step 3: Name it: this distribution is symmetric, with one peak (unimodal). Say it plainly: shape is read from the PATTERN of the heights. A mirror pattern is symmetric; equal heights are uniform; a pile with a long tail on one side is skewed - and the name follows the tail.",
  selfExplanation: {
    prompt: "Why is the dot plot above called symmetric?",
    choices: [
      "The left and right sides mirror each other around the centre value 70",
      "Every score occurs the same number of times",
      "Because the tallest stack sits exactly in the middle of the plot",
    ],
    answer: "The left and right sides mirror each other around the centre value 70",
  },
  paired:
    "Books read last month, 12 students. Dots: 0 books: 2; 1 book: 2; 2 books: 2; 3 books: 2; 4 books: 2; 5 books: 2. Name the shape. -> Uniform - every stack is the same height (2), so there is no peak and no tail.",
  faded:
    "\"Waiting times at a clinic (minutes). Dots: 2 min: 4; 3 min: 3; 4 min: 2; 5 min: 1; 14 min: 1. Most dots are piled at the ___ values, and a long ___ stretches toward the high values, so the shape is skewed ___.\" -> low; tail; right",
  visuals: {
    workedExample: {
      kind: "dotPlot",
      min: 55,
      max: 85,
      step: 5,
      stacks: [
        { value: 60, count: 1 },
        { value: 65, count: 2 },
        { value: 70, count: 4 },
        { value: 75, count: 2 },
        { value: 80, count: 1 },
      ],
      axisLabel: "Quiz score (out of 80)",
      caption: "The dot plot from the worked example: stack heights 1, 2, 4, 2, 1. The stacks climb to one peak at 70, then come down in the same pattern — the right side mirrors the left around 70. Symmetric, with one peak.",
    },
    paired: {
      kind: "dotPlot",
      min: 0,
      max: 5,
      step: 1,
      stacks: [
        { value: 0, count: 2 },
        { value: 1, count: 2 },
        { value: 2, count: 2 },
        { value: 3, count: 2 },
        { value: 4, count: 2 },
        { value: 5, count: 2 },
      ],
      axisLabel: "Books read last month",
      caption: "Every stack the same height — 2 students at each count from 0 to 5 books. No peak, no tail: this distribution is uniform.",
    },
  },
};

export const G8U11L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dot plot shows pets per student: 0 pets: 2 dots; 1 pet: 5 dots; 2 pets: 5 dots; 3 pets: 2 dots. Describe the shape of the distribution.",
    answer: "Symmetric", accept: ["Symmetric - the heights 2, 5, 5, 2 mirror around the centre (between 1 and 2 pets)", "symmetric"],
    hints: [
      "What are the stack heights, in order, from 0 pets to 3 pets?",
      "Hold the list 2, 5, 5, 2 up to a mirror: does the right half copy the left half?",
      "The heights rise then fall in mirror image around the centre - name the shape that means \"mirror image.\"",
    ],
    wrongFeedback:
      "Read the heights left to right: 2, 5, 5, 2. The right side copies the left side - that mirror pattern is symmetry, not a tail. A skewed distribution keeps stretching in one direction; this one comes back down.",
    visual: {
      kind: "dotPlot",
      min: 0,
      max: 3,
      step: 1,
      stacks: [{ value: 0, count: 2 }, { value: 1, count: 5 }, { value: 2, count: 5 }, { value: 3, count: 2 }],
      axisLabel: "Pets per student",
      caption: "The dot plot from the question: stack heights 2, 5, 5, 2. Hold the list up to a mirror — does the right half copy the left half? Name the shape that mirror pattern means.",
    },
  },
  {
    n: 2, type: "mc",
    question: "Which dot plot shows a UNIFORM distribution?",
    choices: ["heights 1, 3, 6, 3, 1", "heights 4, 4, 3, 4, 4", "heights 7, 4, 2, 1, 1", "heights 1, 1, 2, 4, 7"], answer: "heights 4, 4, 3, 4, 4",
    hints: [
      "Which choice has NO stack clearly taller than the others?",
      "A: rises and falls like a hill. C and D: shrink steadily in one direction. Which list stays level?",
      "The level list is 4, 4, 3, 4, 4 - about-equal heights is the shape with no peak.",
    ],
    wrongFeedback:
      "Uniform means about equal heights everywhere - no peak and no tail. A is symmetric (mirror), C is skewed right (tail to the right), D is skewed left (tail to the left). Only B has all stacks about the same height.",
  },
  {
    n: 3, type: "short",
    question: "Test scores of 9 students: 40, 70, 85, 88, 90, 92, 95, 95, 100. Describe the shape, and say which way the tail points.",
    answer: "Skewed left", accept: ["Skewed left - the pile sits at the high scores and the tail points LEFT, toward the low scores (40 and 70)", "skewed left"],
    hints: [
      "Where do MOST of the scores sit - high or low?",
      "Which scores are far from the pile, and are they above it or below it?",
      "The far-away scores (40, 70) stretch toward the low end - the tail points left, and the skew takes the tail's direction.",
    ],
    wrongFeedback:
      "Most scores are high (85-100); only 40 and 70 stretch away, and they stretch toward the LOW end. The skew is named for where the tail points: the tail is on the left, so it is skewed left - even though the pile is on the right.",
  },
  {
    n: 4, type: "short",
    question: "A histogram of ages uses intervals 0-9, 10-19, 20-29, 30-39 and shows a clear peak at 10-19. The same data is redrawn with one wide interval 0-19 and another 20-39. What happens to the peak, and what does that tell you about histograms?",
    answer: "The peak disappears inside the wide 0-19 bar. Interval size changes the shape you can see, so a histogram's shape can only be trusted when the intervals are equal and sensibly sized.", accept: ["The peak disappears inside the wide 0-19 bar"],
    hints: [
      "The data is unchanged - what changed, the data or the grouping?",
      "The wide bar 0-19 now contains the old 0-9 bar, the peak bar 10-19, all merged. Can a merged bar still show a peak inside itself?",
      "The peak is hidden inside the wide bar - finish the sentence: \"Changing the interval size changed the ___ I can see.\"",
    ],
    wrongFeedback:
      "Nothing happened to the data - the peak is still in the data, but the wide interval mixes the peak with everything from 0 to 19, so the bar chart can no longer show it. Changing the grouping changed the visible shape.",
  },
  {
    n: 5, type: "short",
    question: "Two samples are taken from the SAME school population. Sample A (10 students) has a symmetric distribution of homework times centred at 30 min. Sample B (10 students) is skewed right. Can both samples honestly come from the same population? Explain.",
    answer: "Yes", accept: ["Yes. A sample is only part of the population, and samples vary - two samples of the same population can show different shapes.", "Yes - samples vary"],
    hints: [
      "Does a sample include EVERY student in the school?",
      "Sample A and Sample B contain different students. Can two different groups of 10 students from one school give different patterns?",
      "Samples vary - one population can honestly produce samples of different shapes. State that as your answer.",
    ],
    wrongFeedback:
      "Same population does not force same shape. Each sample is a different selection of students, and a small sample can easily come out symmetric while another comes out skewed. Shape describes the SAMPLE you collected.",
  },
  {
    n: 6, type: "mc",
    question: "A distribution has two clear peaks. It is called:",
    choices: ["unimodal", "bimodal", "uniform", "skewed"], answer: "bimodal",
    hints: [
      "How many peaks does the question describe?",
      "\"Uni-\" means one; which prefix means two?",
      "Two peaks -> the name is built from \"bi-\" + \"modal.\"",
    ],
    wrongFeedback:
      "Count the peaks: bi- means two. One peak is unimodal; uniform has no peak at all; skewed describes a one-sided tail, not the number of peaks.",
  },
  {
    n: 7, type: "short",
    question: "A histogram with equal intervals shows seedling heights: 0-4 cm: 2 plants; 5-9 cm: 6; 10-14 cm: 9; 15-19 cm: 4; 20-24 cm: 1. Describe the shape.",
    answer: "Skewed right", accept: ["Skewed right - the bars peak at 10-14 cm and shrink toward the higher intervals, with a tail stretching to 20-24 cm", "skewed right"],
    hints: [
      "List the bar heights in interval order.",
      "Where is the tallest bar, and do the bars shrink toward the high end or the low end?",
      "Heights 2, 6, 9, 4, 1 trail off toward the higher intervals - the tail points right; name the skew.",
    ],
    wrongFeedback:
      "Follow the heights: 2, 6, 9, 4, 1. The tall bars are at the low-to-middle intervals and the bars trail off toward the HIGH intervals. The tail points right, so the shape is skewed right.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 10],
      yStep: 1,
      bars: [
        { label: "0–4 cm", value: 2 },
        { label: "5–9 cm", value: 6 },
        { label: "10–14 cm", value: 9 },
        { label: "15–19 cm", value: 4 },
        { label: "20–24 cm", value: 1 },
      ],
      caption: "The seedling histogram as bars, all neutral — no bar is singled out. Follow the heights in interval order: 2, 6, 9, 4, 1. Where do the bars trail off — toward the high intervals or the low ones? The skew is named for the tail.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Marta looks at a dot plot where most dots are piled at the HIGH values, with a few dots trailing off at the LOW values. She says: \"It's skewed right, because that's where most of the data is - on the right.\" Find Marta's mistake and name the shape correctly.",
    answer: "Skewed left", accept: ["Marta named the skew for the PILE. Skew is named for the TAIL: the tail trails toward the low values (left), so the distribution is skewed LEFT.", "Skewed LEFT"],
    hints: [
      "In Marta's graph, where does the long thin part - the tail - stretch: toward high values or low values?",
      "Is skew named for the pile or for the tail? Check the vocabulary: \"skewed left: the tail stretches toward the low values.\"",
      "The tail here points to the low values (left). So the correct name is skewed ___.",
    ],
    wrongFeedback:
      "Check where the long, thin part of the graph stretches - that is the tail, and the skew takes its name from the tail. Here the tail points left, so the shape is skewed left, no matter where the pile sits.",
  },
  {
    n: 9, type: "short",
    question: "A goalie coach records goals allowed in 12 games: 0 goals: 4 games; 1 goal: 4 games; 2 goals: 2 games; 3 goals: 1 game; 6 goals: 1 game. Describe the shape of the distribution.",
    answer: "Skewed right", accept: ["Skewed right - the pile is at low values (0-1 goals in 8 of 12 games) and a tail stretches right to the 6-goal game", "skewed right"],
    hints: [
      "First check: do the game counts add to 12?",
      "Where is the pile - low goals or high goals? Which single game stretches far away from the pile?",
      "Pile at the low end, one game trailing to 6 at the high end: the tail points right, so the shape is skewed ___.",
    ],
    wrongFeedback:
      "Add up the games first (4 + 4 + 2 + 1 + 1 = 12). The stacks shrink as goals increase and one game trails far to the right at 6. A pile at the low end plus a tail at the high end is skewed right.",
    visual: {
      kind: "dotPlot",
      min: 0,
      max: 6,
      step: 1,
      stacks: [{ value: 0, count: 4 }, { value: 1, count: 4 }, { value: 2, count: 2 }, { value: 3, count: 1 }, { value: 6, count: 1 }],
      axisLabel: "Goals allowed in a game",
      caption: "The goalie's 12 games as a dot plot (check: 4 + 4 + 2 + 1 + 1 = 12). The pile sits at 0–1 goals and one game trails far away at 6. A pile at one end plus a tail at the other: name the shape — the name follows the tail.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Sixteen students timed (seconds) solving a puzzle: 1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19. Group the times into the equal intervals 0-4, 5-9, 10-14, 15-19. Give the frequency of each interval, then name the shape of the distribution.",
    answer: "4, 4, 4, 4; uniform", accept: ["Frequencies: 0-4: 4; 5-9: 4; 10-14: 4; 15-19: 4. The shape is UNIFORM - every interval has the same frequency.", "0-4: 4; 5-9: 4; 10-14: 4; 15-19: 4 - uniform"],
    hints: [
      "Go time by time: which interval does each of the 16 times belong to?",
      "Count in order: 0-4 gets 1, 2, 3, 4. Now count 5-9: 6, 7, 8, 9. Then 10-14 and 15-19.",
      "All four counts come out the same number - a distribution with equal frequencies everywhere has which shape?",
    ],
    wrongFeedback:
      "Sort each time into exactly one interval and count carefully: 0-4 holds 1, 2, 3, 4 (four times). Do the same for each interval before naming the shape - the shape comes from the counts, not from a guess.",
  },
];

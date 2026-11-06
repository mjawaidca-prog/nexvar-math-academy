// Lesson G4U12 L4 - transcribed from curriculum/content/G4U12-statistics-scale.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U12L4_GOAL =
  "I can compare two graphs of the SAME data and explain how the scale changes the story: a fair axis starts at 0 with equal steps, an axis that starts above 0 makes differences look bigger than they are, and different keys change how many symbols the same data needs.";

export const G4U12L4_VOCAB = [
  { term: "Axis", def: "the line along a bar graph that carries the scale labels (0, 5, 10, 15...)." },
  { term: "Exaggerate", def: "to make something look bigger or more important than it really is. A sneaky scale exaggerates differences." },
  { term: "Fair graph", def: "a bar graph whose axis starts at 0 and climbs in equal steps, so bar heights tell the truth about the amounts." },
  { term: "Effect", def: "what a choice DOES to the reader. The effect of starting an axis at 30 is that small differences look huge." },
];

export const G4U12L4_TEACHING = {
  workedExample:
    "Four friends read books this month: Ana 12, Ben 15, Cleo 11, Dan 14. GRAPH X (fair): the axis starts at 0 and climbs by 2s (0, 2, 4, ..., 16). The bars reach 12, 15, 11 and 14 - all four bars are tall, and Ben's bar is only a little taller than Ana's. GRAPH Y (sneaky): the axis starts at 10 and climbs by 1s (10, 11, 12, ..., 16). Now only the parts of the bars above 10 are visible: Ana's bar rises 2 units (12 - 10), Ben's rises 5 units (15 - 10), Cleo's 1 unit, Dan's 4 units. Ben's bar LOOKS more than twice as tall as Ana's - but Ben only read 15 books to Ana's 12, a difference of 3 books. Say it plainly: the data did not change - the STORY changed. Chopping the bottom off the axis exaggerates every difference. A fair graph starts at 0.",
  selfExplanation: {
    prompt: "In Graph Y, why does Ben look like a reading superstar?",
    choices: [
      "The bottom of every bar is cut away, so small differences look huge",
      "Because Graph Y uses newer data",
    ],
    answer: "The bottom of every bar is cut away, so small differences look huge",
  },
  paired: "In Graph Y, how many units does Dan's bar rise above the start, and how many books did Dan really read? -> 4 units visible (14 - 10); Dan really read 14 books",
  faded:
    "\"Cleo's bar in Graph Y rises ___ unit above the start, but Cleo really read ___ books. The missing bottom hides ___ books of every bar.\" -> 1; 11; 10",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 16], yStep: 2,
      bars: [
        { label: "Ana", value: 12 },
        { label: "Ben", value: 15, tone: "a" },
        { label: "Cleo", value: 11 },
        { label: "Dan", value: 14 },
      ],
      axisLabels: { y: "books" },
      caption: "Graph X, the fair graph: the axis starts at 0 and climbs by 2s, so all four bars are tall and Ben's is only a little taller than Ana's.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 16], yStep: 1,
      bars: [
        { label: "Ana", value: 12 },
        { label: "Ben", value: 15, tone: "a" },
        { label: "Cleo", value: 11 },
        { label: "Dan", value: 14 },
      ],
      axisLabels: { y: "books" },
      caption: "The same data on a fair by-1s axis: Dan's full bar reaches 14 — Graph Y's chopped axis would show only 4 of those units.",
    } satisfies VisualSpec,
  },
};

export const G4U12L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Books read this month: Ana 12, Ben 15, Cleo 11, Dan 14. Graph X: axis starts at 0, climbing by 2s to 16. Graph Y: axis starts at 10, climbing by 1s to 16. In Graph X (axis starting at 0), what value does Cleo's bar show?",
    answer: "11 books", accept: ["11"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 16], yStep: 2,
      bars: [
        { label: "Ana", value: 12 },
        { label: "Ben", value: 15, tone: "a" },
        { label: "Cleo", value: 11 },
        { label: "Dan", value: 14 },
      ],
      axisLabels: { y: "books" },
      caption: "In Graph X the whole bar is visible from 0 — read Ben's bar top against the by-2s labels.",
    },
    hints: [
      "Does changing the axis change the DATA, or only the drawing?",
      "Find Cleo in the data table; then find her bar top in Graph X against the 0-16 labels.",
      "Cleo's count in the table is 11, and Graph X's bar reaches the mark for 11.",
    ],
    wrongFeedback:
      "The VALUE a bar shows does not change between graphs - only its look does. Read Cleo's bar top against Graph X's labels.",
  },
  {
    n: 2, type: "short",
    question: "Books read this month: Ana 12, Ben 15, Cleo 11, Dan 14. Graph X: axis starts at 0, climbing by 2s to 16. Graph Y: axis starts at 10, climbing by 1s to 16. In Graph Y (axis starting at 10), how many units does Cleo's bar rise above the start, and how many units does Dan's bar rise?",
    answer: "Cleo: 1 unit; Dan: 4 units", accept: ["Cleo 1 unit, Dan 4 units", "1 unit; 4 units"],
    hints: [
      "\"Rises above the start\" means: how much of the bar is VISIBLE above the axis's first label?",
      "Graph Y starts at 10. Visible height = real count - 10, for each reader.",
      "Cleo: 11 - 10. Dan: 14 - 10.",
    ],
    wrongFeedback:
      "Subtract the axis START from each reader's real count. The visible height is what sticks up above 10.",
  },
  {
    n: 3, type: "mc",
    question: "Books read this month: Ana 12, Ben 15, Cleo 11, Dan 14. Graph X: axis starts at 0, climbing by 2s to 16. Graph Y: axis starts at 10, climbing by 1s to 16. Which graph is the fairer way to compare the four readers?",
    choices: ["Graph Y, because the bars look more different", "Graph X, because its axis starts at 0 with equal steps", "Both are equally fair"], answer: "Graph X, because its axis starts at 0 with equal steps",
    hints: [
      "A fair graph makes heights proportional to amounts. Which axis keeps the whole bar visible?",
      "Graph X starts at 0 with steps of 2, 2, 2...; Graph Y hides 0-10 and its effect is exaggeration.",
      "The fair one is the graph whose axis starts at 0 with equal steps.",
    ],
    wrongFeedback:
      "\"Looks more different\" is exactly the exaggeration trap. Fair means the heights are proportional to the real amounts, which needs a 0 start and equal steps.",
  },
  {
    n: 4, type: "short",
    question: "Books read this month: Ana 12, Ben 15, Cleo 11, Dan 14. Graph X: axis starts at 0, climbing by 2s to 16. Graph Y: axis starts at 10, climbing by 1s to 16. What is the REAL difference between the number of books Dan read and the number Cleo read?",
    answer: "3 books", accept: ["3"],
    hints: [
      "Ignore both drawings. Which two numbers from the data table do you need?",
      "Dan 14, Cleo 11.",
      "The difference is 14 - 11.",
    ],
    wrongFeedback:
      "Go back to the data table, not the graphs. Real differences are computed from real counts.",
  },
  {
    n: 5, type: "short",
    question: "Books read this month: Ana 12, Ben 15, Cleo 11, Dan 14. Graph Y's axis starts at 10. A student points at Graph Y and says, \"Ben read about five times as much as Ana - look at the bars!\" Use the real numbers to correct the student.",
    answer: "Ben read only 3 more books than Ana (15 vs 12)", accept: ["Ben read 15 books and Ana read 12, so Ben read only 3 more books - nowhere near five times as much. Graph Y hides the bottom 10 books of every bar, which is why the bars look so different."],
    hints: [
      "Test the claim arithmetically first: what would \"five times Ana\" actually be?",
      "Five times 12 is 60. Ben's real count is 15 - the claim collapses. Then find the mechanism: Graph Y's axis starts at 10.",
      "Your correction needs three numbers: Ana's real 12, Ben's real 15, and their real difference (15 - 12) - plus the hidden 10 at the axis start.",
    ],
    wrongFeedback:
      "Compare the claim with the data table: five times Ana's 12 would be 60 books. Did Ben read 60? Then explain where Graph Y's trick happens (the axis start).",
  },
  {
    n: 6, type: "short",
    question: "The same data - 20 students chose art class - is drawn in two pictographs. Graph C uses the key \"each symbol = 1 student\" and Graph D uses \"each symbol = 5 students.\" How many symbols are in the art row of Graph C, and how many in Graph D?",
    answer: "Graph C: 20 symbols; Graph D: 4 symbols", accept: ["20 symbols; 4 symbols", "Graph C 20 symbols, Graph D 4 symbols"],
    hints: [
      "Symbols = data / key, computed separately for each key.",
      "Graph C: 20 / 1. Graph D: 20 / 5.",
      "Graph C keeps all 20 as individual symbols; Graph D packs them into groups of 5, giving 4.",
    ],
    wrongFeedback:
      "Symbols = data / key. With a key of 1 nothing shrinks; with a key of 5 the 20 students pack into groups of 5.",
  },
  {
    n: 7, type: "mc",
    question: "Two bar graphs show the same data. Graph 1's axis steps are 0, 2, 4, 6, 8... Graph 2's axis steps are 0, 2, 5, 9, 13... What is wrong with Graph 2?",
    choices: ["Nothing - the labels are real numbers", "The steps are not equal, so bar heights cannot be compared fairly", "The numbers are too small"], answer: "The steps are not equal, so bar heights cannot be compared fairly",
    hints: [
      "Don't read the labels - read the GAPS between consecutive labels in each axis.",
      "Graph 1 gaps: 2, 2, 2, 2. Graph 2 gaps: 2, 3, 4, 4.",
      "A fair axis needs one repeated gap size; Graph 2 changes its gap, so equal height steps stop meaning equal amounts.",
    ],
    wrongFeedback:
      "Check the GAPS between labels, not the labels themselves: 2, 3, 4, 4 are not one steady step. Equal steps are what make heights honest.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam draws a bar graph of points scored: Red team 48 points, Blue team 52 points. His axis starts at 40. Sam says, \"Blue scored 3 times as many points as Red.\" Why is Sam wrong?",
    choices: ["Blue scored only 4 more points (52 vs 48) - the axis start makes it look bigger", "Sam is right - the taller bar means 3 times as many", "Blue scored fewer points than Red"], answer: "Blue scored only 4 more points (52 vs 48) - the axis start makes it look bigger",
    hints: [
      "Two different ratios are in play: visible-bar ratio and real-score ratio. Compute the visible heights first: what does each bar show ABOVE 40?",
      "Visible: Red 8, Blue 12. Real: 48 and 52. Even the visible ratio (12 to 8) is not 3-to-1 - and the real gap is 52 - 48.",
      "Sam's error: he read heights from a chopped axis as if they were scores; the true comparison is a 4-point difference.",
    ],
    wrongFeedback:
      "Separate two things: the heights you SEE (above the axis start) and the points actually SCORED (from the data). Compute both before judging Sam's \"3 times\" claim.",
  },
  {
    n: 9, type: "short",
    question: "Two pictographs show the same Saturday park data (60 visitors). Graph E uses the key \"each symbol = 10 people\" (6 symbols in the row). Graph F uses \"each symbol = 1 person\" (60 symbols). Which graph is easier to read, and why?",
    answer: "Graph E", accept: ["Graph E - 6 symbols can be counted at a glance and the key still recovers the exact count (6 x 10 = 60), while Graph F's 60 symbols are slow to count and easy to miscount. The data is identical; only the key differs."],
    hints: [
      "First confirm both graphs carry the same information: symbols x key for Graph E.",
      "Graph E: 6 x 10 = 60 - exact. Graph F: 60 symbols, also exact but a counting marathon.",
      "\"Easier\" = same accuracy, far less counting: the 6-symbol graph wins because its key fits the data's size.",
    ],
    wrongFeedback:
      "Easier means: accurate AND quick. Check that Graph E loses no information (symbols x key), then compare the counting work in each row.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Three students counted jump-rope jumps: Mia 34, Noah 38, Zoe 31. Graph 1 has an axis from 0 to 40 climbing by 10s. Graph 2 has an axis from 30 to 40 climbing by 1s (it starts at 30). (a) In which graph do the three bars look MOST alike in height? (b) A viewer of one graph says, \"Noah jumped way more than Zoe!\" Which graph most likely fooled the viewer, and what is the real difference between Noah's and Zoe's jumps?",
    answer: "(a) Graph 1 (b) Graph 2 - the real difference is 7 jumps", accept: ["(a) Graph 1 - with the full 0-40 scale, all three bars reach near the top and their small differences look small. (b) Graph 2 - starting at 30 hides most of every bar, so the visible heights (Noah 8 units, Zoe 1 unit) exaggerate wildly. The real difference is 38 - 31 = 7 jumps.", "Graph 1; Graph 2; 7 jumps", "(a) Graph 1 (b) Graph 2 - 7 jumps", "Graph 1. Graph 2; the real difference is 7 jumps"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 40], yStep: 10,
      bars: [
        { label: "Mia", value: 34 },
        { label: "Noah", value: 38, tone: "a" },
        { label: "Zoe", value: 31 },
      ],
      axisLabels: { y: "jumps" },
      caption: "Graph 1's full 0-to-40 scale: all three bars reach near the top, so their small differences look small.",
    },
    hints: [
      "For (a): in which graph is a 7-jump difference small compared with the whole axis? For (b): which graph hides most of every bar?",
      "Graph 1's scale runs to 40, so bars of 31-38 nearly fill it and look similar. Graph 2 starts at 30: visible heights are Mia 4, Noah 8, Zoe 1.",
      "(b) The fooled viewer saw Noah's 8 units against Zoe's 1 unit in Graph 2; the real difference is 38 - 31.",
    ],
    wrongFeedback:
      "(a) Ask where the differences are small COMPARED TO the whole scale. (b) Compute visible heights above the start (value - 30) for Graph 2, then check the real counts in the data. \"Way more\" must survive the subtraction 38 - 31.",
  },
];

// Lesson SKG5U01 L2 - SK G5 SP5.2 "Construct and interpret double bar graphs
// to draw conclusions." (construction, without technology, + conclusions)
import type { PracticeItem } from "../u04";
import type { SKG5U01LessonData } from "./index";

export const SKG5U01L2_GOAL =
  "I can build a double bar graph from data - choosing a fair scale and drawing both series - and use it to draw conclusions.";

export const SKG5U01L2_VOCAB = [
  { term: "Scale step", def: "the amount each line up the side of the graph is worth, like 3: 0, 3, 6, 9, ..." },
  { term: "Series", def: "one set of data on the graph. A double bar graph has two series, one for each colour of bar." },
  { term: "Conclusion", def: "something the graph shows, stated in words - like 'Grade 5 collected more in total'." },
];

export const SKG5U01L2_TEACHING: SKG5U01LessonData["teaching"] = {
  workedExample:
    "Two grades ran a recycling drive. The data (kilograms): Week 1 - Grade 4: 12, Grade 5: 15. Week 2 - Grade 4: 18, Grade 5: 16. Week 3 - Grade 4: 15, Grade 5: 20. Week 4 - Grade 4: 21, Grade 5: 19. To draw the double bar graph: (1) The biggest value is 21, so choose a scale that reaches past 21 - steps of 3 work: 0, 3, 6, ..., 24. (2) For each week, draw the Grade 4 bar and the Grade 5 bar side by side, both measured on the SAME scale. A bar for 15 kg is 15 / 3 = 5 scale steps tall. (3) Add a title and a legend saying which colour is Grade 4 and which is Grade 5. Both series MUST use the same scale, or the comparison is a lie.",
  selfExplanation: {
    prompt: "Why must both series on a double bar graph use the same scale?",
    choices: [
      "So the bars look tidy and even on the page",
      "So a taller bar means a bigger amount for both series",
      "Because the teacher's rubric gives a mark for matching scales on every graph you draw in class",
    ],
    answer: "So a taller bar means a bigger amount for both series",
  },
  paired:
    "Using the recycling data and a scale with steps of 5, how many steps tall is the bar for Grade 5 in Week 3 (20 kg)? -> 4 steps: 20 / 5 = 4.",
  faded:
    "With scale steps of 2, a bar for 18 kg is ___ steps tall. -> 9",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 24],
      yStep: 3,
      axisLabels: { y: "kilograms" },
      bars: [
        { label: "Week 1", value: 12 },
        { label: "Week 2", value: 18 },
        { label: "Week 3", value: 15 },
        { label: "Week 4", value: 21, tone: "a" },
      ],
      caption: "Grade 4's recycling bars, drawn on the scale of 3s from the worked example. In the finished double bar graph, a Grade 5 bar stands beside each of these - both series read on this same scale.",
    },
  },
};

export const SKG5U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "You are drawing a double bar graph for the recycling data. The biggest value is 21 kg. Which scale is the best choice?",
    choices: [
      "Steps of 1, going up to 100",
      "Steps of 3, going up to 24",
      "Steps of 50, going up to 200",
    ],
    answer: "Steps of 3, going up to 24",
    hints: [
      "The scale must reach past the biggest value, 21, without wasting the page.",
      "Steps of 50 jump from 0 to 50 - every bar would look tiny and equal. Steps of 1 to 100 make 100 lines.",
      "Steps of 3 reach 24, just past 21, with bars of clearly different heights.",
    ],
    wrongFeedback:
      "The scale has to fit the data: it must pass 21 kg but stay readable. Steps of 3 up to 24 do that. Steps of 50 squash every bar to the same tiny height, and steps of 1 up to 100 waste the page.",
  },
  {
    n: 2, type: "short",
    question: "Your scale has steps of 3. How many steps tall is the bar for Grade 5 in Week 1, which collected 15 kg?",
    answer: "5 steps", accept: ["5", "five steps"],
    hints: [
      "Divide the value by the step size.",
      "15 / 3 = ?",
      "15 / 3 = 5 steps.",
    ],
    wrongFeedback:
      "Bar height in steps = value / step size = 15 / 3 = 5 steps tall.",
  },
  {
    n: 3, type: "short",
    question: "In Week 2, Grade 4 collected 18 kg and Grade 5 collected 16 kg. Which grade collected more that week, and by how much?",
    answer: "Grade 4 by 2 kg", accept: ["Grade 4, by 2", "grade 4 by 2 kg", "Grade 4 by 2"],
    hints: [
      "Compare the Week 2 pair: 18 against 16.",
      "18 is Grade 4's bar, and it is bigger.",
      "Grade 4, by 18 - 16 = 2 kg.",
    ],
    wrongFeedback:
      "Week 2: Grade 4 has 18 kg and Grade 5 has 16 kg, so Grade 4 collected more, by 18 - 16 = 2 kg.",
  },
  {
    n: 4, type: "mc",
    question: "When you draw a double bar graph, the two bars in each pair must...",
    choices: [
      "Be measured on the same scale",
      "Be exactly the same height",
      "Both touch the top of the graph",
    ],
    answer: "Be measured on the same scale",
    hints: [
      "What makes the comparison between the two series fair?",
      "If the two colours used different scales, a shorter bar could secretly be the bigger amount.",
      "Both series share one scale - that is what makes the pairs comparable.",
    ],
    wrongFeedback:
      "Both series must be drawn on the SAME scale. Different scales would let a smaller amount draw a taller bar, which makes the graph lie. The bars certainly do not need equal heights.",
  },
  {
    n: 5, type: "short",
    question: "In Week 3, Grade 4 collected 15 kg and Grade 5 collected 20 kg. How many kilograms did the two grades collect together that week?",
    answer: "35 kg", accept: ["35", "thirty-five kg"],
    hints: [
      "Together means add the pair.",
      "15 + 20.",
      "15 + 20 = 35 kg.",
    ],
    wrongFeedback:
      "Add the Week 3 pair: 15 + 20 = 35 kg together.",
  },
  {
    n: 6, type: "short",
    question: "Grade 5's weekly amounts were: Week 1: 15 kg, Week 2: 16 kg, Week 3: 20 kg, Week 4: 19 kg. In which week did Grade 5 collect the most?",
    answer: "Week 3", accept: ["week 3", "the third week"],
    hints: [
      "Compare Grade 5's four values: 15, 16, 20, 19.",
      "The biggest value is 20.",
      "20 kg was Week 3.",
    ],
    wrongFeedback:
      "Grade 5's biggest bar is 20 kg, and that was Week 3 - ahead of Week 4's 19, Week 2's 16 and Week 1's 15.",
  },
  {
    n: 7, type: "mc",
    question: "Which question can the recycling double bar graph answer?",
    choices: [
      "How much did Grade 4 collect in Week 3?",
      "Why did Grade 5 collect more in Week 3?",
      "How tall is the recycling bin?",
    ],
    answer: "How much did Grade 4 collect in Week 3?",
    hints: [
      "A bar graph shows amounts. It does not explain reasons.",
      "Grade 4's Week 3 bar can be read right off the graph: 15 kg.",
      "Graphs answer 'how much' questions, not 'why' questions.",
    ],
    wrongFeedback:
      "The graph holds amounts, so it can answer 'how much did Grade 4 collect in Week 3?' (15 kg). It cannot say WHY Grade 5 did better, and the bin's height was never measured.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student draws the Grade 4 bars using scale steps of 2, but draws the Grade 5 bars using scale steps of 5. Then she says: 'Grade 5's bars look taller, so Grade 5 collected more.' What is the mistake in her graph?",
    answer: "The two series were drawn with different scales, so the bar heights cannot be compared",
    accept: [
      "She used different scales for the two series",
      "Both series must use the same scale",
      "Different scales make the comparison unfair - the taller-looking bar may not be the bigger amount",
    ],
    hints: [
      "Look at the scales, not the bars. What did she change between the two series?",
      "Steps of 2 for one series and steps of 5 for the other - the same height means different amounts.",
      "A double bar graph needs ONE scale shared by both series.",
    ],
    wrongFeedback:
      "She drew the two series on different scales (steps of 2 vs steps of 5), so bar heights mean different amounts for the two colours and cannot be compared at all. Both series must share the same scale - then taller really does mean more.",
  },
  {
    n: 9, type: "short",
    question: "Add Grade 4's four weekly amounts: 12, 18, 15, and 21. How many kilograms did Grade 4 collect in all?",
    answer: "66 kg", accept: ["66", "sixty-six kg"],
    hints: [
      "Add in pairs: 12 + 18 and 15 + 21, then combine.",
      "12 + 18 = 30 and 15 + 21 = 36.",
      "30 + 36 = 66 kg.",
    ],
    wrongFeedback:
      "Grade 4's total is 12 + 18 + 15 + 21 = 66 kg.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Grade 4's total for the recycling drive is 66 kg. Grade 5's weekly amounts are 15, 16, 20, and 19. (a) Which grade collected more in total? (b) By how many kilograms?",
    answer: "(a) Grade 5 (b) 4 kg",
    accept: ["Grade 5; 4 kg", "grade 5 by 4", "(a) Grade 5 (b) 4"],
    hints: [
      "First total Grade 5: 15 + 16 + 20 + 19.",
      "Grade 5's total is 70 kg. Compare with Grade 4's 66 kg.",
      "(a) Grade 5. (b) 70 - 66 = 4 kg.",
    ],
    wrongFeedback:
      "Grade 5's total is 15 + 16 + 20 + 19 = 70 kg, which is more than Grade 4's 66 kg - Grade 5 collected more, by 70 - 66 = 4 kg.",
  },
];

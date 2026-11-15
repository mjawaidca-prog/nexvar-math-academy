// Lesson BCG6U02 L1 - BC G6 "line graphs" (interpreting)
import type { PracticeItem } from "../u04";
import type { BCG6U02LessonData } from "./index";

export const BCG6U02L1_GOAL =
  "I can read a line graph: find the value at a point, spot where the data rises, falls or stays flat, and answer questions about how something changes over time.";

export const BCG6U02L1_VOCAB = [
  { term: "Line graph", def: "a graph that joins data points with line segments to show how a value changes over time." },
  { term: "Data point", def: "one plotted value on the graph, like (Wednesday, 15 °C) for a temperature graph." },
  { term: "Trend", def: "the overall direction the data moves: rising, falling, or staying the same." },
  { term: "Scale", def: "the equal steps marked along an axis, like counting by 2s up the temperature axis." },
];

const TEMP_GRAPH = {
  kind: "graph" as const,
  xRange: [0, 6] as [number, number],
  yRange: [0, 18] as [number, number],
  xStep: 1,
  yStep: 2,
  axisLabels: { x: "Day (Mon = 1, Tue = 2, Wed = 3, Thu = 4, Fri = 5)", y: "Temperature (°C)" },
  lines: [
    { p1: [1, 12] as [number, number], p2: [2, 14] as [number, number], tone: "a" as const },
    { p1: [2, 14] as [number, number], p2: [3, 15] as [number, number], tone: "a" as const },
    { p1: [3, 15] as [number, number], p2: [4, 13] as [number, number], tone: "a" as const },
    { p1: [4, 13] as [number, number], p2: [5, 16] as [number, number], tone: "a" as const },
  ],
  points: [
    { at: [1, 12] as [number, number], label: "12°" },
    { at: [2, 14] as [number, number], label: "14°" },
    { at: [3, 15] as [number, number], label: "15°" },
    { at: [4, 13] as [number, number], label: "13°" },
    { at: [5, 16] as [number, number], label: "16°" },
  ],
  caption: "Noon temperatures for one week: Mon 12 °C, Tue 14 °C, Wed 15 °C, Thu 13 °C, Fri 16 °C.",
};

const PLANT_GRAPH = {
  kind: "graph" as const,
  xRange: [0, 5] as [number, number],
  yRange: [0, 12] as [number, number],
  xStep: 1,
  yStep: 2,
  axisLabels: { x: "Week", y: "Height (cm)" },
  lines: [
    { p1: [1, 3] as [number, number], p2: [2, 5] as [number, number], tone: "a" as const },
    { p1: [2, 5] as [number, number], p2: [3, 8] as [number, number], tone: "a" as const },
    { p1: [3, 8] as [number, number], p2: [4, 10] as [number, number], tone: "a" as const },
  ],
  points: [
    { at: [1, 3] as [number, number], label: "3" },
    { at: [2, 5] as [number, number], label: "5" },
    { at: [3, 8] as [number, number], label: "8" },
    { at: [4, 10] as [number, number], label: "10" },
  ],
  caption: "A plant's height: Week 1: 3 cm, Week 2: 5 cm, Week 3: 8 cm, Week 4: 10 cm.",
};

export const BCG6U02L1_TEACHING: BCG6U02LessonData["teaching"] = {
  workedExample:
    "Read the noon-temperature graph. The points are Mon 12 °C, Tue 14 °C, Wed 15 °C, Thu 13 °C, Fri 16 °C. Step 1 (read a value): find Wednesday (x = 3), go up to the point, then across to the axis: 15 °C. Step 2 (read the changes): Mon to Tue rises 12 -> 14 (+2). Tue to Wed rises 14 -> 15 (+1). Wed to Thu FALLS 15 -> 13 (-2) - a segment that slopes down always means the value decreased. Thu to Fri rises 13 -> 16 (+3), the steepest rise of the week. Step 3 (summarize the trend): the week warms overall, with one cooler day on Thursday. A segment that stays level would mean the value did not change at all.",
  selfExplanation: {
    prompt: "The segment dropping from Wednesday to Thursday tells us...",
    choices: [
      "Thursday comes after Wednesday",
      "The temperature fell from Wednesday to Thursday",
      "The temperature on Thursday was the highest of the whole week, reaching sixteen degrees",
    ],
    answer: "The temperature fell from Wednesday to Thursday",
  },
  paired:
    "Use the same temperature graph. What was the temperature on Tuesday, and did it rise or fall from Tuesday to Wednesday? -> Tuesday was 14 °C, and it rose to 15 °C on Wednesday (+1).",
  faded:
    "\"On the temperature graph, the value on Friday is ___ °C. The only drop in the week happens from ___ to ___\" -> 16; Wednesday; Thursday",
  visuals: {
    workedExample: TEMP_GRAPH,
    paired: TEMP_GRAPH,
  },
};

export const BCG6U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Look at the noon-temperature graph. On which day was the temperature the highest?",
    answer: "Friday", accept: ["fri", "friday"],
    hints: [
      "Find the highest point on the graph.",
      "The highest point sits above x = 5.",
      "x = 5 is the fifth day of the week shown: Friday.",
    ],
    wrongFeedback:
      "Read the point heights: Mon 12, Tue 14, Wed 15, Thu 13, Fri 16. The highest value, 16 °C, is on Friday - Wednesday (15 °C) is close but lower.",
    visual: TEMP_GRAPH,
  },
  {
    n: 2, type: "short",
    question: "Look at the noon-temperature graph. What was the temperature on Wednesday?",
    answer: "15 °C", accept: ["15", "15 degrees", "15°C", "15 degrees Celsius"],
    hints: [
      "Wednesday is x = 3. Go up from 3 to the point, then across to the y-axis.",
      "The point above Wednesday is labelled with its value.",
      "Read the label on the Wednesday point.",
    ],
    wrongFeedback:
      "Wednesday is the third day (x = 3), and its point sits at 15 on the temperature axis: 15 °C. Thursday's 13 °C and Tuesday's 14 °C are the neighbouring points.",
    visual: TEMP_GRAPH,
  },
  {
    n: 3, type: "short",
    question: "Look at the noon-temperature graph. Between which two days did the temperature drop?",
    answer: "Wednesday to Thursday", accept: ["from Wednesday to Thursday", "Wed to Thu", "Wednesday and Thursday", "between Wednesday and Thursday"],
    hints: [
      "A drop shows as a segment sloping down.",
      "Only one segment in this graph goes down instead of up.",
      "The falling segment connects the points at x = 3 and x = 4.",
    ],
    wrongFeedback:
      "Follow the segments: up, up, DOWN, up. The only falling segment runs from Wednesday (15 °C) to Thursday (13 °C), so the temperature dropped from Wednesday to Thursday.",
    visual: TEMP_GRAPH,
  },
  {
    n: 4, type: "mc",
    question: "Look at the plant-height graph. How much did the plant grow between Week 1 and Week 4?",
    choices: ["5 cm", "7 cm", "8 cm", "10 cm"], answer: "7 cm",
    hints: [
      "Growth is the Week 4 height minus the Week 1 height.",
      "Week 1 is 3 cm and Week 4 is 10 cm.",
      "Compute: 10 - 3.",
    ],
    wrongFeedback:
      "Growth is a difference, not a single height: 10 cm (Week 4) - 3 cm (Week 1) = 7 cm of growth. The answer 10 cm is just the final height.",
    visual: PLANT_GRAPH,
  },
  {
    n: 5, type: "short",
    question: "Look at the plant-height graph. In which week did the plant reach 8 cm?",
    answer: "Week 3", accept: ["week 3", "3"],
    hints: [
      "Find 8 on the height axis and move across to the point at that height.",
      "The point at height 8 sits above x = 3.",
      "x = 3 means the third week.",
    ],
    wrongFeedback:
      "The point at height 8 cm is above Week 3 on the x-axis. In Week 2 the plant was 5 cm, and by Week 4 it was 10 cm - 8 cm happens at Week 3.",
    visual: PLANT_GRAPH,
  },
  {
    n: 6, type: "short",
    question: "A line graph shows a puppy's mass: Week 1: 2 kg, Week 2: 3 kg, Week 4: 5 kg. Between Week 2 and Week 4, how much mass did the puppy gain?",
    answer: "2 kg", accept: ["2", "2 kilograms"],
    hints: [
      "Gain is the later mass minus the earlier mass.",
      "Week 4 is 5 kg and Week 2 is 3 kg.",
      "Compute: 5 - 3.",
    ],
    wrongFeedback:
      "The gain is 5 kg - 3 kg = 2 kg. Adding the two masses (8 kg) or reporting the Week 4 mass alone (5 kg) does not answer how much was gained between the two weeks.",
  },
  {
    n: 7, type: "mc",
    question: "Which question can a line graph of daily noon temperatures NOT answer?",
    choices: ["What was Tuesday's temperature?", "Which day was the coldest?", "What is the temperature right now, this second?", "Did the week get warmer overall?"], answer: "What is the temperature right now, this second?",
    hints: [
      "A line graph only knows the values that were recorded and plotted.",
      "The graph holds one noon reading per day - nothing between those readings.",
      "Pick the question about a moment that was never recorded.",
    ],
    wrongFeedback:
      "The graph records one noon temperature per day. It can answer questions about those recorded days, but it holds no information about this exact second - that moment was never measured or plotted.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A line graph shows savings: Week 1: $10, Week 2: $20, Week 3: $25. Kim says: \"The steepest climb was from Week 2 to Week 3.\" Find Kim's mistake: between which two weeks was the climb really steepest?",
    answer: "Week 1 to Week 2", accept: ["from Week 1 to Week 2", "Weeks 1 to 2", "week 1 to week 2", "between Week 1 and Week 2"],
    hints: [
      "Steepest means the biggest change. Compute both changes.",
      "Week 1 to Week 2: $20 - $10 = +$10. Week 2 to Week 3: $25 - $20 = +$5.",
      "Compare +$10 with +$5 - which climb is bigger?",
    ],
    wrongFeedback:
      "Steepness is about the size of the change, not the height reached. Week 1 to Week 2 climbed $10, while Week 2 to Week 3 climbed only $5, so the steepest climb was from Week 1 to Week 2.",
  },
  {
    n: 9, type: "short",
    question: "A line graph of ice cream sales rises steadily from May to August, then falls steadily until November. In which month were sales the highest?",
    answer: "August", accept: ["august", "Aug"],
    hints: [
      "Sales rise until one month, then start falling. The peak is the turning point.",
      "The highest point of the graph is where rising switches to falling.",
      "The switch happens at the end of the rising stretch: which month is that?",
    ],
    wrongFeedback:
      "The peak of the graph is where the rise turns into a fall. Sales rise until August and fall after it, so August - the turning point - has the highest sales.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Maya graphed her reading minutes: Day 1: 10, Day 2: 15, Day 3: 15, Day 4: 20. (a) On which day did she read the most? (b) Between which two days did her minutes stay exactly the same?",
    answer: "(a) Day 4 (b) Day 2 to Day 3", accept: ["day 4; day 2 to day 3", "(a) Day 4. (b) Day 2 to Day 3 - both days show 15 minutes, a flat segment."],
    hints: [
      "For (a): find the biggest value in the list. For (b): find two neighbouring days with equal values.",
      "(a) The values are 10, 15, 15, 20 - the biggest is last. (b) Two days in a row show 15.",
      "Write both answers: (a) the day with 20 minutes; (b) the pair of days that both show 15.",
    ],
    wrongFeedback:
      "Part (a): the values are 10, 15, 15, 20, so the most reading was on Day 4. Part (b): Day 2 and Day 3 both show 15 minutes - equal neighbours make a flat segment, so the minutes stayed the same from Day 2 to Day 3.",
  },
];

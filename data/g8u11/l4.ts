// Lesson G8U11 L4 - transcribed from curriculum/content/G8U11-distribution-shape.md
import type { PracticeItem } from "../u04";
import type { G8U11LessonData } from "./index";

export const G8U11L4_GOAL =
  "I can analyze a circle graph to solve problems: turn a sector's angle or percent back into a count when I know the whole, find a missing category, and compare two representations of the same data - knowing that a percent only becomes a count through its own whole, so the same percent in two graphs can stand for different counts.";

export const G8U11L4_VOCAB = [
  { term: "Representation", def: "a way of showing data: a table, a bar graph, a circle graph, a histogram. Each representation shows some things well and hides others." },
  { term: "Whole", def: "the total the full circle stands for (for example, all 600 students in a school). You must know the whole to turn a percent into a count." },
  { term: "Estimate", def: "to read an approximate value from a graph when exact numbers are not labelled, using benchmarks like 25% (a quarter of the circle, 90°)." },
];

export const G8U11L4_TEACHING: G8U11LessonData["teaching"] = {
  workedExample:
    "A circle graph shows how the 600 students of a school get to school. Sectors: Walk 30% (108°), Bus 45% (162°), Car 15% (54°), Bike 10% (36°). Step 1: A percent becomes a count only through the WHOLE: count = percent x whole. Step 2: Walk: 30% of 600 = 180. Bus: 45% of 600 = 270. Car: 15% of 600 = 90. Bike: 10% of 600 = 60. Step 3: Check: 180 + 270 + 90 + 60 = 600 - the counts rebuild the whole. Step 4: Working from an ANGLE instead: percent = angle / 360°. A sector of 162° is 162/360 = 45% - then proceed as above. Say it plainly: a circle graph by itself speaks in SHARES. Counts live one step away, through the whole - and if you don't know the whole, counts cannot be recovered at all.",
  selfExplanation: {
    prompt: "Why can't you find HOW MANY students walk from the circle graph alone, without being told the school has 600 students?",
    choices: [
      "The graph gives shares of a whole; turning a share into a count requires knowing the size of the whole",
      "Circle graphs are not allowed to show walking",
      "Because the graph's percents only work for the class that made the graph",
    ],
    answer: "The graph gives shares of a whole; turning a share into a count requires knowing the size of the whole",
  },
  paired:
    "A circle graph of 300 students: Bus 40%, Walk 35%, Car 25%. Find how many students each sector stands for. -> Bus 120, Walk 105, Car 75 (sum 300)",
  faded:
    "\"A sector has a central angle of 108°. Its percent is 108 / 360 = ___%. Out of 500 students, that sector stands for ___ students.\" -> 30%; 150",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [
        { angle: 108, label: "Walk 30%" },
        { angle: 162, label: "Bus 45%" },
        { angle: 54, label: "Car 15%" },
        { angle: 36, label: "Bike 10%" },
      ],
      caption: "The school's circle graph: Walk 30%, Bus 45%, Car 15%, Bike 10%. By itself the graph speaks only in SHARES — counts live one step away, through the whole: count = percent × 600. That step gives Walk 180, Bus 270, Car 90, Bike 60, and the counts check: they rebuild 600.",
    },
    paired: {
      kind: "circle",
      sectors: [{ angle: 144, label: "Bus 40%" }, { angle: 126, label: "Walk 35%" }, { angle: 90, label: "Car 25%" }],
      caption: "A circle graph of 300 students: Bus 40%, Walk 35%, Car 25%. Turn each share into a count through the whole (300): Bus 120, Walk 105, Car 75 — and check that the counts rebuild the whole.",
    },
  },
};

export const G8U11L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A sector of a circle graph has a central angle of 90°. What percent of the data does it stand for?",
    answer: "25%", accept: ["25"],
    hints: [
      "You are going backwards: from an angle to a percent. What is the whole, in degrees?",
      "Percent = angle / 360°. 90° is a familiar fraction of a circle - a quarter turn.",
      "A quarter as a percent: 1/4 = 0.25 = ___%.",
    ],
    wrongFeedback:
      "Work backwards: percent = angle / 360°. 90° is a quarter of the full circle - and a quarter as a percent is 25%.",
  },
  {
    n: 2, type: "short",
    question: "A school has 240 students. In its circle graph, 35% of students take the bus. How many students take the bus?",
    answer: "84 students", accept: ["84"],
    hints: [
      "What is the whole for this percent?",
      "Count = percent x whole. Use the 10% anchor: 10% of 240 = 24.",
      "35% = 3 x 10% + 5%: 3 x 24 = 72, plus half of 24 = 12. Add them.",
    ],
    wrongFeedback:
      "The percent needs its whole: 35% x 240. Compute in parts: 10% of 240 is 24, so 35% is 3 x 24 + 12 = 84.",
  },
  {
    n: 3, type: "mc",
    question: "Which representation answers the question \"What SHARE of the school's students chose hockey?\" most directly?",
    choices: ["A list of every student's name", "A circle graph", "A bar graph of counts with no total given", "A dot plot of shoe sizes"], answer: "A circle graph",
    hints: [
      "The question asks for a SHARE - a part compared with its whole. Which representation is built out of parts of one whole?",
      "A bar graph of counts shows amounts, not shares - you'd have to total and divide. A circle graph's sectors ARE shares.",
      "Choose the representation whose sectors are percents of the whole.",
    ],
    wrongFeedback:
      "A share is a part of a whole - that is exactly what a circle graph displays. Counts (option C) can only become a share after you total them and divide, and options A and D do not show the survey data at all.",
  },
  {
    n: 4, type: "short",
    question: "A circle graph represents 50 students. The \"Bike\" sector has a central angle of 72°. How many students bike?",
    answer: "10 students", accept: ["10"],
    hints: [
      "Two steps again: angle -> percent -> count. What is the whole?",
      "Percent = 72 / 360. Then count = that percent x 50.",
      "72/360 = 20%; 20% of 50 = one fifth of 50.",
    ],
    wrongFeedback:
      "Two steps. First turn the angle into a percent of the circle: 72/360 = 20%. Then take that percent of the whole: 20% of 50 students.",
  },
  {
    n: 5, type: "short",
    question: "A bar graph and a circle graph show the same survey. The bar graph shows that Soccer was chosen by exactly 18 students. The circle graph shows Soccer is 30% of the whole. How many students were surveyed in total?",
    answer: "60 students", accept: ["60"],
    hints: [
      "The same group of soccer choosers is described twice: as a count (18) and as a share (30%). What equation connects them?",
      "30% of TOTAL = 18. Undo it: TOTAL = 18 / 0.30.",
      "18 / 0.3 = 60 - verify by computing 30% of your answer.",
    ],
    wrongFeedback:
      "Soccer's count (18) and Soccer's share (30%) describe the same group. So 30% of the total is 18. Find the total that makes 30% equal to 18: try 60 - 30% of 60 = 18.",
  },
  {
    n: 6, type: "short",
    question: "A sector of a circle graph has a central angle of 198°. What percent of the data is it, and how many students does it stand for if the whole is 300 students?",
    answer: "55%; 165 students", accept: ["55% and 165 students", "55%; 165"],
    hints: [
      "First: percent = angle / 360°. Can you simplify 198/360?",
      "180° would be exactly 50%. The sector is 18° more - and 18° is 5% of 360°.",
      "Percent = 55%. Count = 55% of 300: half of 300 plus 5% of 300 (150 + 15).",
    ],
    wrongFeedback:
      "Angle to percent first: 198/360 - simplify by dividing by 3.6 (or notice 180° is 50% and the extra 18° is 5%). Then percent of the whole: 55% x 300.",
  },
  {
    n: 7, type: "short",
    question: "Grade 8's circle graph: Pizza was chosen by 40% of 50 students. Grade 9's circle graph: Pizza was chosen by 50% of 30 students. Which grade has MORE pizza choosers, and which grade has the larger SHARE?",
    answer: "More choosers: Grade 8; larger share: Grade 9", accept: ["More choosers: Grade 8 (40% of 50 = 20 students vs 50% of 30 = 15). Larger share: Grade 9 (50% > 40%)."],
    hints: [
      "Split it: the SHARE question needs only the percents; the COUNT question needs each percent applied to its own whole.",
      "Grade 8 count: 40% of 50. Grade 9 count: 50% of 30. Compute both before answering either part.",
      "Counts: 20 vs 15 - the grade with more choosers is not the grade with the larger percent. State both answers.",
    ],
    wrongFeedback:
      "Keep the two questions separate. Shares compare percents directly: 50% beats 40%. Counts need each percent applied to its own whole: 0.40 x 50 and 0.50 x 30 - and the bigger percent loses, because its whole is smaller.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya says: \"The 'Walk' sector is 25% in Class A's circle graph and 25% in Class B's circle graph, so both classes have the same number of walkers.\" Class A has 20 students and Class B has 60 students. Find Priya's mistake and give the two correct counts.",
    answer: "Class A: 5 walkers; Class B: 15 walkers", accept: ["Same percent, different wholes. Class A: 25% of 20 = 5 walkers. Class B: 25% of 60 = 15 walkers. The counts are not equal.", "5; 15"],
    hints: [
      "Priya compared two percents. What does a percent need before it can count students?",
      "Compute both: 25% of 20 students, and 25% of 60 students. A quarter of each whole.",
      "The counts are 5 and 15 - Priya's error was treating equal percents of DIFFERENT wholes as equal counts.",
    ],
    wrongFeedback:
      "A percent is meaningless for counting until you say \"percent OF what.\" Apply 25% to each class's own total before comparing counts - the shares match, the students do not.",
  },
  {
    n: 9, type: "short",
    question: "A circle graph has four categories. Three of the percents are 40%, 25% and 20%. Find the fourth category's percent and its central angle.",
    answer: "15%; 54°", accept: ["15%, angle 54°", "15% and 54°"],
    hints: [
      "What must the percents of a complete circle graph sum to?",
      "Add the three given percents and subtract from 100.",
      "The missing percent is 15; its angle is 15% x 360°.",
    ],
    wrongFeedback:
      "The percents of a complete graph must sum to 100% - the missing category is whatever is left. Then convert that percent to an angle with x 360°.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A circle graph shows how the 450 students of a school get to school. The central angles are: Bus 144°, Walk 108°, Car 72°, Bike 36°. (a) Find each category's percent. (b) Find each category's count of students. (c) How many more students walk than bike?",
    answer: "(a) Bus 40%, Walk 30%, Car 20%, Bike 10%. (b) Bus 180, Walk 135, Car 90, Bike 45. (c) 90 more students", accept: ["(a) Bus 40%, Walk 30%, Car 20%, Bike 10%. (b) Bus 180, Walk 135, Car 90, Bike 45 (sum 450). (c) 135 - 45 = 90 more students.", "40%, 30%, 20%, 10%; 180, 135, 90, 45; 90"],
    hints: [
      "Work category by category with the reverse chain: angle / 360° = percent, then percent x 450 = count.",
      "Bus: 144 / 360 = 40%; 40% of 450 = 180. Repeat for Walk (108°), Car (72°), Bike (36°).",
      "Counts: 180, 135, 90, 45 - check they sum to 450, then subtract Bike's count from Walk's for part (c).",
    ],
    wrongFeedback:
      "Run the chain in reverse, category by category: angle / 360° gives the percent; percent x 450 gives the count. Check as you go: the angles given sum to 360°, so the percents must sum to 100% and the counts to 450. Part (c) uses two of your counts, not the angles.",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 144, label: "Bus 144°" },
        { angle: 108, label: "Walk 108°" },
        { angle: 72, label: "Car 72°" },
        { angle: 36, label: "Bike 36°" },
      ],
      caption: "The school's circle graph, labelled with ANGLES only — 450 students in the whole. Run the chain backwards, category by category: angle / 360° gives the percent, then percent × 450 gives the count. Check as you go: percents to 100, counts to 450. Part (c) compares two of your counts, not the angles.",
    },
  },
];

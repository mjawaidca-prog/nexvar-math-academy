// Lesson G2U10 L3 - transcribed from curriculum/content/G2U10-time-duration.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U10L3_GOAL =
  "I can measure how long an event takes by counting a unit that repeats, like one song.";

export const G2U10L3_VOCAB = [
  { term: "Measure", def: "to find how much of something there is by counting units." },
  { term: "Unit", def: "one repeat of the thing we count, like one song or one clap. A measuring unit must be the same each time." },
  { term: "Winter count", def: "a First Nations record that a community keeps over many years. One picture is added each winter to remember an important event of that winter, so people can look back and tell the years by the pictures." },
  { term: "Record", def: "to keep information so it can be looked at later." },
];

export const G2U10L3_TEACHING = {
  workedExample:
    "We time hand-washing with our song. Step 1: The song starts when the water starts. The song is our unit. Step 2: We sing the song the same way, over and over, until the event ends. Step 3: We sang it 2 times. The duration of hand-washing is 2 songs. Say it plainly: to measure a duration, count how many units fit from the beginning of the event to the end.",
  selfExplanation: {
    prompt: "Why must the song be sung the same way each time?",
    choices: [
      "Each unit must be the same length, or the count is not a fair measure",
      "Because a song is easy to count",
      "So the song finishes before the event does",
    ],
    answer: "Each unit must be the same length, or the count is not a fair measure",
  },
  paired: "Tidying took 4 songs. Eating a snack took 3 songs. Which took longer? -> Tidying (4 songs)",
  faded:
    "\"A task lasts 7 claps. Its duration is ___ claps.\" -> 7",
};

export const G2U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A task starts. You sing the song 5 times before it ends. What is the duration, in songs?",
    answer: "5 songs", accept: ["5"],
    hints: [
      "What is the unit in this question?",
      "The unit is one song. Count how many times it fit.",
      "The song was sung 5 times, so the duration is 5 ___.",
    ],
    wrongFeedback:
      "The duration is the count of units: the song fit 5 times from beginning to end.",
  },
  {
    n: 2, type: "short",
    question: "Washing the board took 12 claps. Brushing took 9 claps. Which task took longer?",
    answer: "Washing the board", accept: ["Washing the board (12 claps)"],
    hints: [
      "What unit are both tasks counted in?",
      "Both are claps. Compare 12 and 9 on the counting strip.",
      "The task with 12 claps took longer. Name that task.",
    ],
    wrongFeedback:
      "Compare the counts in the same unit: 12 claps is more time than 9 claps.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the best unit for timing a short class task?",
    choices: ["One steady song, sung the same way each time", "A friend clapping fast, then slow", "Counting whispers"],
    answer: "One steady song, sung the same way each time",
    hints: [
      "What must be true about a measuring unit?",
      "A unit must be the same each time - choice B changes speed, and choice C is not a steady repeat.",
      "Pick the unit that repeats the same way every time.",
    ],
    wrongFeedback:
      "A measuring unit must be the same each time. Fast-then-slow claps change size, so the count would not be fair.",
  },
  {
    n: 4, type: "short",
    question: "A winter count shows 8 pictures. Each picture stands for one winter. How many winters does it record?",
    answer: "8 winters", accept: ["8"],
    hints: [
      "What does each picture stand for?",
      "One picture = one winter. Count the pictures: 8.",
      "So the count records 8 ___.",
    ],
    wrongFeedback:
      "Count the pictures: each one stands for one whole winter.",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [8],
      rowLabels: ["pictures on the winter count"],
      caption: "One dot for each picture on the winter count: 8 pictures. Each picture stands for one whole winter \u2014 the count records 8 winters.",
    } satisfies VisualSpec,
  },
  {
    n: 5, type: "short",
    question: "Last year a winter count had 10 pictures. One new picture is added this winter. How many pictures are there now?",
    answer: "11 pictures", accept: ["11"],
    hints: [
      "How many pictures are added each winter?",
      "One picture per winter. The count goes from 10 up by 1.",
      "Add: 10 + 1 = ___.",
    ],
    wrongFeedback:
      "One picture is added each winter: 10 + 1.",
  },
  {
    n: 6, type: "short",
    question: "One picture on a winter count shows a big snowstorm. What does that picture do?",
    answer: "It records an important event from that winter",
    accept: ["It remembers an important event from that winter", "It records (remembers) an important event from that winter"],
    hints: [
      "Why are pictures added to a winter count?",
      "Each picture is a record - it remembers something important.",
      "The snowstorm picture records an important ___ from that winter.",
    ],
    wrongFeedback:
      "Each picture on a winter count is a record of an important event in one winter.",
  },
  {
    n: 7, type: "mc",
    question: "One picture is added to a winter count each:",
    choices: ["Day", "Week", "Winter"], answer: "Winter",
    hints: [
      "What does the name \"winter count\" tell you?",
      "A new picture is added when a new winter comes.",
      "One picture is added each ___.",
    ],
    wrongFeedback:
      "Winter counts grow by one picture each winter - that is how they record the passing years.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jo says a winter count with 5 pictures records 5 days. Is Jo right?",
    answer: "No - each picture stands for one winter, so 5 pictures record 5 winters, not 5 days",
    accept: ["No. Each picture stands for one winter (one year), so 5 pictures record 5 winters, not 5 days.", "No"],
    hints: [
      "What unit does a winter count use - days or winters?",
      "Each picture stands for one whole winter. 5 pictures stand for 5 of those.",
      "So the count records 5 ___, not 5 days.",
    ],
    wrongFeedback:
      "Jo used the wrong unit. On a winter count, pictures are counted in winters.",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [5],
      rowLabels: ["pictures on the winter count"],
      caption: "5 pictures on the winter count. Each picture stands for one winter \u2014 so it records 5 winters, not 5 days, Jo.",
    } satisfies VisualSpec,
  },
  {
    n: 9, type: "short",
    question: "Building a tower took 9 songs. Knocking it down took 2 songs. How many more songs did building take?",
    answer: "7 more songs", accept: ["7", "7 songs"],
    hints: [
      "What does \"how many more songs\" ask you to do?",
      "Both counts are in songs: 9 and 2.",
      "Subtract: 9 - 2 = ___.",
    ],
    wrongFeedback:
      "Both durations are in songs. Subtract: 9 - 2.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Timing with claps: filling a bucket took 14 claps. Emptying it took 11 claps. (a) Which took longer? (b) How many more claps did it take?",
    answer: "(a) Filling the bucket (b) 3 more claps",
    accept: ["Filling the bucket; 3 more claps", "Filling; 3", "Filling the bucket. 3 more claps", "Filling the bucket; 3"],
    hints: [
      "Do the parts in order: first compare, then subtract.",
      "14 claps is more than 11 claps, so filling took longer.",
      "Now the gap: 14 - 11 = ___. Write both answers.",
    ],
    wrongFeedback:
      "Compare first: 14 is more than 11. Then subtract: 14 - 11.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 16],
      bars: [
        { label: "filling the bucket", value: 14 },
        { label: "emptying it", value: 11 },
      ],
      caption: "Filling took 14 claps; emptying took 11. Filling took longer \u2014 by 14 \u2212 11 = 3 more claps.",
    } satisfies VisualSpec,
  },
];

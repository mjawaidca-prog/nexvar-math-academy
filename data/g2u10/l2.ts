// Lesson G2U10 L2 - transcribed from curriculum/content/G2U10-time-duration.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U10L2_GOAL =
  "I can compare two durations and say which took longer.";

export const G2U10L2_VOCAB = [
  { term: "Duration", def: "how long an event takes, from its beginning to its end." },
  { term: "Longer", def: "a duration that takes more time. The event with the bigger count took longer." },
  { term: "Shorter", def: "a duration that takes less time. The event with the smaller count took shorter." },
  { term: "About the same", def: "two durations with equal counts, or nearly equal, took about the same time." },
  { term: "Counting strip", def: "a strip of numbers in order, used to compare counts — the count further along the strip is the bigger count." },
];

export const G2U10L2_TEACHING = {
  workedExample:
    "We clap one steady beat while each event happens, and we count the claps. The song lasts 12 claps. The rhyme lasts 9 claps. Step 1: Both durations were counted in the same unit - claps. Step 2: Compare the counts: 12 is more than 9. Step 3: More claps means more time passed. The song took longer. Say it plainly: bigger count, longer duration - when the unit is the same.",
  selfExplanation: {
    prompt: "Why do we count the same steady claps for both events?",
    choices: [
      "Each clap stands for the same amount of time, so the counts can be compared",
      "Clapping makes the events go faster",
      "So both events end at the same time",
    ],
    answer: "Each clap stands for the same amount of time, so the counts can be compared",
  },
  paired: "A dance lasts 15 claps. A cheer lasts 11 claps. Which lasts longer? -> The dance (15 claps)",
  faded:
    "\"Event A lasts 6 claps. Event B lasts 10 claps. The longer event is ___.\" -> Event B",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 14],
      bars: [
        { label: "song", value: 12 },
        { label: "rhyme", value: 9 },
      ],
      caption: "Both events were counted in the same unit \u2014 claps. The song's bar climbs to 12, the rhyme's to 9: more claps means more time passed. The song took longer.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 17],
      bars: [
        { label: "dance", value: 15 },
        { label: "cheer", value: 11 },
      ],
      caption: "15 claps against 11 claps: the dance lasts longer.",
    } satisfies VisualSpec,
  },
};

export const G2U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A song lasts 10 claps. A rhyme lasts 7 claps. Which lasts longer?",
    answer: "The song", accept: ["Song"],
    hints: [
      "What unit are both durations counted in?",
      "Both are claps, so compare the counts: 10 and 7.",
      "The bigger count is the longer duration. Which event has the count of 10?",
    ],
    wrongFeedback:
      "Compare the counts: 10 is more than 7, and more claps means more time.",
  },
  {
    n: 2, type: "short",
    question: "Drawing took 8 claps. Writing took 8 claps. Compare the two durations.",
    answer: "They took about the same time", accept: ["About the same", "About the same time"],
    hints: [
      "Compare the two counts. What do you notice?",
      "Both counts are 8 claps - the same unit and the same count.",
      "When the counts are equal, the durations are about the ___.",
    ],
    wrongFeedback:
      "The counts are equal: 8 and 8. Equal counts mean the durations are about the same.",
  },
  {
    n: 3, type: "mc",
    question: "Which event took the shortest time?",
    choices: ["A story: 12 claps", "A song: 9 claps", "A game: 15 claps"], answer: "A song: 9 claps",
    hints: [
      "\"Shortest\" means the least time. Which count shows the least time?",
      "Line up the counts on the counting strip: 12, 9, 15.",
      "The smallest count is 9. Which event has that count?",
    ],
    wrongFeedback:
      "Shortest means the smallest count. Compare 12, 9, and 15: 9 is the smallest.",
  },
  {
    n: 4, type: "short",
    question: "Camp lasted 5 nights. A visit lasted 2 nights. Which lasted longer?",
    answer: "Camp", accept: ["Camp (5 nights)"],
    hints: [
      "What unit are both durations counted in?",
      "Both are nights. Compare 5 and 2.",
      "The event with 5 nights lasted ___.",
    ],
    wrongFeedback:
      "Both durations are counted in nights. 5 nights is more time than 2 nights.",
  },
  {
    n: 5, type: "short",
    question: "Mia's plant grew for 9 days. Sam's plant grew for 6 days. How many more days did Mia's plant grow?",
    answer: "3 more days", accept: ["3", "3 days"],
    hints: [
      "What does \"how many more days\" ask you to do?",
      "Put the counts on the strip: 9 days and 6 days. The gap between them is the answer.",
      "Count up from 6 to 9: 7, 8, 9 - that is how many counts?",
    ],
    wrongFeedback:
      "\"How many more\" means subtract: 9 - 6. Count up from 6 to 9 if you need to.",
  },
  {
    n: 6, type: "short",
    question: "Put in order from shortest to longest: 4 days, 9 days, 6 days.",
    answer: "4 days, 6 days, 9 days", accept: ["4, 6, 9 days"],
    hints: [
      "Order the numbers 4, 9, 6 from smallest to biggest.",
      "Smallest is 4. Next comes 6, then 9.",
      "Write the durations in that order, keeping \"days\" on each one.",
    ],
    wrongFeedback:
      "Order the numbers first: 4, then 6, then 9. Keep the word \"days\" with each number.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 11],
      bars: [
        { label: "4 days", value: 4 },
        { label: "9 days", value: 9 },
        { label: "6 days", value: 6 },
      ],
      caption: "Shortest to longest, read off the bars: 4 days, 6 days, 9 days.",
    } satisfies VisualSpec,
  },
  {
    n: 7, type: "mc",
    question: "Which pair of durations is equal?",
    choices: ["5 claps and 7 claps", "11 claps and 11 claps", "3 days and 5 days"], answer: "11 claps and 11 claps",
    hints: [
      "\"Equal\" means the two counts must match. Check each pair.",
      "Pair A: 5 and 7 do not match. Pair C: 3 and 5 do not match.",
      "One pair has the same number twice. Find it.",
    ],
    wrongFeedback:
      "Equal means the same count in the same unit. Only one pair has matching counts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says the flower took longer to open because the flower is bigger. The flower opened in 2 days. A seed sprouted in 5 days. Is Ben right?",
    answer: "No - the seed took longer, because 5 days is more time than 2 days",
    accept: ["No. The seed took longer: 5 days is more time than 2 days. How big something is does not tell how long it takes.", "No"],
    hints: [
      "What did Ben use to judge - size, or time?",
      "The durations are 2 days and 5 days. Compare them.",
      "The event with 5 days took longer. Was that the flower or the seed?",
    ],
    wrongFeedback:
      "Ben used size to judge time. Compare the durations: 5 days and 2 days. The bigger count of days is the longer duration.",
  },
  {
    n: 9, type: "short",
    question: "A story took 3 songs to read. A poem took 1 song. How many more songs did the story take?",
    answer: "2 more songs", accept: ["2", "2 songs"],
    hints: [
      "Both durations use the same unit. Which unit?",
      "Both are songs: 3 songs and 1 song.",
      "Subtract the smaller count from the bigger count: 3 - 1 = ___.",
    ],
    wrongFeedback:
      "Both durations are counted in songs. Subtract: 3 - 1.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Three jobs: sweeping 8 claps, tidying 12 claps, watering 10 claps. Write them from longest to shortest. Then tell how many more claps the longest took than the shortest.",
    answer: "Tidying (12), watering (10), sweeping (8); the longest took 4 more claps",
    accept: ["Tidying, watering, sweeping; 4 more claps", "Tidying (12), watering (10), sweeping (8); 4 more claps (12 - 8)", "Tidying, watering, sweeping; 4", "Tidying (12), watering (10), sweeping (8) - 4 more claps", "Tidying, watering, sweeping, 4 more claps"],
    hints: [
      "First order the three counts from biggest to smallest.",
      "The counts are 12, 10, 8 - match each count to its job.",
      "Now subtract: biggest count - smallest count = 12 - 8 = ___. Write the jobs in order, then the difference.",
    ],
    wrongFeedback:
      "Order the counts: 12, 10, 8. Then subtract the smallest count from the biggest count: 12 - 8.",
    visual: {
      kind: "graph",
      xRange: [0, 0],
      yRange: [0, 14],
      bars: [
        { label: "sweeping", value: 8 },
        { label: "tidying", value: 12 },
        { label: "watering", value: 10 },
      ],
      caption: "Longest to shortest: tidying (12 claps), watering (10), sweeping (8). The longest took 12 \u2212 8 = 4 more claps than the shortest.",
    } satisfies VisualSpec,
  },
];

// Lesson G5U07 L1 - transcribed from curriculum/content/G5U07-ratios.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U07L1_GOAL =
  "I can write a ratio to compare two quantities - part-to-part (one group to another group) and part-to-whole (one group to all of the groups put together) - and I know the order of the numbers matters.";

export const G5U07L1_VOCAB = [
  { term: "Ratio", def: "a comparison of two quantities in a specific situation, written with a colon, like 3 : 5, and read \"3 to 5.\"" },
  { term: "Part-to-part ratio", def: "compares one part of a situation to another part (apples to oranges: 3 : 5)." },
  { term: "Part-to-whole ratio", def: "compares one part to the whole amount (apples to all the fruit: 3 : 8)." },
  { term: "\"For every\"", def: "the words we use to say a ratio out loud: \"For every 3 apples, there are 5 oranges.\"" },
];

export const G5U07L1_TEACHING = {
  workedExample:
    "A fruit bowl has 3 apples and 5 oranges. Step 1: Name the two quantities in the order the question uses: apples first, oranges second. Step 2: Count each part: apples = 3, oranges = 5. Step 3: Write the ratio in that order: apples to oranges = 3 : 5, read \"3 to 5,\" or \"for every 3 apples, there are 5 oranges.\" Bar model, in words: one bar, split into 8 equal parts - the first 3 parts are labelled \"apples,\" the next 5 parts are labelled \"oranges.\" Ratio table, in words: a row for apples says 3; a row for oranges says 5. Say it plainly: the FIRST number always matches the FIRST thing named.",
  selfExplanation: {
    prompt: "Why does 5 : 3 NOT describe apples to oranges in this bowl?",
    choices: [
      "Because order matters: the first number must be the count of the first thing named - apples - which is 3, not 5",
      "Because ratios must always start with the smaller number",
      "Because the bowl has more oranges, so oranges must be named first",
    ],
    answer: "Because order matters: the first number must be the count of the first thing named - apples - which is 3, not 5",
  },
  paired: "A drawer has 4 red pens and 6 blue pens. Write the ratio of red pens to blue pens -> 4 : 6",
  faded:
    "\"There are 7 boys and 4 girls in a club. The ratio of boys to girls is ___ : ___\" -> 7 : 4",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "3 parts apples, 5 parts oranges", parts: 8, shaded: 3, shadedB: 5 }],
      caption:
        "One bar of 8 equal parts: the first 3 parts are apples, the next 5 parts are oranges. Apples to oranges is 3 : 5 — the first number always matches the first thing named.",
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [{ label: "4 parts red pens, 6 parts blue pens", parts: 10, shaded: 4, shadedB: 6 }],
      caption:
        "4 red pens, then 6 blue pens, in one 10-part bar. Red pens to blue pens is 4 : 6.",
    } satisfies VisualSpec,
  },
};

export const G5U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A shelf has 5 fiction books and 3 non-fiction books. Write the ratio of fiction books to non-fiction books.",
    answer: "5 : 3", accept: ["5:3"],
    visual: {
      kind: "fraction",
      bars: [{ label: "5 parts fiction, 3 parts non-fiction", parts: 8, shaded: 5, shadedB: 3 }],
      caption:
        "The shelf in one bar: the first section is the fiction books, the second section is the non-fiction books. Write the two section counts in the order the question names them.",
    },
    hints: [
      "Which group is named first, and how many are there?",
      "Picture the bar: 5 parts fiction, 3 parts non-fiction. The ratio table lists them in the order the question names them.",
      "First number = count of fiction books; second number = count of non-fiction books. Write them with a colon between.",
    ],
    wrongFeedback:
      "Check the order: the first number is the count of the FIRST thing named - fiction books.",
  },
  {
    n: 2, type: "short",
    question: "There are 6 cats and 4 dogs at a shelter. Write the ratio of dogs to cats.",
    answer: "4 : 6", accept: ["4:6"],
    visual: {
      kind: "fraction",
      bars: [{ label: "4 parts dogs, 6 parts cats", parts: 10, shaded: 4, shadedB: 6 }],
      caption:
        "Dogs are named first in this question, so the dogs' section comes first in the bar — ahead of the bigger cats' section.",
    },
    hints: [
      "Read the question again - which animal is named FIRST this time?",
      "Ratio table: dogs row = 4, cats row = 6. The table is filled in question order, not size order.",
      "Write (dogs' count) : (cats' count).",
    ],
    wrongFeedback:
      "Dogs are named first, so the dogs' count (4) goes first - not the bigger count.",
  },
  {
    n: 3, type: "short",
    question: "A pizza is cut into 8 slices. Maya eats 3 slices. Write the ratio of slices eaten to the whole pizza.",
    answer: "3 : 8", accept: ["3:8"],
    visual: {
      kind: "fraction",
      bars: [{ label: "3 parts eaten of 8 parts in the whole pizza", parts: 8, shaded: 3, shadedB: 5 }],
      caption:
        "The whole bar is the whole pizza: 8 equal parts. The maple section is the slices eaten; the rest of the bar is what is left.",
    },
    hints: [
      "Is this part-to-part or part-to-whole? What is the whole here?",
      "Bar: 8 equal parts make the whole pizza; 3 parts were eaten. Part-to-whole compares eaten parts to the whole bar.",
      "Write (slices eaten) : (slices in the whole pizza).",
    ],
    wrongFeedback:
      "Part-to-whole: the second number is the whole pizza - all 8 slices, not the 5 left over.",
  },
  {
    n: 4, type: "short",
    question: "In a class of 25 students, 10 wear glasses. Write the ratio of students who wear glasses to all students.",
    answer: "10 : 25", accept: ["10:25"],
    visual: {
      kind: "array",
      layout: "groups", clusters: [{ dots: [{ tone: "a", count: 10 }, { tone: "neutral", count: 15 }] }],
      caption:
        "The whole class in one group of counters: the maple counters wear glasses, the plain counters do not. Count the maple counters, then count every counter in the group.",
    },
    hints: [
      "Which number is the part, and which number is the whole class?",
      "The ratio table has three rows here: wear glasses = 10, do not wear glasses = 15, all students = 25. You need the first and third rows.",
      "Write (wear glasses) : (all students).",
    ],
    wrongFeedback:
      "The whole is given to you: 25 students in all. The part is 10.",
  },
  {
    n: 5, type: "mc",
    question: "Which ratio describes \"for every 2 cups of flour, there are 3 cups of milk\"?",
    choices: ["3 : 2", "2 : 3", "2 : 5", "5 : 3"], answer: "2 : 3",
    visual: {
      kind: "fraction",
      bars: [{ label: "2 parts flour, 3 parts milk", parts: 5, shaded: 2, shadedB: 3 }],
      caption:
        "The sentence in one bar, in sentence order: the flour section first, then the milk section. Match the bar's two sections, in order, to one of the choices.",
    },
    hints: [
      "The sentence names flour first. How many cups of flour?",
      "\"For every 2 cups of flour, 3 cups of milk\" - the two numbers, in sentence order, are the ratio.",
      "Eliminate C: it uses 5, the whole mix. The answer has 2 first and 3 second.",
    ],
    wrongFeedback:
      "C) compares flour to the whole mix (2 + 3 = 5) - the words say flour to milk, part-to-part.",
  },
  {
    n: 6, type: "mc",
    question: "A garden has 7 roses and 7 tulips. What is the ratio of roses to all the flowers?",
    choices: ["7 : 7", "7 : 14", "1 : 7", "14 : 7"], answer: "7 : 14",
    visual: {
      kind: "fraction",
      bars: [{ label: "7 parts roses of 14 parts flowers in all", parts: 14, shaded: 7, shadedB: 7 }],
      caption:
        "The whole bar is ALL the flowers: the roses' section and the tulips' section together. The question compares the roses' section with the whole bar.",
    },
    hints: [
      "\"Roses to ALL the flowers\" - part-to-part or part-to-whole?",
      "Whole = roses + tulips. Count both groups and add.",
      "Write (roses) : (roses + tulips), using the sum as the second number.",
    ],
    wrongFeedback:
      "A) is roses to tulips (part-to-part). \"To all the flowers\" means the whole: 7 + 7 = 14.",
  },
  {
    n: 7, type: "short",
    question: "Liam mixes paint using 4 tins of blue paint and 6 tins of white paint. a) Write the ratio of blue paint to white paint. b) Write the ratio of white paint to all the tins.",
    answer: "a) 4 : 6 b) 6 : 10", accept: ["4 : 6; 6 : 10", "a) 4:6 b) 6:10", "4:6; 6:10"],
    visual: {
      kind: "fraction",
      bars: [{ label: "4 parts blue paint, 6 parts white paint", parts: 10, shaded: 4, shadedB: 6 }],
      caption:
        "One bar, both questions: part (a) compares the two sections with each other; part (b) compares the white section with the whole 10-part bar.",
    },
    hints: [
      "For a), which two parts are compared? For b), what is the whole?",
      "Ratio table: blue = 4, white = 6, all tins = 4 + 6.",
      "a) blue : white. b) white : (all tins, from the table's total row).",
    ],
    wrongFeedback:
      "For b), build the whole first: 4 + 6 = 10 tins in all. White is 6 of those 10.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara says: \"There are 3 boys and 9 girls, so the ratio of boys to all the children is 3 : 9.\" Find Sara's error and write the correct ratio.",
    answer: "3 : 12", accept: ["Error: 9 is only the girls. The whole is 3 + 9 = 12 children. Correct ratio: 3 : 12.", "3:12"],
    visual: {
      kind: "fraction",
      bars: [{ label: "3 parts boys, 9 parts girls — 12 parts children in all", parts: 12, shaded: 3, shadedB: 9 }],
      caption:
        "Sara's second number counted only the girls' section. A part-to-whole ratio compares the boys' section with the WHOLE bar — count every part in it.",
    },
    hints: [
      "In a part-to-whole ratio, what must the second number always be?",
      "Bar model: 3 boy parts and 9 girl parts make a bar of 12 parts. Sara used only one part of the bar as her second number.",
      "Correct second number = 3 + 9. Rewrite the ratio with boys first and that total second.",
    ],
    wrongFeedback:
      "In a part-to-whole ratio the second number must be EVERYTHING counted together.",
  },
  {
    n: 9, type: "short",
    question: "A necklace pattern repeats 5 red beads and then 2 blue beads. In one repeat, write the ratio of blue beads to red beads.",
    answer: "2 : 5", accept: ["2:5"],
    visual: {
      kind: "fraction",
      bars: [{ label: "2 parts blue beads, 5 parts red beads", parts: 7, shaded: 2, shadedB: 5 }],
      caption:
        "One repeat of the pattern in one bar. The question names blue first — the blue section leads the bar even though it is the smaller section.",
    },
    hints: [
      "Which colour is named first in the question - not in the pattern, in the QUESTION?",
      "Ratio table in question order: blue = 2, red = 5.",
      "Write (blue count) : (red count).",
    ],
    wrongFeedback:
      "Blue is named first - its count (2) goes first, even though it is the smaller count.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A team won 6 games and lost 4 games. a) Write the ratio of wins to losses. b) Write the ratio of wins to all the games played.",
    answer: "a) 6 : 4 b) 6 : 10", accept: ["6 : 4; 6 : 10", "a) 6:4 b) 6:10", "6:4; 6:10"],
    visual: {
      kind: "fraction",
      bars: [{ label: "6 parts wins, 4 parts losses — 10 parts games in all", parts: 10, shaded: 6, shadedB: 4 }],
      caption:
        "Part (a) compares the two sections. Part (b) compares the wins section with the whole bar — the whole season, every game played.",
    },
    hints: [
      "For a) both numbers are parts. For b) what is the whole season?",
      "Ratio table: wins = 6, losses = 4, all games = wins + losses.",
      "a) wins : losses. b) wins : (all games from the total row).",
    ],
    wrongFeedback:
      "For b) the whole season is 6 + 4 = 10 games. Wins (6) are the part.",
  },
];

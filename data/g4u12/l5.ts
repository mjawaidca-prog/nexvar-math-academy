// Lesson G4U12 L5 - transcribed from curriculum/content/G4U12-statistics-scale.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U12L5_GOAL =
  "I can interpret any of our three graphs - pictograph with a key, bar graph with a scale, dot plot - to find values, totals and differences, and I can check claims about the data against the numbers before believing them.";

export const G4U12L5_VOCAB = [
  { term: "Total", def: "all the values in a data set added together; on a graph, the sum over every category or stack." },
  { term: "Conclusion", def: "a statement the data actually supports, like \"Blue scored the most points.\"" },
  { term: "Evidence", def: "the numbers from the graph that back up a conclusion. No numbers, no conclusion." },
  { term: "Claim", def: "a statement someone makes about data that must be checked, like \"Red scored half of Blue.\" Claims can be true or false." },
];

export const G4U12L5_TEACHING = {
  workedExample:
    "The three clinic data sets: SET 1 - Pictograph \"Books read in October.\" Key: each symbol = 3 books. Rows: Sara 4 symbols, Liam 5 symbols, Emma 2 symbols, Noah 3 symbols. SET 2 - Bar graph \"Points scored in a tournament.\" Axis labelled 0, 10, 20, 30, 40, 50, 60. Bars: Red 40, Blue 60, Green 30, Yellow 50. SET 3 - Dot plot \"Letters in students' first names\" (10 students). Stacks: 3 letters -> 2 dots, 4 letters -> 3 dots, 5 letters -> 4 dots, 6 letters -> 1 dot. SET 1 first. Read the key before the rows: each symbol = 3 books. Sara: 4 x 3 = 12 books. Liam: 5 x 3 = 15 books. Emma: 2 x 3 = 6 books. Noah: 3 x 3 = 9 books. Total: 12 + 15 + 6 + 9 = 42 books read by the four students. SET 2 next. Read the axis first: it climbs by 10s to 60, starting at 0 - a fair axis. Red 40, Blue 60, Green 30, Yellow 50. Difference between best and least: Blue - Green = 60 - 30 = 30 points. Say it plainly: whatever the graph type, the routine is identical - decode first (key or axis), turn the graph back into numbers, THEN add, subtract or compare. The numbers do the talking; the graph just hands them to you.",
  selfExplanation: {
    prompt: "Why do we decode the key or axis BEFORE answering any question about a graph?",
    choices: [
      "Because symbols and bar heights have no meaning until the key or scale gives them values",
      "Because the key is always written at the top of the page",
    ],
    answer: "Because symbols and bar heights have no meaning until the key or scale gives them values",
  },
  paired: "Using SET 1: how many books did Sara and Noah read together? -> 21 books (12 + 9)",
  faded:
    "\"Using SET 2: Red and Green together scored 40 + 30 = ___ points, which is ___ points fewer than Blue alone plus Red alone (60 + 40 = 100).\" -> 70 points; 30 fewer",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 60], yStep: 10,
      bars: [
        { label: "Red", value: 40 },
        { label: "Blue", value: 60, tone: "a" },
        { label: "Green", value: 30 },
        { label: "Yellow", value: 50 },
      ],
      axisLabels: { y: "points" },
      caption: "SET 2 decoded: the axis climbs by 10s from 0 — a fair axis — and Blue's bar reaches the top label, 60 points.",
    } satisfies VisualSpec,
    paired: {
      kind: "pictograph",
      symbol: "★", symbolName: "star",
      rows: [
        { label: "Sara", count: 4 },
        { label: "Liam", count: 5 },
        { label: "Emma", count: 2 },
        { label: "Noah", count: 3 },
      ],
      keyText: "each ★ stands for 3 books",
      caption: "SET 1 as drawn: rows of symbols with the key 'each symbol = 3 books.' Sara's row and Noah's row are the two to convert and add.",
    } satisfies VisualSpec,
  },
};

export const G4U12L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "SET 1 - Pictograph \"Books read in October.\" Key: each symbol = 3 books. Rows: Sara 4 symbols, Liam 5 symbols, Emma 2 symbols, Noah 3 symbols. SET 1 (pictograph, key: each symbol = 3 books): How many books did Sara and Emma read together?",
    answer: "18 books", accept: ["18"],
    visual: {
      kind: "pictograph",
      symbol: "★", symbolName: "star",
      rows: [
        { label: "Sara", count: 4 },
        { label: "Liam", count: 5 },
        { label: "Emma", count: 2 },
        { label: "Noah", count: 3 },
      ],
      keyText: "each ★ stands for 3 books",
      caption: "Read the key first: each symbol = 3 books. Sara's row and Emma's row are the two to convert.",
    },
    hints: [
      "What must you read before touching either row?",
      "The key: each symbol = 3 books. Sara's row has 4 symbols and Emma's has 2.",
      "Together: (4 + 2) x 3 books - or convert each row first, then add.",
    ],
    wrongFeedback:
      "Decode before counting answers: Sara's 4 symbols are worth 4 x 3 books and Emma's 2 symbols are worth 2 x 3 books - add the book counts, not the symbol counts.",
  },
  {
    n: 2, type: "short",
    question: "SET 1 - Pictograph \"Books read in October.\" Key: each symbol = 3 books. Rows: Sara 4 symbols, Liam 5 symbols, Emma 2 symbols, Noah 3 symbols. SET 1: How many more books did Sara read than Emma?",
    answer: "6 more books", accept: ["6", "6 books"],
    visual: {
      kind: "pictograph",
      symbol: "★", symbolName: "star",
      rows: [
        { label: "Sara", count: 4 },
        { label: "Liam", count: 5 },
        { label: "Emma", count: 2 },
        { label: "Noah", count: 3 },
      ],
      keyText: "each ★ stands for 3 books",
      caption: "Convert both rows to books with the key before subtracting — Sara's 4 symbols and Emma's 2 symbols.",
    },
    hints: [
      "Should you subtract symbols or books? The question asks about books.",
      "Sara: 4 symbols x 3 = 12 books. Emma: 2 symbols x 3 = 6 books.",
      "Subtract the book counts: 12 - 6.",
    ],
    wrongFeedback:
      "Convert both rows to books first (Sara 4 x 3, Emma 2 x 3), then subtract the book counts - not the symbol counts.",
  },
  {
    n: 3, type: "mc",
    question: "SET 1 - Pictograph \"Books read in October.\" Key: each symbol = 3 books. Rows: Sara 4 symbols, Liam 5 symbols, Emma 2 symbols, Noah 3 symbols. SET 1: Who read the fewest books?",
    choices: ["Sara", "Liam", "Emma", "Noah"], answer: "Emma",
    visual: {
      kind: "pictograph",
      symbol: "★", symbolName: "star",
      rows: [
        { label: "Sara", count: 4 },
        { label: "Liam", count: 5 },
        { label: "Emma", count: 2 },
        { label: "Noah", count: 3 },
      ],
      keyText: "each ★ stands for 3 books",
      caption: "With the same key everywhere, the shortest row is the fewest books.",
    },
    hints: [
      "With the same key everywhere, what does the shortest row mean?",
      "Row lengths: Sara 4, Liam 5, Emma 2, Noah 3 symbols.",
      "The row with only 2 symbols - Emma's - is the fewest books.",
    ],
    wrongFeedback:
      "With one key for the whole graph, the shortest row is the fewest books. Emma's row has only 2 symbols.",
  },
  {
    n: 4, type: "short",
    question: "SET 2 - Bar graph \"Points scored in a tournament.\" Axis labelled 0, 10, 20, 30, 40, 50, 60. Bars: Red 40, Blue 60, Green 30, Yellow 50. SET 2 (bar graph): Which team scored exactly 50 points?",
    answer: "Yellow",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 60], yStep: 10,
      bars: [
        { label: "Red", value: 40 },
        { label: "Blue", value: 60 },
        { label: "Green", value: 30 },
        { label: "Yellow", value: 50, tone: "a" },
      ],
      axisLabels: { y: "points" },
      caption: "Match each bar's top to the axis lines: the bar stopping exactly on the 50 line is the one to name.",
    },
    hints: [
      "Which axis line marks 50, and which bar's top touches it?",
      "The axis climbs by 10s: 0, 10, 20, 30, 40, 50, 60. Bar values: Red 40, Blue 60, Green 30, Yellow 50.",
      "The bar whose value is 50 is Yellow's.",
    ],
    wrongFeedback:
      "Match each bar's top to the axis labels (0-60 by 10s). The bar stopping on the 50 line belongs to Yellow.",
  },
  {
    n: 5, type: "short",
    question: "SET 2 - Bar graph \"Points scored in a tournament.\" Axis labelled 0, 10, 20, 30, 40, 50, 60. Bars: Red 40, Blue 60, Green 30, Yellow 50. SET 2: How many points did Blue and Green score together?",
    answer: "90 points", accept: ["90"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 60], yStep: 10,
      bars: [
        { label: "Red", value: 40 },
        { label: "Blue", value: 60, tone: "a" },
        { label: "Green", value: 30, tone: "b" },
        { label: "Yellow", value: 50 },
      ],
      axisLabels: { y: "points" },
      caption: "Read the two bars first — Blue reaches 60 and Green reaches 30 — then add their values.",
    },
    hints: [
      "Read the two bars first - what are Blue's and Green's values against the axis?",
      "Blue reaches the top label, 60; Green reaches 30.",
      "Together: 60 + 30.",
    ],
    wrongFeedback:
      "Read both bars against the axis first (Blue reaches 60, Green reaches 30), then add the values.",
  },
  {
    n: 6, type: "short",
    question: "SET 2 - Bar graph \"Points scored in a tournament.\" Axis labelled 0, 10, 20, 30, 40, 50, 60. Bars: Red 40, Blue 60, Green 30, Yellow 50. SET 2: The coach says, \"The top two teams scored 110 points in all.\" Is the coach right? Show the numbers.",
    answer: "Yes - the top two are Blue (60) and Yellow (50), and 60 + 50 = 110 points", accept: ["Yes, 110 points"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 60], yStep: 10,
      bars: [
        { label: "Red", value: 40 },
        { label: "Blue", value: 60, tone: "a" },
        { label: "Green", value: 30 },
        { label: "Yellow", value: 50, tone: "b" },
      ],
      axisLabels: { y: "points" },
      caption: "The top two bars are the two tallest — Blue and Yellow — and a claim is checked by adding their values, not by trusting the claim.",
    },
    hints: [
      "\"Top two\" - which two bars are highest, by value?",
      "Values sorted: Blue 60, Yellow 50, Red 40, Green 30. The top two are Blue and Yellow.",
      "Their total is 60 + 50 - compare it with the coach's 110.",
    ],
    wrongFeedback:
      "\"Top two\" means the two HIGHEST bars. Identify them from the axis values first, then add; a claim is checked with numbers, not feelings.",
  },
  {
    n: 7, type: "short",
    question: "SET 3 - Dot plot \"Letters in students' first names\" (10 students). Stacks: 3 letters -> 2 dots, 4 letters -> 3 dots, 5 letters -> 4 dots, 6 letters -> 1 dot. SET 3 (dot plot): How many students have a first name with exactly 5 letters?",
    answer: "4 students", accept: ["4"],
    visual: {
      kind: "dotPlot",
      min: 3, max: 6,
      stacks: [
        { value: 3, count: 2 },
        { value: 4, count: 3 },
        { value: 5, count: 4 },
        { value: 6, count: 1 },
      ],
      axisLabel: "Letters in first name",
      caption: "Count the dots in the stack above 5 — each dot is one student.",
    },
    hints: [
      "On a dot plot, where do the 5-letter names live?",
      "The stack above the number 5 on the line. Count its dots.",
      "That stack has 4 dots, and each dot is one student.",
    ],
    wrongFeedback:
      "Count the dots in the stack above the value 5. On a dot plot, dots are students - no key is involved.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "SET 1 - Pictograph \"Books read in October.\" Key: each symbol = 3 books. Rows: Sara 4 symbols, Liam 5 symbols, Emma 2 symbols, Noah 3 symbols. SET 1: Ben reads the pictograph and announces, \"Emma read 2 books!\" Find Ben's mistake and give Emma's true number of books.",
    answer: "6 books", accept: ["Ben counted Emma's SYMBOLS (2) as if they were books. The key says each symbol = 3 books, so Emma read 2 x 3 = 6 books. Symbols must be multiplied by the key before they become data.", "Emma read 6 books"],
    visual: {
      kind: "pictograph",
      symbol: "★", symbolName: "star",
      rows: [
        { label: "Sara", count: 4 },
        { label: "Liam", count: 5 },
        { label: "Emma", count: 2 },
        { label: "Noah", count: 3 },
      ],
      keyText: "each ★ stands for 3 books",
      caption: "Emma's row has 2 symbols — but symbols are not books until the key multiplies them.",
    },
    hints: [
      "Ben's answer equals Emma's SYMBOL count. What did he skip?",
      "He skipped the key - each symbol stands for 3 books, so symbols are not books until multiplied.",
      "Emma's books = 2 symbols x 3.",
    ],
    wrongFeedback:
      "Ask Ben's number a question: if 2 were books, what would the key be for? Multiply the row by the key's value and compare with Ben's claim.",
  },
  {
    n: 9, type: "short",
    question: "SET 3 - Dot plot \"Letters in students' first names\" (10 students). Stacks: 3 letters -> 2 dots, 4 letters -> 3 dots, 5 letters -> 4 dots, 6 letters -> 1 dot. SET 3: How many students have first names with MORE than 4 letters?",
    answer: "5 students", accept: ["5"],
    visual: {
      kind: "dotPlot",
      min: 3, max: 6,
      stacks: [
        { value: 3, count: 2 },
        { value: 4, count: 3 },
        { value: 5, count: 4 },
        { value: 6, count: 1 },
      ],
      axisLabel: "Letters in first name",
      caption: "'More than 4 letters' collects the stacks above 5 and 6 — add their dots.",
    },
    hints: [
      "Which stacks count as \"more than 4 letters\"? Is the 4-letter stack itself included?",
      "More than 4 means 5 and 6 only: stacks of 4 dots and 1 dot.",
      "Add the two stacks: 4 + 1.",
    ],
    wrongFeedback:
      "\"More than 4 letters\" collects TWO stacks: the 5-letter stack and the 6-letter stack. Add their dots: 4 + 1.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "SET 2 - Bar graph \"Points scored in a tournament.\" Axis labelled 0, 10, 20, 30, 40, 50, 60. Bars: Red 40, Blue 60, Green 30, Yellow 50. SET 2: (a) How many points were scored in the whole tournament? (b) A fan claims, \"Red scored half as many points as Blue.\" Is the claim true? Prove it with numbers.",
    answer: "(a) 180 points (b) False - half of Blue's 60 is 30, but Red scored 40", accept: ["(a) 180 points (40 + 60 + 30 + 50). (b) FALSE - half of Blue's 60 would be 30 points, but Red scored 40. Red scored MORE than half of Blue's total.", "180 points; False", "(a) 180 points (b) False", "180; False - half of 60 is 30, not 40", "180 points. False - Red scored 40, not 30"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 60], yStep: 10,
      bars: [
        { label: "Red", value: 40, tone: "a" },
        { label: "Blue", value: 60, tone: "b" },
        { label: "Green", value: 30 },
        { label: "Yellow", value: 50 },
      ],
      axisLabels: { y: "points" },
      caption: "All four values, read off the axis: 40, 60, 30, 50. The claim about Red is tested against half of Blue's 60.",
    },
    hints: [
      "For (a): what do you do with all four bar values? For (b): what number would Red NEED for the claim to be true?",
      "(a) Values are 40, 60, 30, 50. (b) Half of Blue's 60 is 30; Red's actual value is 40.",
      "(a) Add in pairs: 40 + 60 = 100 and 30 + 50 = 80, then combine. (b) 40 is not 30 and 40 > 30, so the claim fails - Red beat half of Blue.",
    ],
    wrongFeedback:
      "(a) Add all four bar values - read each against the axis, don't estimate from heights. (b) Compute half of Blue's value first, then compare Red's actual value with it.",
  },
];

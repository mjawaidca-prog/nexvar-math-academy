// Lesson ONG3U02 L1 - ON G3 D1.1 sorting by two and three attributes using tables and logic diagrams including Venn, Carroll and tree diagrams
import type { PracticeItem } from "../u04";
import type { ONG3U02LessonData } from "./index";

export const ONG3U02L1_GOAL = "I can sort data by two or three attributes using Venn and Carroll diagrams and tables, and answer questions about each region.";

export const ONG3U02L1_VOCAB = [
  { term: "Venn diagram", def: "two overlapping circles that sort by two attributes. The overlap holds items that fit BOTH attributes." },
  { term: "Carroll diagram", def: "a grid that sorts by two attributes at once: the rows are one attribute, the columns are the other." },
  { term: "Overlap (both)", def: "the part of a Venn diagram where the circles cross. Items there have both attributes." },
  { term: "Attribute", def: "a feature we sort by, like colour, size, or whether something has fur." },
];

export const ONG3U02L1_TEACHING: ONG3U02LessonData["teaching"] = {
  workedExample: "A survey of 24 students asked who swims and who skates. The Venn diagram sorts by TWO attributes at once: swims, and skates. The regions are: Swim only 7, Skate only 6, Both 5 (the overlap - these students do both), Neither 6 (outside both circles). Check the total: 7 + 6 + 5 + 6 = 24 students. Now answer questions region by region. How many swim in all? Swim only + Both = 7 + 5 = 12. How many skate in all? Skate only + Both = 6 + 5 = 11. The overlap is the key idea: students in Both are counted in the swim total AND in the skate total, but they are still only 5 students. A two-attribute diagram works because every student lands in exactly one region, so nothing is double-counted in the total.",
  selfExplanation: {
    prompt: "Why is the overlap region needed in the Venn diagram?",
    choices: ["To hold the teacher's name", "To hold students who do both activities", "To make the diagram look balanced and fill the empty space in the middle of the page"],
    answer: "To hold students who do both activities",
  },
  paired: "A Carroll diagram sorts 14 pets by fur (rows) and where they live (columns): Fur and Indoors 5, Fur and Outdoors 3, No fur and Indoors 4, No fur and Outdoors 2. How many pets have fur? -> 8: Fur and Indoors 5 + Fur and Outdoors 3 = 8.",
  faded: "Using the swim and skate Venn diagram, the students who skate in all are Skate only 6 + Both ___ = 11. -> 5",
};

export const ONG3U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A Venn diagram with two circles is best for...",
    choices: ["Sorting by two attributes and showing what fits both", "Showing only one attribute", "Drawing pictures of circles"],
    answer: "Sorting by two attributes and showing what fits both",
    hints: ["What can the overlap show that one circle cannot?", "Two circles = two attributes, and the overlap shows 'both'.", "Venn diagrams sort by two attributes and show the both group."],
    wrongFeedback: "Two circles stand for two attributes, and the overlap shows the items that have both attributes - that is what a Venn diagram is for.",
  },
  {
    n: 2, type: "short",
    question: "A Venn diagram of activities shows: Swim only 7, Skate only 6, Both swim and skate 5, Neither 6. How many students swim in all?",
    answer: "12",
    accept: ["12 students", "twelve"],
    hints: ["Swimmers are in two regions: Swim only and Both.", "Add Swim only 7 and Both 5.", "7 + 5 = 12."],
    wrongFeedback: "Students who swim are Swim only (7) plus Both (5): 7 + 5 = 12.",
  },
  {
    n: 3, type: "short",
    question: "A Venn diagram shows: Swim only 7, Skate only 6, Both swim and skate 5, Neither 6. How many students were in the survey in all?",
    answer: "24",
    accept: ["24 students", "twenty-four"],
    hints: ["Add all four regions - every student is in exactly one region.", "7 + 6 = 13, and 5 + 6 = 11.", "13 + 11 = 24."],
    wrongFeedback: "Add all four regions: 7 + 6 + 5 + 6 = 24 students.",
  },
  {
    n: 4, type: "mc",
    question: "In a Carroll diagram, each item sits in one row AND one column because...",
    choices: ["It is sorted by two attributes at the same time", "The grid has extra empty spaces to fill", "Items are allowed to move between cells"],
    answer: "It is sorted by two attributes at the same time",
    hints: ["Rows are one attribute and columns are the other.", "A pet with fur that lives indoors fits a row and a column at once.", "Two attributes at the same time: one row, one column."],
    wrongFeedback: "A Carroll diagram sorts by two attributes at once - the rows give one attribute and the columns give the other - so each item belongs in exactly one row and one column.",
  },
  {
    n: 5, type: "short",
    question: "A Carroll diagram of pets shows: Fur and Outdoors 3, No fur and Outdoors 2. How many pets live outdoors in all?",
    answer: "5",
    accept: ["5 pets", "five"],
    hints: ["Outdoors is one column - add both rows in that column.", "3 + 2.", "3 + 2 = 5."],
    wrongFeedback: "Add the Outdoors column: 3 + 2 = 5 pets live outdoors.",
  },
  {
    n: 6, type: "short",
    question: "Buttons are sorted by colour and size in a table: Blue and Big 5, Blue and Small 2. How many blue buttons are there in all?",
    answer: "7",
    accept: ["7 buttons", "seven"],
    hints: ["Blue buttons are in two cells of the table.", "Add Blue and Big 5 to Blue and Small 2.", "5 + 2 = 7."],
    wrongFeedback: "Add both blue cells: 5 + 2 = 7 blue buttons.",
  },
  {
    n: 7, type: "mc",
    question: "Buttons are sorted by colour, by size, AND by number of holes. The sort uses how many attributes?",
    choices: ["3", "2", "6"],
    answer: "3",
    hints: ["Count the features named in the question.", "Colour is one, size is two, number of holes is three.", "Three attributes are used."],
    wrongFeedback: "Colour, size and number of holes are three separate features, so the sort uses 3 attributes.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A Venn diagram shows: Swim only 7, Skate only 6, Both swim and skate 5, Neither 6. A student claims 13 students skate. (a) Is the claim right? Answer yes or no. (b) How many students actually skate?",
    answer: "(a) No (b) 11",
    accept: ["No; 11", "no, 11", "(a) No (b) 11 students"],
    hints: ["Skaters are Skate only plus Both.", "Skate only is 6 and Both is 5.", "(a) No - 6 + 5 = 11, not 13. (b) 11."],
    wrongFeedback: "Students who skate are Skate only (6) plus Both (5) = 11. The claim of 13 is wrong: (a) No (b) 11.",
  },
  {
    n: 9, type: "short",
    question: "A tree diagram sorts leaves first by colour, then by shape: Red and Round 4, Red and Pointy 3, Yellow and Round 5, Yellow and Pointy 2. How many round leaves are there in all?",
    answer: "9",
    accept: ["9 leaves", "nine"],
    hints: ["Round leaves appear in two branches of the tree.", "Red and Round 4 plus Yellow and Round 5.", "4 + 5 = 9."],
    wrongFeedback: "Add both round branches: 4 + 5 = 9 round leaves.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Buttons are sorted in a table: Red and Big 3, Red and Small 4, Blue and Big 5, Blue and Small 2. (a) How many buttons are big? (b) How many buttons are there in all?",
    answer: "(a) 8 (b) 14",
    accept: ["8; 14", "(a) 8 buttons (b) 14 buttons", "8 and 14"],
    hints: ["For (a): add the two Big cells. For (b): add all four cells.", "Big: 3 + 5 = 8. Total: 8 + Red and Small 4 + Blue and Small 2.", "(a) 8. (b) 8 + 4 + 2 = 14."],
    wrongFeedback: "Part (a): big buttons are Red and Big 3 plus Blue and Big 5 = 8. Part (b): all four cells: 3 + 4 + 5 + 2 = 14 buttons.",
  },
];

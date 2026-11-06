// Lesson G5U13 L2 - transcribed from curriculum/content/G5U13-frequency-mode.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U13L2_GOAL =
  "I can find the mode of a data set - and I know a data set can have one mode, several modes, or no mode at all.";

export const G5U13L2_VOCAB = [
  { term: "Mode", def: "the category with the highest frequency. The mode is the category's name, not the count." },
  { term: "Frequency", def: "the count of data points in a category (review from L1)." },
  { term: "No mode", def: "what a data set has when every category has the same frequency, so no category is \"most frequent.\"" },
  { term: "Multiple modes", def: "what a data set has when two or more categories tie for the highest frequency. Every tied category is a mode." },
];

export const G5U13L2_TEACHING = {
  workedExample:
    "Students were asked which pets live at their home. The frequency table is: Dog 9, Cat 6, Fish 3, None 2 (total 20). Step 1: Find the highest frequency: 9. Step 2: Read across to the category that owns it: Dog. Step 3: Say the mode properly: the mode is Dog. The 9 is Dog's frequency - it tells how many, it is not the mode itself. Say it plainly, every time: mode = the category; frequency = its count. Keep the two words separate and most mode mistakes never happen.",
  selfExplanation: {
    prompt: "Why is the mode \"Dog\" and not \"9\"?",
    choices: [
      "The mode names the category with the highest frequency; 9 is the count of answers in that category",
      "Because Dog is listed first in the table",
      "Because 9 is the frequency, and the mode is the biggest frequency",
    ],
    answer: "The mode names the category with the highest frequency; 9 is the count of answers in that category",
  },
  paired: "Favourite subjects: Math 5, Art 8, Gym 6, Music 3. What is the mode, and what is its frequency? -> Mode: Art; frequency 8",
  faded:
    "\"Shoes worn today: Sneakers 11, Boots 5, Sandals 4. The highest frequency is ___. It belongs to the category ___, so the mode is ___.\" -> 11; Sneakers; Sneakers",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "students" },
      bars: [
        { label: "Dog", value: 9, tone: "a" },
        { label: "Cat", value: 6 },
        { label: "Fish", value: 3 },
        { label: "None", value: 2 },
      ],
      caption:
        "The tallest bar is Dog, at 9 students. The mode is Dog — the category's name. The 9 is Dog's frequency: it tells how many, and it is not the mode itself.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "students" },
      bars: [
        { label: "Math", value: 5 },
        { label: "Art", value: 8, tone: "a" },
        { label: "Gym", value: 6 },
        { label: "Music", value: 3 },
      ],
      caption:
        "Art's bar is tallest, at 8. Mode: Art; its frequency is 8 — name the category for the mode, and the count for the frequency.",
    } satisfies VisualSpec,
  },
};

export const G5U13L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Favourite colours: Teal 6, Purple 3, Orange 5, Black 1. What is the mode?",
    answer: "Teal", accept: ["Teal (frequency 6)"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 8],
      axisLabels: { y: "students" },
      bars: [
        { label: "Teal", value: 6 },
        { label: "Purple", value: 3 },
        { label: "Orange", value: 5 },
        { label: "Black", value: 1 },
      ],
      caption: "Find the tallest bar first — then name its CATEGORY. The height of that bar is a frequency, and a frequency is never the mode.",
    },
    hints: [
      "What does the mode ask for - a number or a category?",
      "Find the largest frequency in the table, then slide across that row to the category name.",
      "The largest frequency is 6; the mode is the name written in that row.",
    ],
    wrongFeedback:
      "6 is the frequency - the count. The mode is the category that owns that count. Read across the row with frequency 6 and name the category.",
  },
  {
    n: 2, type: "short",
    question: "Marbles were picked from a bag and recorded: Red 3, Blue 3, Green 3, Purple 3. What is the mode?",
    answer: "No mode", accept: ["No mode - all four categories have the same frequency"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 4],
      axisLabels: { y: "marbles" },
      bars: [
        { label: "Red", value: 3 },
        { label: "Blue", value: 3 },
        { label: "Green", value: 3 },
        { label: "Purple", value: 3 },
      ],
      caption: "All four bars stand at exactly the same height, 3. No category is more frequent than the others — judge what that means for the mode.",
    },
    hints: [
      "Before naming a mode, what should you compare?",
      "Read all four frequencies out loud: 3, 3, 3, 3. Is any category more frequent than the others?",
      "When every category ties, the honest answer is the special one from Chunk B - say what the data set has instead of a mode.",
    ],
    wrongFeedback:
      "Check every frequency before answering. All four are 3 - no category is more frequent than the others, so there is no mode.",
  },
  {
    n: 3, type: "mc",
    question: "Which table shows a data set with exactly two modes?",
    choices: ["Red 5, Blue 5, Green 5", "Red 6, Blue 2, Green 6, Yellow 1", "Red 4, Blue 9, Green 3", "Red 2, Blue 5, Green 5, Yellow 5"], answer: "Red 6, Blue 2, Green 6, Yellow 1",
    hints: [
      "What are you counting in each table - categories, or top ties?",
      "In each table, find the highest frequency, then count how many categories share it: A shares three ways, B two ways, C one way, D three ways.",
      "The question wants a table where exactly two categories share the top - match that count to your tallies. (Careful: in table A the tie includes every category, which is the no-mode case, not three modes.)",
    ],
    wrongFeedback:
      "Count the categories tied at the top in each table. A ties three ways at 5 - that is no mode, since every category ties. C has one mode. D has three modes. Only B has exactly two categories sharing the highest frequency.",
  },
  {
    n: 4, type: "short",
    question: "Books borrowed from the library: Mystery 10, Comics 10, Sports 4, Poetry 4. Name all the modes.",
    answer: "Mystery and Comics", accept: ["Mystery and Comics (10 each)"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      axisLabels: { y: "books" },
      bars: [
        { label: "Mystery", value: 10 },
        { label: "Comics", value: 10 },
        { label: "Sports", value: 4 },
        { label: "Poetry", value: 4 },
      ],
      caption: "Two bars share the top height, 10. Do not stop at the first tall bar — every category standing at the top belongs in the answer.",
    },
    hints: [
      "What is the highest frequency in this table?",
      "Scan every row for that frequency - do not stop at the first row that has it.",
      "Two rows carry the top frequency; both category names belong in your answer.",
    ],
    wrongFeedback:
      "Two categories share the highest frequency, 10. A tie at the top means both are modes - naming only one leaves out half the answer. (Sports and Poetry tie too, but at the bottom - that tie does not make them modes.)",
  },
  {
    n: 5, type: "short",
    question: "A shopkeeper counts the shoes she sold this week: Runners 14, Boots 9, Sandals 14, Slippers 3. She will stock extra of the type that sold most. Which type or types should she stock extra of? Use the mode in your answer.",
    answer: "Runners and Sandals", accept: ["Runners and Sandals - two modes, 14 each"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 16], yStep: 2,
      axisLabels: { y: "pairs sold" },
      bars: [
        { label: "Runners", value: 14 },
        { label: "Boots", value: 9 },
        { label: "Sandals", value: 14 },
        { label: "Slippers", value: 3 },
      ],
      caption: "The top height, 14, is shared by two bars. 'Sold most' is the mode question — and here the mode is a tie, so the extra stock must cover both types at the top.",
    },
    hints: [
      "\"Sold most\" - which idea from this lesson answers that?",
      "Order the frequencies: 14, 14, 9, 3. The top of the order is shared.",
      "The extra stock should match the top of your order - every type sitting at the top frequency gets named.",
    ],
    wrongFeedback:
      "Runners and Sandals both sold 14 pairs - the highest frequency. The mode is a tie, so the extra stock should cover both.",
  },
  {
    n: 6, type: "mc",
    question: "Students from four grades joined art club: Grade 3 - 8 students, Grade 4 - 5 students, Grade 5 - 5 students, Grade 6 - 3 students. What is the mode?",
    choices: ["Grade 6", "8", "Grade 3", "3"], answer: "Grade 3",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "students" },
      bars: [
        { label: "Grade 3", value: 8 },
        { label: "Grade 4", value: 5 },
        { label: "Grade 5", value: 5 },
        { label: "Grade 6", value: 3 },
      ],
      caption: "The tallest bar reaches 8 students. Two choices are counts and two are categories — a mode can only be one kind. Name the category that owns the 8.",
    },
    hints: [
      "Two of the choices are counts and two are categories - which kind can a mode be?",
      "The highest frequency is 8; find which category it is attached to.",
      "The mode is that category's name - the grade with 8 students in the club.",
    ],
    wrongFeedback:
      "The mode is a category, not a count - that rules out B and D. The highest frequency is 8, and it belongs to Grade 3. (Grade 6 has the lowest frequency.)",
  },
  {
    n: 7, type: "short",
    question: "Fifteen students named their favourite lunch. The answers, in order: Soup, Pasta, Soup, Salad, Pasta, Soup, Burger, Pasta, Soup, Salad, Soup, Burger, Pasta, Soup, Salad. Build the frequencies, then state the mode.",
    answer: "Soup 6, Pasta 4, Salad 3, Burger 2; mode Soup", accept: ["Soup (6)", "Mode: Soup"],
    hints: [
      "What must you build before the mode can be read off?",
      "Tally the list in order, crossing off each answer; Soup and Pasta appear often, so use groups of five for them.",
      "Check your frequencies add to 15, then read the category with the highest frequency - that category is the mode.",
    ],
    wrongFeedback:
      "Re-tally in order, crossing off each answer - your frequencies must add to 15. Soup appears 6 times, more than any other lunch.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena looks at this table - Hockey 9, Dance 5, Swimming 7 - and says, \"The mode is 9, because 9 is the biggest frequency.\" Find Lena's mistake and write the correct mode.",
    answer: "Hockey", accept: ["The mode is Hockey. 9 is Hockey's frequency (the count); the mode is the category with the highest frequency", "Hockey (frequency 9)"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "students" },
      bars: [
        { label: "Hockey", value: 9 },
        { label: "Dance", value: 5 },
        { label: "Swimming", value: 7 },
      ],
      caption: "Lena read the tallest bar's HEIGHT and stopped. The mode is the name under that bar — the category. The 9 is only its frequency.",
    },
    hints: [
      "Lena's sentence mixes up two words from this unit - which two?",
      "In the row \"Hockey 9\", label which part is the category and which part is the frequency.",
      "Rewrite Lena's sentence keeping her number as the frequency and naming the category it belongs to as the mode.",
    ],
    wrongFeedback:
      "Lena found the right row but reported the wrong half of it. The mode names the category. Ask: \"9 is the frequency of which category?\" That category is the mode.",
  },
  {
    n: 9, type: "short",
    question: "Sign-ups for a new after-school club: Coding 13, Drama 8, Chess 13, Art 5. The principal says, \"Chess is the only mode, so we will run Chess.\" Is she right? Explain using the frequencies.",
    answer: "No - Coding and Chess tie at 13, so there are two modes", accept: ["No. Coding and Chess tie at 13 - there are two modes, so Chess is not the only mode"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 14],
      axisLabels: { y: "sign-ups" },
      bars: [
        { label: "Coding", value: 13 },
        { label: "Drama", value: 8 },
        { label: "Chess", value: 13 },
        { label: "Art", value: 5 },
      ],
      caption: "Compare the two tallest bars directly: Coding and Chess stand at exactly the same height, 13. A shared top means the word 'only' in the principal's claim fails.",
    },
    hints: [
      "What claim is the principal making about the top of the table?",
      "Read the two largest frequencies in the sign-up list and compare them directly.",
      "If the top frequency is shared, the word \"only\" in her claim fails - write your explanation around the two categories that share it.",
    ],
    wrongFeedback:
      "Compare the top of the table before agreeing. Coding has frequency 13, exactly the same as Chess. A tie at the top means two modes, and a fair decision has to deal with both.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A librarian wants to justify buying more of the most-borrowed book types. One week's borrowing: Novels 16, Comics 12, Magazines 16, Poems 6. Write the answer she should give: name the mode or modes, and justify the purchase using frequencies.",
    answer: "Novels and Magazines", accept: ["Modes: Novels and Magazines (16 each). Each was borrowed 16 times - more than Comics (12) or Poems (6) - so buy more of both"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 18], yStep: 2,
      axisLabels: { y: "borrowings" },
      bars: [
        { label: "Novels", value: 16 },
        { label: "Comics", value: 12 },
        { label: "Magazines", value: 16 },
        { label: "Poems", value: 6 },
      ],
      caption: "The top height, 16, belongs to two categories at once. A justification the librarian can use must name BOTH of them and quote their shared frequency as the evidence.",
    },
    hints: [
      "A justification needs evidence - which numbers are the evidence here?",
      "Find the highest frequency, then scan the whole table once more for any other category that matches it.",
      "Write two sentences: the first names every category at the top frequency as a mode; the second uses their shared count to say what the librarian should buy more of.",
    ],
    wrongFeedback:
      "Your answer must do three things: find the highest frequency (16), notice that TWO categories share it, and use the counts as the evidence. Buying more of only one mode ignores the tie.",
  },
];

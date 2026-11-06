// Lesson G5U13 L1 - transcribed from curriculum/content/G5U13-frequency-mode.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U13L1_GOAL =
  "I can turn a pile of survey answers into a frequency table using tally marks - and I can prove my table is complete by adding the frequencies.";

export const G5U13L1_VOCAB = [
  { term: "Data", def: "information that has been collected, such as the answers to a survey question." },
  { term: "Category", def: "one of the groups the data is sorted into. In a pet survey, Dog, Cat, Fish and Bird are categories." },
  { term: "Tally mark", def: "one small mark made for each data point as you count. Marks are grouped in fives: four upright marks with one diagonal mark across them make a group of 5." },
  { term: "Frequency", def: "the count of data points in a category. A frequency table lists each category beside its frequency. Frequency tells how many - it is a count, not the data value itself." },
];

export const G5U13L1_TEACHING = {
  workedExample:
    "A class of 20 students answered \"What is your favourite pet?\" The answers, in the order they were given, are: Dog, Cat, Dog, Fish, Cat, Dog, Bird, Cat, Dog, Fish, Dog, Cat, Bird, Dog, Cat, Fish, Dog, Cat, Bird, Dog. Step 1: Work through the list in order. For each answer, make ONE tally mark beside its category, and cross the answer off so it cannot be counted twice. Step 2: Count the tallies. Dog: one group of five and three single marks = 8. Cat: one group of five and one single mark = 6. Fish: 3 single marks = 3. Bird: 3 single marks = 3. Step 3: Write the frequency table: Dog 8, Cat 6, Fish 3, Bird 3, Total 20. Step 4: CHECK. Add the frequencies: 8 + 6 + 3 + 3 = 20. There were 20 answers, so every answer has been counted exactly once. The frequencies must always add up to the number of data points. If they do not, an answer was missed or counted twice. Say it plainly: a tally mark is a promise - one mark for one answer, never two, never zero.",
  selfExplanation: {
    prompt: "Why do we add the frequencies at the end of a frequency table?",
    choices: [
      "To check the total matches the number of answers, so no answer was missed or counted twice",
      "To decide which category is the nicest",
      "To find which category has the most answers",
    ],
    answer: "To check the total matches the number of answers, so no answer was missed or counted twice",
  },
  paired: "Sixteen students chose a favourite season: Spring, Summer, Summer, Fall, Winter, Summer, Spring, Fall, Summer, Winter, Summer, Fall, Spring, Summer, Fall, Winter. Build the frequency table and check the total. -> Spring 3, Summer 6, Fall 4, Winter 3; total 3 + 6 + 4 + 3 = 16",
  faded:
    "\"A drink survey has this table so far: Juice 4, Milk 3, Water 6, Smoothie ___. Sixteen students answered. The frequencies must add to ___. 4 + 3 + 6 = ___, so the frequency of Smoothie is 16 - ___ = ___.\" -> 16; 13; 13; 3",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "students" },
      bars: [
        { label: "Dog", value: 8, tone: "a" },
        { label: "Cat", value: 6 },
        { label: "Fish", value: 3 },
        { label: "Bird", value: 3 },
      ],
      caption:
        "The finished frequency table as bars: Dog 8, Cat 6, Fish 3, Bird 3. The check is the total — 8 + 6 + 3 + 3 = 20, the number of answers tallied.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 8],
      axisLabels: { y: "students" },
      bars: [
        { label: "Spring", value: 3 },
        { label: "Summer", value: 6, tone: "a" },
        { label: "Fall", value: 4 },
        { label: "Winter", value: 3 },
      ],
      caption:
        "The seasons table as bars: Spring 3, Summer 6, Fall 4, Winter 3 — and the check holds: 3 + 6 + 4 + 3 = 16 students.",
    } satisfies VisualSpec,
  },
};

export const G5U13L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Eighteen students answered \"How do you get to school?\" Their answers, in order: Bus, Walk, Bus, Car, Bike, Bus, Walk, Bus, Car, Bus, Walk, Bike, Bus, Car, Walk, Bus, Bike, Car. What is the frequency of Bus? What is the frequency of Bike?",
    answer: "Bus 7; Bike 3", accept: ["Bus: 7; Bike: 3", "Bus 7, Bike 3", "7; 3"],
    hints: [
      "What does \"frequency of Bus\" ask you to count?",
      "Go through the list in order; make one tally beside Bus each time the word Bus appears, crossing off each answer. Do the same for Bike.",
      "Count the Bus tallies in groups: one full group of five, then the single marks after it - add the group and the singles.",
    ],
    wrongFeedback:
      "One Bus answer was skipped. Work through the list in order and cross off each answer as you tally it. Check your work with the total: your four frequencies must add to 18.",
  },
  {
    n: 2, type: "short",
    question: "A frequency table shows favourite colours: Red 5, Blue 8, Green 3, Purple 4. How many students did not choose Blue?",
    answer: "12",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "students" },
      bars: [
        { label: "Red", value: 5 },
        { label: "Blue", value: 8, tone: "a" },
        { label: "Green", value: 3 },
        { label: "Purple", value: 4 },
      ],
      caption: "The colours table as bars. Blue's bar — the singled-out one — is the category to EXCLUDE: everyone else is Red, Green and Purple added together.",
    },
    hints: [
      "Which categories count as \"not Blue\"?",
      "A table check: the frequencies of Red, Green and Purple are the ones you need - point at each row.",
      "Add the three rows you pointed at - or subtract Blue's frequency from the total of 20; both routes use the same table.",
    ],
    wrongFeedback:
      "8 is the number who did choose Blue. The question asks for everyone else - add the frequencies of Red, Green and Purple.",
  },
  {
    n: 3, type: "mc",
    question: "A table shows fruit choices: Apples 6, Bananas 6, Oranges 4, Grapes 4. Which statement is TRUE?",
    choices: ["Apples are the most frequent fruit", "Apples and Bananas have the same, highest frequency", "Oranges have a frequency of 6", "16 students answered in all"], answer: "Apples and Bananas have the same, highest frequency",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 8],
      axisLabels: { y: "students" },
      bars: [
        { label: "Apples", value: 6, tone: "a" },
        { label: "Bananas", value: 6, tone: "a" },
        { label: "Oranges", value: 4 },
        { label: "Grapes", value: 4 },
      ],
      caption: "Two bars reach the same top height, 6, and no bar reaches higher. Test each statement against all four heights — and against their total.",
    },
    hints: [
      "What would make a statement about this table true or false?",
      "Compare the four frequencies in pairs: which two are equal, and are they the biggest? Then add all four.",
      "The true statement is the one that matches both checks - the equal top frequencies and the total of all four rows.",
    ],
    wrongFeedback:
      "Test each statement against the table. Apples and Bananas both have frequency 6 - neither one is higher - and the total is 6 + 6 + 4 + 4 = 20, not 16.",
  },
  {
    n: 4, type: "short",
    question: "Twelve students chose a recess game: Tag, Soccer, Tag, Jump rope, Soccer, Tag, Four square, Soccer, Tag, Jump rope, Soccer, Four square. Make the frequency table, then write the total number of students.",
    answer: "Tag 4, Soccer 4, Jump rope 2, Four square 2; total 12", accept: ["Tag: 4, Soccer: 4, Jump rope: 2, Four square: 2; total 12"],
    hints: [
      "How many different games appear in the list? Those are your categories.",
      "Tally in order, crossing off each answer: make a row for Tag, Soccer, Jump rope and Four square.",
      "Add your four frequencies - the sum has to match the number of students who answered.",
    ],
    wrongFeedback:
      "Your frequencies must add to the number of answers, 12. Re-tally in order, crossing off each answer as you count it.",
  },
  {
    n: 5, type: "short",
    question: "Mrs. Chen tallies the books on the returns cart: Picture books 13, Chapter books 9, Comics 7, Magazines 4. (a) How many books are on the cart in all? (b) How many more picture books than magazines are there?",
    answer: "(a) 33 (b) 9", accept: ["33; 9"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 14],
      axisLabels: { y: "books" },
      bars: [
        { label: "Picture books", value: 13 },
        { label: "Chapter books", value: 9 },
        { label: "Comics", value: 7 },
        { label: "Magazines", value: 4 },
      ],
      caption: "The returns cart as bars. Part (a) adds all four heights; part (b) compares just two bars — Picture books against Magazines.",
    },
    hints: [
      "Part (a) asks for a total; part (b) asks \"how many more\" - which operation does each need?",
      "For (a), add all four frequencies. For (b), put Picture books and Magazines side by side.",
      "For (b), subtract the smaller frequency from the larger: 13 - 4 is the comparison you need.",
    ],
    wrongFeedback:
      "For (b): 13 is the frequency of picture books by itself. \"How many more\" compares two categories - subtract the magazines: 13 - 4.",
  },
  {
    n: 6, type: "short",
    question: "Cafeteria sales on Monday: Sandwiches 14, Soup 9, Salad 6, Pasta 11. (a) How many more sandwiches than salads were sold? (b) Which category has the second-highest frequency?",
    answer: "(a) 8 (b) Pasta",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 16], yStep: 2,
      axisLabels: { y: "sold" },
      bars: [
        { label: "Sandwiches", value: 14 },
        { label: "Soup", value: 9 },
        { label: "Salad", value: 6 },
        { label: "Pasta", value: 11 },
      ],
      caption: "Monday's sales as bars. For part (b), order the four heights from greatest to least before naming anything — the second-tallest bar owns the second-highest frequency.",
    },
    hints: [
      "For (b), what must you do before you can say \"second-highest\"?",
      "Write the four frequencies in order from greatest to least, keeping each category name attached.",
      "For (a), subtract Salad's frequency from Sandwiches'. For (b), read the category attached to the second number in your ordered list.",
    ],
    wrongFeedback:
      "For (b): order all four frequencies first: 14, 11, 9, 6. The second-highest is 11, which belongs to Pasta.",
  },
  {
    n: 7, type: "mc",
    question: "A table shows Red 4, Yellow 7, Pink 5 - but 18 students were surveyed. What is true?",
    choices: ["The table is complete", "A category with frequency 2 is missing", "The total shown is 18", "Yellow's frequency should be 18"], answer: "A category with frequency 2 is missing",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 8],
      axisLabels: { y: "students" },
      bars: [
        { label: "Red", value: 4 },
        { label: "Yellow", value: 7 },
        { label: "Pink", value: 5 },
      ],
      caption: "The three bars shown add to 4 + 7 + 5 = 16 students — but 18 students were surveyed. The gap between the bars' total and 18 is what is missing.",
    },
    hints: [
      "How can you test whether a frequency table is complete?",
      "Add the three frequencies shown and compare with the number of students surveyed.",
      "The gap between your sum and 18 is the size of what is missing.",
    ],
    wrongFeedback:
      "Add the frequencies shown: 4 + 7 + 5 = 16. Eighteen students were surveyed, so 18 - 16 = 2 answers are not in the table yet.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Devon made a frequency table for 15 survey answers: Pencils 5, Pens 6, Markers 3. He says, \"My table is finished.\" Find his mistake and explain how you know.",
    answer: "The frequencies add to 14, not 15 - one answer was never counted, so the table is not finished", accept: ["14, not 15 - one answer was missed", "The table is not finished - the frequencies add to 14, not 15"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 8],
      axisLabels: { y: "answers" },
      bars: [
        { label: "Pencils", value: 5 },
        { label: "Pens", value: 6 },
        { label: "Markers", value: 3 },
      ],
      caption: "Devon's table as bars: 5, 6 and 3. Run the lesson's check — add the three heights and hold the sum beside the 15 answers he was given.",
    },
    hints: [
      "What check from this lesson can you run on Devon's table?",
      "Add his three frequencies and hold the sum beside the number of answers he was given.",
      "His sum and his answer count disagree by exactly the number of answers he missed - name that gap in your explanation.",
    ],
    wrongFeedback:
      "Add Devon's frequencies before you judge: 5 + 6 + 3 = 14. There were 15 answers, so the table cannot be finished - one answer was missed.",
  },
  {
    n: 9, type: "short",
    question: "Two classes voted for a field-day activity. Class A: Art 8, Music 5, Gym 7. Class B: Art 6, Music 9, Gym 5. Which activity did the two classes choose most often in total?",
    answer: "Art and Music tie (14 each; Gym 12)", accept: ["Art and Music tie at 14", "Art and Music (tie)"],
    hints: [
      "Why can't you just read the biggest number in either class's table?",
      "Build one combined row per activity: add Class A's frequency to Class B's for Art, then Music, then Gym.",
      "Compare your three combined totals - and before you answer, check whether the top total belongs to more than one activity.",
    ],
    wrongFeedback:
      "Add the two classes together for each activity before comparing. Art: 8 + 6 = 14. Music: 5 + 9 = 14. Gym: 7 + 5 = 12. Two activities share the top.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Twenty students named their favourite ice cream: Vanilla, Chocolate, Vanilla, Strawberry, Chocolate, Vanilla, Mint, Chocolate, Vanilla, Strawberry, Chocolate, Mint, Vanilla, Chocolate, Strawberry, Vanilla, Chocolate, Mint, Strawberry, Chocolate. Build the full frequency table, write the total, and name the category with the highest frequency.",
    answer: "Vanilla 6, Chocolate 7, Strawberry 4, Mint 3; total 20; highest frequency: Chocolate", accept: ["Chocolate (7) - Vanilla 6, Strawberry 4, Mint 3; total 20"],
    hints: [
      "What are the four categories hiding in this list?",
      "Tally in order, crossing off each answer - Chocolate and Vanilla appear often, so use groups of five for them.",
      "Add your frequencies to check against 20; then the highest frequency in your finished table names the category to report.",
    ],
    wrongFeedback:
      "Re-tally in order, crossing off each answer. Then add your frequencies - they must come to 20 because 20 students answered.",
  },
];

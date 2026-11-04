// Lesson G5U13 L5 - transcribed from curriculum/content/G5U13-frequency-mode.md
import type { PracticeItem } from "../u04";

export const G5U13L5_GOAL =
  "I can tell a closed-list question from an open-ended question, write a good closed-list question, sort open-ended answers into categories - and use the mode to answer a statistical question with evidence.";

export const G5U13L5_VOCAB = [
  { term: "Statistical question", def: "a question that is answered by collecting data, such as \"Which recess activity should get new equipment?\" It is not answered by one person's opinion or by a single fact." },
  { term: "Closed-list question", def: "a survey question that gives a list of possible responses to choose from. The choices become the categories." },
  { term: "Open-ended question", def: "a survey question that allows any response. The answers must be sorted into categories before they can be tallied." },
  { term: "Survey", def: "asking a statistical question of a group of people and collecting their responses as data." },
];

export const G5U13L5_TEACHING = {
  workedExample:
    "The statistical question is: \"Which fruit should our school store sell?\" Here are two ways to survey it. (a) Open-ended: \"What fruit should the store sell? Write your answer: ________\" Students can answer anything - apple, but also mango, kiwi, or \"the red kind.\" The answers cannot be tallied until someone sorts them into categories. The surprise answers are valuable: they can reveal a favourite nobody thought of. (b) Closed-list: \"Circle ONE: Apple / Banana / Orange / Grapes.\" The choices are given, so the answers are already in categories and can be tallied immediately. But a fruit that is not on the list can never win - if half the school loves mango, this survey will never show it. Say it plainly: neither kind is \"the good one.\" Closed-list is fast and clean; open-ended can discover things - but its answers need categorizing work before they mean anything.",
  selfExplanation: {
    prompt: "Why can closed-list answers be tallied right away?",
    choices: [
      "The choices given in the question are already the categories",
      "Fewer students bother to answer them",
    ],
    answer: "The choices given in the question are already the categories",
  },
  paired: "Which of these is a closed-list question for finding out how students get to school? (a) \"How do you get to school?\" (b) \"Circle one: Bus / Walk / Car / Bike\" -> (b) - it provides a list of possible responses to choose from; (a) allows any response, so it is open-ended",
  faded:
    "\"An open-ended pet survey collected these 8 answers: dog, puppy, cat, kitten, dog, cat, goldfish, dog. One way to categorize them is by animal, counting puppies as Dogs and kittens as Cats. Dogs = ___ (dog, puppy, dog, dog), Cats = ___, Fish = ___. Check: the categories total ___ answers.\" -> 4; 3; 1; 8",
};

export const G5U13L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "(a) \"What is your favourite sport? Write it here: ______\" (b) \"Circle your favourite sport: Soccer / Hockey / Dance.\" Which question is the closed-list question, and how can you tell?",
    answer: "(b)", accept: ["(b) - it provides a list of possible responses to choose from"],
    hints: [
      "What does a student answering each question actually receive - a blank line, or a list?",
      "Cover the question words and look only at the answer space: one is empty, the other is filled with choices.",
      "The question whose choices are printed in it is the closed-list one - your explanation should point at those printed choices.",
    ],
    wrongFeedback:
      "Look at what the answering student is given. In (a) the student can write anything at all - that is open-ended. In (b) the responses are listed in the question itself - that is the closed list.",
  },
  {
    n: 2, type: "short",
    question: "Write a closed-list question a teacher could use to find out how Grade 5 students get to school. Include at least four choices.",
    answer: "Circle ONE: How do you usually get to school? Bus / Walk / Car / Bike", accept: ["Any clear closed-list question with at least 4 sensible, non-overlapping choices"],
    hints: [
      "What two parts must a closed-list question have?",
      "Start with the question itself (\"How do you usually get to school?\"), then add the instruction \"Circle ONE\" and a row of choices.",
      "Your list needs at least four ways a Grade 5 student might really travel - check that no two choices overlap and none is a joke answer.",
    ],
    wrongFeedback:
      "A closed-list question must hand the student the list. Rewrite it with \"Circle ONE\" and at least four choices a student could actually pick.",
  },
  {
    n: 3, type: "mc",
    question: "A survey asks the open-ended question \"What is your favourite colour?\" The answers include: red, blue, red, sky blue, blue, red, navy, blue. Why are these answers hard to tally as they are?",
    choices: ["The question is a closed-list question", "The open-ended answers must be sorted into categories before they can be tallied", "Too many students answered", "Colours cannot be counted"], answer: "The open-ended answers must be sorted into categories before they can be tallied",
    hints: [
      "What extra step do open-ended answers always need before tallying?",
      "Look at the answers \"sky blue\" and \"navy\": the tallying problem is deciding what to do with answers like these.",
      "The correct choice names that step - sorting answers into categories - as the thing standing between these responses and a frequency table.",
    ],
    wrongFeedback:
      "Notice \"sky blue\" and \"navy\" - are they their own categories, or part of Blue? Open-ended answers arrive uncategorized; someone must decide the categories (for example, grouping sky blue and navy under Blue) before tallying. That decision is the extra work.",
  },
  {
    n: 4, type: "short",
    question: "Ten students listed the snack they brought: yogurt, cheese, yogurt, apple, cheese, yogurt, crackers, apple, cheese, yogurt. Categorize the answers, give each category's frequency, and state the mode.",
    answer: "Yogurt 4, Cheese 3, Apple 2, Crackers 1; mode Yogurt", accept: ["Yogurt (4) is the mode"],
    hints: [
      "What are the categories here - who decides them?",
      "The snacks themselves name the categories. Tally in order, crossing off: yogurt appears at positions 1, 3, 6, 10.",
      "Finish the other three tallies, check the frequencies add to 10, and the category with the highest frequency is the mode.",
    ],
    wrongFeedback:
      "Tally in order, crossing off each snack. Yogurt appears four times - count them: positions 1, 3, 6 and 10 in the list. Your frequencies must add to 10.",
  },
  {
    n: 5, type: "short",
    question: "A teacher asks an open-ended question - \"What should our class pet be?\" - and gets 30 different answers, almost all with a frequency of 1. (a) Explain why this survey does not give a clear answer. (b) Write a closed-list version of the question with four choices.",
    answer: "(a) With 30 different answers and nearly every frequency 1, there is no useful mode - no choice stands out, so the data cannot pick a winner (b) Circle ONE class pet: Fish / Hamster / Gecko / Turtle", accept: ["(a) No useful mode (b) Any closed-list version with four choices"],
    hints: [
      "For part (a): what does a decision need from data - and what does a frequency of 1, repeated 30 times, fail to give?",
      "A winner needs one category standing above the rest. With almost every answer unique, describe what has happened to the mode.",
      "For part (b), reuse the Q2 pattern: the same question, plus \"Circle ONE\" and four pickable class pets.",
    ],
    wrongFeedback:
      "For (a): the question was fine - the answers are the problem. Open-ended answers spread across so many categories that no category collects enough frequency to be a clear mode. A closed list gathers the votes into a few categories instead.",
  },
  {
    n: 6, type: "mc",
    question: "Which closed-list question has a problem with its choices?",
    choices: ["Favourite drink: Water / Juice / Milk / Smoothie", "Favourite pet: Dog / Cat / Dog or Cat / Fish", "Getting to school: Bus / Walk / Car / Bike", "Favourite season: Spring / Summer / Fall / Winter"], answer: "Favourite pet: Dog / Cat / Dog or Cat / Fish",
    hints: [
      "What makes a list of choices fair to tally?",
      "Test each list with one question: \"Could one student's true answer fit in two of these choices?\"",
      "Only one list fails that test - its third choice swallows its first two.",
    ],
    wrongFeedback:
      "In B, a student who likes both could pick \"Dog,\" \"Cat,\" or \"Dog or Cat\" - the choices overlap, so the same opinion can land in different categories and the frequencies stop meaning anything. Choices must not overlap.",
  },
  {
    n: 7, type: "short",
    question: "Book fair sales: Picture books 12, Chapter books 15, Comics 15, Activity books 6. The organizer says, \"Chapter books are the mode, so I'll order more chapter books only.\" Evaluate his claim and his plan.",
    answer: "The claim is half right: Chapter books tie with Comics at 15 - there are two modes, so ordering more of both fits the data", accept: ["Two modes: Chapter books and Comics (15 each) - order more of both"],
    hints: [
      "What must you check at the top of any table before agreeing with a mode claim?",
      "Write the four frequencies in order: 15, 15, 12, 6 - and keep the category names attached to the numbers.",
      "The organizer's error is an omission, not a wrong pick: his plan covers one of the two categories sitting at the top of your ordered list.",
    ],
    wrongFeedback:
      "Check the top of the table before agreeing: Comics also has frequency 15. Two categories share the highest frequency, so both are modes, and a plan based on only one of them ignores equal evidence.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A class surveyed \"What should our class grow?\" using the closed list: Tomatoes / Peppers / Flowers. Eight of the 22 students actually wanted Beans, but Beans was not a choice, so they picked something else. The results were: Tomatoes 9, Peppers 7, Flowers 6. The teacher concluded, \"Tomatoes is the mode and the class's true favourite.\" Find the problem with this survey, and explain why the conclusion cannot be trusted. How should the survey be fixed?",
    answer: "The closed list left out Beans, a choice 8 of 22 students wanted, so those students' answers were forced into categories they did not mean. The frequencies no longer show real favourites, so \"Tomatoes is the true favourite\" is not trustworthy. Fix: add Beans (and/or an \"Other\" choice) to the list and survey again", accept: ["The list was missing Beans - add Beans (and/or \"Other\") and survey again"],
    hints: [
      "The tallying in this survey was careful - so where did things go wrong: before, during, or after the counting?",
      "Eight students wanted something the list did not offer. Where did their answers end up, and what does that do to the three frequencies?",
      "Your fix must repair the list itself - name the missing choice (and the safety-net choice survey writers add) and say what has to happen before any conclusion is drawn.",
    ],
    wrongFeedback:
      "The tallying was done correctly - the problem happened earlier, when the question was written. A closed list that is missing a popular choice bends every frequency. Before trusting a mode, ask: \"Could the answer students really wanted be missing from the list?\"",
  },
  {
    n: 9, type: "short",
    question: "Eight students answered an open-ended question about the sport they play: soccer, hockey, soccer, swimming, hockey, soccer, basketball, hockey. (a) Categorize by sport and name the mode or modes. (b) Now categorize the SAME answers as \"team sports\" (soccer, hockey, basketball) and \"individual sports\" (swimming). Which category has the higher frequency?",
    answer: "(a) Soccer 3, Hockey 3, Swimming 1, Basketball 1 - two modes: Soccer and Hockey (b) Team sports 7, Individual 1 - Team sports", accept: ["(a) Two modes: Soccer and Hockey (b) Team sports (7)"],
    hints: [
      "Part (b) uses the same eight answers - what changes, the data or the categories?",
      "For (a), tally by sport: two sports reach 3. For (b), start a new tally with only two boxes and sort every answer again.",
      "In (b), three of the four sports pour into one box - add their frequencies from part (a) instead of re-counting, and compare with the single remaining answer.",
    ],
    wrongFeedback:
      "For (b): sort every answer again under the new categories: soccer (3) + hockey (3) + basketball (1) all count as team sports. The same answers can be categorized in various ways - and each way tells its own story.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The school will buy ONE new board game for the library. (a) Write a closed-list survey question with exactly four game choices. (b) The survey is given to 21 students. The results are shown as a dot plot: Chess has 6 dots, Checkers has 4 dots, Word Game has 5 dots, Card Game has 6 dots. State the mode or modes, and write a recommendation for the librarian that deals honestly with the result.",
    answer: "(a) Circle ONE game the library should buy: Chess / Checkers / Word Game / Card Game (b) Two modes: Chess and Card Game (6 each). Name both modes and either pick one with a reason beyond the count or propose a tie-break vote between the two modes", accept: ["(b) Two modes: Chess and Card Game (6 each)"],
    hints: [
      "For part (a), reuse the closed-list pattern from Q2 - with exactly four choices this time.",
      "For part (b), turn the dot plot into frequencies first: count the dots above each game (6, 4, 5, 6) and check they total 21.",
      "The top of that frequency list is shared. Your recommendation must name both games standing there, and then propose a fair way to choose between them - or give a reason, beyond the counts, for preferring one.",
    ],
    wrongFeedback:
      "Part (b) is where surveys meet real decisions. The data does not name a single winner - Chess and Card Game tie at 6. A recommendation that names only one game and calls it \"the mode\" misreports the data; name both modes, then say how the tie should be settled.",
  },
];

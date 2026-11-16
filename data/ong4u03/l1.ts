// Lesson ONG4U03 L1 - ON G4 D1.1 qualitative vs quantitative data; D1.4 creating an infographic with frequency tables, stem-and-leaf plots and multiple-bar graphs
import type { PracticeItem } from "../u04";
import type { ONG4U03LessonData } from "./index";

export const ONG4U03L1_GOAL = "I can tell qualitative data from quantitative data, and read and build parts of an infographic - frequency tables, stem-and-leaf plots and multiple-bar graphs - that tell a story about the data.";

export const ONG4U03L1_VOCAB = [
  { term: "Qualitative data", def: "data in words or categories, like favourite colour or kind of pet. It is not measured in numbers." },
  { term: "Quantitative data", def: "data in numbers that you count or measure, like height in centimetres or number of siblings." },
  { term: "Infographic", def: "a display that combines graphs, tables, pictures and a few words to tell the story of a data set." },
  { term: "Stem-and-leaf plot", def: "a display that splits each value: the stem is the first digit(s) and the leaves are the last digits, so every value can still be read." },
];

export const ONG4U03L1_TEACHING: ONG4U03LessonData["teaching"] = {
  workedExample: "Ten students recorded minutes of reading: 12, 15, 15, 21, 23, 23, 23, 31, 34, 40. First, sort the data type: minutes are measured in numbers, so this is QUANTITATIVE data. (Favourite reading spot would be qualitative - words, not numbers.) Build a stem-and-leaf plot: stems are the tens digits 1, 2, 3, 4. Row 1 | 2, 5, 5 means 12, 15, 15. Row 2 | 1, 3, 3, 3 means 21, 23, 23, 23. Row 3 | 1, 4 means 31, 34. Row 4 | 0 means 40. Every original value can still be read from the plot - that is the point of a stem-and-leaf plot. The mode is easy to spot: 23 appears three times. For an infographic titled 'Our Class Reads!', pair the plot with a frequency table and one story sentence: 'Most of us read about 23 minutes.' An infographic works when its title, labels and story sentence all point at the same message.",
  selfExplanation: {
    prompt: "Why does an infographic need a title and labels, not just a graph?",
    choices: ["Because graphs are not allowed to stand alone", "So readers can tell what the data is about and what it shows", "To use up all the empty white space on the page so the infographic looks completely full"],
    answer: "So readers can tell what the data is about and what it shows",
  },
  paired: "Is 'favourite colour' qualitative or quantitative data? -> Qualitative - it is given in words (categories), not numbers.",
  faded: "A stem-and-leaf row reads 2 | 1, 3, 3, 3. It stands for the values 21, 23, 23, ___. -> 23",
};

export const ONG4U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which of these is qualitative data?",
    choices: ["Favourite sport", "Height in centimetres", "Number of siblings"],
    answer: "Favourite sport",
    hints: ["Qualitative data is in words or categories, not numbers.", "Which choice cannot be measured with a number?", "Favourite sport is named in words - qualitative."],
    wrongFeedback: "Favourite sport is described in words, so it is qualitative. Height and number of siblings are numbers you measure or count - quantitative.",
  },
  {
    n: 2, type: "mc",
    question: "Which of these is quantitative data?",
    choices: ["Eye colour", "Mass in kilograms", "Kind of pet"],
    answer: "Mass in kilograms",
    hints: ["Quantitative data is counted or measured in numbers.", "Which choice comes with a number and a unit?", "Mass in kilograms is measured in numbers - quantitative."],
    wrongFeedback: "Mass in kilograms is a measurement in numbers, so it is quantitative. Eye colour and kind of pet are categories in words - qualitative.",
  },
  {
    n: 3, type: "short",
    question: "A stem-and-leaf row reads 3 | 1, 4. Which two values does it stand for?",
    answer: "31 and 34",
    accept: ["31, 34", "thirty-one and thirty-four"],
    hints: ["The stem is the tens digit; each leaf is a ones digit.", "Stem 3 with leaf 1 makes 31.", "Stem 3 with leaves 1 and 4 makes 31 and 34."],
    wrongFeedback: "The stem 3 is the tens digit and the leaves 1 and 4 are ones digits, so the row stands for 31 and 34.",
  },
  {
    n: 4, type: "short",
    question: "Students recorded minutes of reading: 12, 15, 15, 21, 23, 23, 23, 31, 34, 40. How many students read for exactly 23 minutes?",
    answer: "3",
    accept: ["3 students", "three"],
    hints: ["Count how many times 23 appears in the list.", "Look at the values in the twenties.", "23 appears three times."],
    wrongFeedback: "The value 23 appears three times in the list, so 3 students read for exactly 23 minutes.",
  },
  {
    n: 5, type: "mc",
    question: "A frequency table shows favourite colours: Red 6, Blue 9, Green 5. How many students were surveyed?",
    choices: ["18", "20", "21"],
    answer: "20",
    hints: ["Add the frequencies in the table.", "6 + 9 = 15, then add 5.", "6 + 9 + 5 = 20."],
    wrongFeedback: "Add the frequencies: 6 + 9 + 5 = 20 students were surveyed.",
  },
  {
    n: 6, type: "short",
    question: "A multiple-bar graph shows how students get to school. Bus: Girls 8, Boys 6. Walk: Girls 5, Boys 7. How many girls are shown in all?",
    answer: "13",
    accept: ["13 girls", "thirteen"],
    hints: ["Girls appear in two pairs: Bus and Walk.", "Add Girls on the bus (8) and Girls who walk (5).", "8 + 5 = 13."],
    wrongFeedback: "Add the two Girls bars: 8 + 5 = 13 girls.",
  },
  {
    n: 7, type: "mc",
    question: "What makes an infographic tell a story about data?",
    choices: ["A clear title, labelled displays, and a sentence saying what the data shows", "As many bright colours as possible", "Numbers with no labels at all"],
    answer: "A clear title, labelled displays, and a sentence saying what the data shows",
    hints: ["A story needs a message the reader can follow.", "Labels say what the numbers mean; the sentence states the message.", "Title + labels + a story sentence tell the story."],
    wrongFeedback: "An infographic tells a story when a clear title, labelled displays and a sentence about what the data shows all work together. Colour alone tells nothing, and unlabelled numbers mean nothing.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A student lists 'number of pets' as qualitative data. Is the student right?",
    choices: ["No - number of pets is counted in numbers, so it is quantitative", "Yes - all data about pets is qualitative", "Yes - numbers can be qualitative"],
    answer: "No - number of pets is counted in numbers, so it is quantitative",
    hints: ["Ask: is the data given in words, or in numbers?", "'Number of pets' is a count - 0, 1, 2, 3 pets.", "Counts are numbers, so the data is quantitative."],
    wrongFeedback: "The student is wrong. 'Number of pets' is a count in numbers, which makes it quantitative. 'Kind of pet' would be qualitative, because it is in words.",
  },
  {
    n: 9, type: "short",
    question: "A stem-and-leaf plot of the reading minutes 12, 15, 15, 21, 23, 23, 23, 31, 34, 40 has rows 1 | 2, 5, 5 and 2 | 1, 3, 3, 3 and 3 | 1, 4 and 4 | 0. What is the largest value in the data?",
    answer: "40",
    accept: ["40 minutes", "forty"],
    hints: ["The largest value is in the last row of the plot.", "Row 4 | 0 combines stem 4 with leaf 0.", "4 and 0 make 40."],
    wrongFeedback: "The last row, 4 | 0, stands for 40, which is the largest value in the data.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Is 'shoe size' qualitative or quantitative data? (b) Using the reading minutes 12, 15, 15, 21, 23, 23, 23, 31, 34, 40, what is the mode?",
    answer: "(a) Quantitative (b) 23",
    accept: ["Quantitative; 23", "quantitative, 23"],
    hints: ["For (a): shoe size is given as a number. For (b): find the value that appears most often.", "23 appears three times - more than any other value.", "(a) Quantitative - it is a number. (b) 23."],
    wrongFeedback: "Part (a): shoe size is a number, so it is quantitative data. Part (b): 23 appears three times, more than any other value, so the mode is 23.",
  },
];

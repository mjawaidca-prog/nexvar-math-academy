// Lesson G8U06 L3 - transcribed from curriculum/content/G8U06-inequalities.md
import type { PracticeItem } from "../u04";

export const G8U06L3_GOAL =
  "I can turn a real-world limit - a speed limit, a height restriction, a budget, a capacity - into an inequality with a defined variable, choosing strict or non-strict from the wording, and I can check a real value against it.";

export const G8U06L3_VOCAB = [
  { term: "Variable", def: "a letter standing for the quantity that can vary (h for height in cm). Always define it: \"let h = the rider's height in cm.\"" },
  { term: "\"At least\"", def: "the value or anything above it: at least 122 means 122 counts. Symbol: ≥." },
  { term: "\"At most\"", def: "the value or anything below it: at most 48 means 48 counts. Symbol: ≤. (\"No more than\" means the same.)" },
  { term: "\"More than / less than\"", def: "strictly past the value: more than 16 means 16 itself is NOT enough. Symbols: > and <. (\"Over\", \"under\", \"below\", \"fewer than\" behave the same way.)" },
];

export const G8U06L3_TEACHING = {
  workedExample:
    "\"Riders must be at least 122 cm tall.\" Write the inequality. Step 1 (define): let h = a rider's height in cm. Step 2 (translate): \"at least 122\" means 122 is allowed and anything taller is allowed. Step 3 (choose the symbol): the boundary is included -> non-strict, pointing up -> h ≥ 122. Step 4 (check): a rider of exactly 122 cm: 122 ≥ 122, rides. A rider of 121 cm: 121 ≥ 122, does not. Say it plainly: the words decide the symbol. \"At least / at most / no more than\" include the boundary; \"more than / less than / over / under\" exclude it.",
  selfExplanation: {
    prompt: "\"At most 30 students\" takes ≤ because...",
    choices: [
      "30 students is allowed - the boundary is included",
      "≤ is always used for people",
      "Because the boundary value is always included in an inequality",
    ],
    answer: "30 students is allowed - the boundary is included",
  },
  paired: "\"A bus holds at most 48 passengers.\" Define a variable and write the inequality. -> p = number of passengers; p ≤ 48.",
  faded:
    "\"'Tickets cost less than $20.' Let c = the ticket price in dollars. The boundary 20 is ______ (included/excluded), so the inequality is c ______ 20.\" -> excluded; < (c < 20)",
};

export const G8U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "\"A student must score at least 80% to earn the unit badge.\" Let s = the score in percent. The inequality is:",
    choices: ["s < 80", "s > 80", "s ≥ 80", "s ≤ 80"], answer: "s ≥ 80", accept: ["s >= 80"],
    hints: [
      "Does a score of exactly 80 earn the badge?",
      "The symbol must include 80 and allow everything above it.",
      "≥ points up and includes the boundary.",
    ],
    wrongFeedback:
      "> is the classic miss: \"at least 80\" promises that 80 itself earns the badge. Any symbol that excludes 80 contradicts the words.",
  },
  {
    n: 2, type: "short",
    question: "\"An elevator's capacity is at most 1000 kg.\" Let m = the total mass in the elevator, in kg. Write the inequality.",
    answer: "m ≤ 1000", accept: ["m <= 1000"],
    hints: [
      "Is exactly 1000 kg allowed?",
      "Allowed at the boundary and below - which symbol?",
      "m ≤ 1000.",
    ],
    wrongFeedback:
      "\"At most\" caps the quantity: the cap itself is allowed, anything above is not - that is ≤.",
  },
  {
    n: 3, type: "short",
    question: "\"Entry to the play area is for children under 12.\" Let a = a child's age in years. Write the inequality, and state whether a child who is exactly 12 may enter.",
    answer: "a < 12; no, a child who is exactly 12 may not enter", accept: ["a < 12; no - 12 < 12 is false"],
    hints: [
      "Is a 12-year-old \"under 12\"?",
      "The boundary is excluded and ages must be below it - which symbol?",
      "a < 12; exactly 12 may not enter.",
    ],
    wrongFeedback:
      "\"Under 12\" is strict: the 12th birthday ends eligibility. > and ≥ both wrongly admit 12-year-olds (and older).",
  },
  {
    n: 4, type: "mc",
    question: "\"The temperature stayed below freezing all day.\" Let t = the temperature in °C. The inequality is:",
    choices: ["t > 0", "t < 0", "t ≤ 0", "t ≥ 0"], answer: "t < 0",
    hints: [
      "Freezing is 0 °C. Is 0 itself \"below freezing\"?",
      "Boundary excluded, values below it.",
      "t < 0.",
    ],
    wrongFeedback:
      "t ≤ 0 is the trap: 0 °C IS freezing, and \"below freezing\" excludes it. Below freezing means strictly under 0.",
  },
  {
    n: 5, type: "short",
    question: "\"Each shelf can hold no more than 25 books.\" Let b = the number of books on a shelf. Write the inequality, and state whether 25 books is allowed.",
    answer: "b ≤ 25; yes, 25 books is allowed", accept: ["b ≤ 25; yes - 25 ≤ 25 is true", "b <= 25; yes"],
    hints: [
      "Is the shelf breaking the rule at exactly 25?",
      "Boundary included, values at or below.",
      "b ≤ 25; 25 is allowed.",
    ],
    wrongFeedback:
      "\"No more than\" is the same phrase family as \"at most\": the stated number is the maximum allowed, not the first forbidden one.",
  },
  {
    n: 6, type: "short",
    question: "\"A goalkeeper must be over 16 years old to join the adult league.\" Let a = age in years. Write the inequality, and state whether a player aged exactly 16 may join.",
    answer: "a > 16; no, a player aged exactly 16 may not join", accept: ["a > 16; no - 16 > 16 is false"],
    hints: [
      "Is a 16-year-old \"over 16\"?",
      "Boundary excluded, values above it.",
      "a > 16; exactly 16 may not join.",
    ],
    wrongFeedback:
      "\"Over 16\" starts AFTER 16. Compare with Q3: \"over\" and \"under\" are both strict words.",
  },
  {
    n: 7, type: "mc",
    question: "Which situation matches the inequality x > 30?",
    choices: ["A bag weighs at most 30 kg", "The class has more than 30 students", "The trip takes at most 30 minutes", "The tank holds at least 30 litres"], answer: "The class has more than 30 students",
    hints: [
      "What does x > 30 demand - boundary in or out, above or below?",
      "Eliminate every option whose phrase includes the boundary.",
      "Only \"more than 30 students\" is strict and upward.",
    ],
    wrongFeedback:
      "Read each option's phrase, not its number: the first and third options are \"at most\" (≤), the fourth is \"at least\" (≥). Only \"more than 30 students\" is a strict \"more than.\"",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For \"You must be at least 140 cm tall to ride,\" Priya writes h > 140 and concludes that a rider who is exactly 140 cm cannot ride. Find Priya's mistake and correct both the inequality and the conclusion.",
    answer: "h ≥ 140; a rider of exactly 140 cm CAN ride", accept: ["\"At least\" includes the boundary, so the inequality is h ≥ 140, and a rider of exactly 140 cm CAN ride (140 ≥ 140 is true). Priya used a strict symbol for a non-strict phrase.", "Priya should have used ≥; h ≥ 140 and the 140 cm rider can ride", "h ≥ 140; yes - a rider of exactly 140 cm can ride", "h>=140; the 140 cm rider can ride", "h ≥ 140; can ride"],
    hints: [
      "What does \"at least 140\" promise a rider who is exactly 140?",
      "The symbol must make 140 a solution and allow taller riders.",
      "h ≥ 140; the 140 cm rider can ride.",
    ],
    wrongFeedback:
      "Test the disputed value in Priya's inequality: 140 > 140 is false - but the sign in the situation says 140 is enough. The symbol, not the rider, is wrong.",
  },
  {
    n: 9, type: "short",
    question: "A parking garage sign reads \"Maximum stay: 4 hours.\" Let h = the length of a stay, in hours. Write the inequality, then state whether a 4-hour stay and a 4.5-hour stay comply.",
    answer: "h ≤ 4; the 4-hour stay complies; the 4.5-hour stay does not", accept: ["h ≤ 4; the 4-hour stay complies (4 ≤ 4 is true); the 4.5-hour stay does not (4.5 ≤ 4 is false)", "h <= 4; 4 h complies, 4.5 h does not"],
    hints: [
      "Is the maximum stay itself allowed?",
      "Boundary included, stays at or below.",
      "h ≤ 4; 4 h complies, 4.5 h does not.",
    ],
    wrongFeedback:
      "A maximum is an \"at most\" cap - the maximum itself is legal. Test each stay by substitution instead of guessing from the word \"maximum.\"",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An airline allows carry-on bags with mass up to and including 7 kg. Let m = a bag's mass in kg. Write the inequality. Then decide, with substitution checks, whether a 7 kg bag and a 7.4 kg bag are allowed.",
    answer: "m ≤ 7; the 7 kg bag is allowed; the 7.4 kg bag is not allowed", accept: ["m ≤ 7. The 7 kg bag is allowed: 7 ≤ 7 is true (\"up to and including\" names the boundary as legal). The 7.4 kg bag is not allowed: 7.4 ≤ 7 is false.", "m <= 7; 7 kg allowed, 7.4 kg not allowed", "m ≤ 7; 7 kg allowed; 7.4 kg not allowed", "m<=7; the 7 kg bag is allowed, the 7.4 kg bag is not", "m ≤ 7; allowed: 7 kg; not allowed: 7.4 kg"],
    hints: [
      "The words \"and including\" settle the symbol before any numbers appear.",
      "Substitute 7: is 7 ≤ 7 true? Substitute 7.4: is 7.4 ≤ 7 true?",
      "m ≤ 7; 7 kg allowed; 7.4 kg not allowed.",
    ],
    wrongFeedback:
      "The phrase \"up to and including\" is the situation telling you, in plain words, that the boundary is a solution - that forces ≤, and the checks follow from L2's routine.",
  },
];

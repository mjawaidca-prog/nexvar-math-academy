// Lesson U01 L7 — transcribed from curriculum/content/U01-L7-standard-algorithm-adding.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L7_GOAL =
  "I can add large whole numbers, money amounts, and metric measurements with the standard column algorithm - lining up place values (and decimal points), and regrouping whenever a column reaches ten.";

export const U01L7_VOCAB = [
  { term: "Standard algorithm", def: "the column method: write numbers in place-value columns, add right to left, one column at a time." },
  { term: "Regroup (carry)", def: "when a column totals 10 or more, trade 10 of that place for 1 of the next place: 13 ones = 1 ten and 3 ones." },
  { term: "Addend", def: "any number being added. In 348 + 96, both 348 and 96 are addends." },
  { term: "Align", def: "to line up digits by place value. With decimals, aligning the decimal points aligns every place at once." },
];

export const U01L7_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "8,476 + 5,389. Step 1: Write the addends in columns - ones under ones, tens under tens. Step 2: Ones: 6 + 9 = 15. Write 5, carry 1 ten. Tens: 7 + 8 + 1 = 16. Write 6, carry 1 hundred. Hundreds: 4 + 3 + 1 = 8. Thousands: 8 + 5 = 13. Write 13. Step 3: 8,476 + 5,389 = 13,865. Sanity check by rounding: about 8,500 + 5,400 = 13,900 - close to 13,865, so the size is right. Model both ways, side by side: the column grid with carries written small above. Regrouping is just trading - 10 of a place for 1 of the next place. Nothing is \"carried away\"; the value is conserved.",
  selfExplanation: {
    prompt: "When the ones column gives 15, we write 5 and carry 1 because...",
    choices: [
      "15 ones is the same value as 1 ten and 5 ones",
      "Columns are only allowed one digit, so the extra digit is thrown away",
    ],
    answer: "15 ones is the same value as 1 ten and 5 ones",
  },
  paired: "6,295 + 3,478 = 9,773 (ones 13: write 3 carry 1; tens 9+7+1=17: write 7 carry 1; hundreds 2+4+1=7; thousands 6+3=9)",
  faded: "\"4,568 + 2,795: ones 8+5=13, write 3 carry 1; tens 6+9+1=16, write 6 carry 1; hundreds 5+7+1=13, write ___ carry ___; thousands 4+2+1 = ___.\" -> 3; 1; 7 - total 7,363",
  visuals: {
    workedExample: {
      kind: "placeValue", variant: "algorithm",
      algorithm: { op: "add", top: "8476", bottom: "5389", carriesAbove: { 1: 1, 2: 1 }, result: "13865" },
      caption: "Regrouping is trading: 10 ones for 1 ten, 10 tens for 1 hundred. The small gold digits are the trades.",
    },
    paired: {
      kind: "placeValue", variant: "algorithm",
      algorithm: { op: "add", top: "6295", bottom: "3478", carriesAbove: { 1: 1, 2: 1 }, result: "9773" },
      caption: "Ones make a ten, tens make a hundred: 9,773.",
    },
  },
};

export const U01L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "5,648 + 3,297 = ___",
    answer: "8,945",
    hints: [
      "Which column do you start with, and what happens at 8 + 7?",
      "Ones: 8 + 7 = 15 - write 5, carry 1 into the tens.",
      "Tens 4 + 9 + 1 = 14, write 4 carry 1; hundreds 6 + 2 + 1 = 9; thousands 5 + 3 = 8: 8,945.",
    ],
    wrongFeedback:
      "A dropped carry in the early columns shifts every later column. Ones: 8 + 7 = 15, write 5 and carry 1; tens: 4 + 9 + 1 = 14, write 4 and carry 1; hundreds: 6 + 2 + 1 = 9 and thousands: 5 + 3 = 8, so 5,648 + 3,297 = 8,945.",
  },
  {
    n: 2, type: "short",
    question: "26,418 + 17,935 = ___",
    answer: "44,353",
    hints: [
      "Count the regroups before you start: which columns will pass ten?",
      "Ones 8 + 5 = 13 (carry), tens 1 + 3 + 1 = 5, hundreds 4 + 9 = 13 (carry).",
      "Thousands 6 + 7 + 1 = 14 (carry), ten-thousands 2 + 1 + 1 = 4: 44,353.",
    ],
    wrongFeedback:
      "This sum has three separate regroups, and missing any one of them shrinks the total. Ones: 8 + 5 = 13, carry 1; hundreds: 4 + 9 = 13, carry 1; thousands: 6 + 7 + 1 = 14, carry 1 into the ten-thousands, so 26,418 + 17,935 = 44,353.",
  },
  {
    n: 3, type: "mc",
    question: "7,586 + 4,297 =",
    choices: ["11,783", "11,883", "11,873", "12,883"], answer: "11,883",
    hints: [
      "Do the ones column first - what do you write and carry?",
      "Ones 6 + 7 = 13, tens 8 + 9 + 1 = 18, hundreds 5 + 2 + 1 = 8, thousands 7 + 4 = 11.",
      "Reading the written digits: 11,883. (11,783 missed the tens regroup; 11,873 mixed the carries.)",
    ],
    wrongFeedback:
      "The 11,783 choice missed the tens regroup. Ones: 6 + 7 = 13, write 3 and carry 1; tens: 8 + 9 + 1 = 18, write 8 and carry 1; hundreds: 5 + 2 + 1 = 8 and thousands: 7 + 4 = 11, so 7,586 + 4,297 = 11,883.",
  },
  {
    n: 4, type: "short",
    question: "$248.75 + $96.50 = ___",
    answer: "$345.25", accept: ["345.25"],
    hints: [
      "What must line up before you add a cent?",
      "Align decimal points; hundredths 5 + 0 = 5, tenths 7 + 5 = 12 - write 2, carry 1 into the dollars.",
      "Ones 8 + 6 + 1 = 15, tens 4 + 9 + 1 = 14, hundreds 2 + 1 = 3: $345.25.",
    ],
    wrongFeedback:
      "If the decimal points slip out of line, tenths get added as ones and the cents are lost. Align the points: hundredths 5 + 0 = 5, tenths 7 + 5 = 12, write 2 and carry 1; ones 8 + 6 + 1 = 15, write 5 and carry 1; tens 4 + 9 + 1 = 14, write 4 and carry 1; hundreds 2 + 1 = 3, so $248.75 + $96.50 = $345.25.",
  },
  {
    n: 5, type: "short",
    question: "A delivery truck drove 1,286 km on Monday and 947 km on Tuesday. How many kilometres did it drive in the two days?",
    answer: "2,233 km", accept: ["2,233", "2233"],
    hints: [
      "Two distances joined together - which operation, and how do you align 947 under 1,286?",
      "Right-align by place value (7 ones under 6 ones), NOT by the comma.",
      "Ones 13, tens 8+4+1=13, hundreds 2+9+1=12, thousands 1+1=2: 2,233 km.",
    ],
    wrongFeedback:
      "Lining 947 up by its first digit instead of by place value puts 9 in the thousands column and inflates the sum. Right-align so 7 ones sit under 6 ones: ones 6 + 7 = 13, carry 1; tens 8 + 4 + 1 = 13, carry 1; hundreds 2 + 9 + 1 = 12, carry 1; thousands 1 + 1 = 2, so 1,286 + 947 = 2,233 km.",
  },
  {
    n: 6, type: "mc",
    question: "45.8 + 3.27 =",
    choices: ["7.85", "49.07", "48.07", "49.7"], answer: "49.07",
    hints: [
      "Where does the 3 of 3.27 belong - under the 4, the 5, or the 8 of 45.8?",
      "Align decimal points and write 45.8 as 45.80; tenths are 8 + 2, hundredths 0 + 7.",
      "45.80 + 3.27 = 49.07. (7.85 is the misalignment trap: adding 3.27 to 4.58.)",
    ],
    wrongFeedback:
      "With money, the decimal points are the anchor. If the points are not in one straight line, cents are being added to dollars. Rewrite 45.8 as 45.80 and line the points up.",
  },
  {
    n: 7, type: "short",
    question: "1,205 + 348 + 96 = ___",
    answer: "1,649",
    hints: [
      "Three addends - do you need two separate additions, or can the columns handle all three at once?",
      "Align all three by place value; ones column is 5 + 8 + 6 = 19 - write 9, carry 1.",
      "Tens 0 + 4 + 9 + 1 = 14, hundreds 2 + 3 + 1 = 6, thousands 1: 1,649.",
    ],
    wrongFeedback:
      "Adding only two addends at a time is where the third addend gets dropped from a column. Stack all three by place value: ones 5 + 8 + 6 = 19, write 9 and carry 1; tens 0 + 4 + 9 + 1 = 14, write 4 and carry 1; hundreds 2 + 3 + 0 + 1 = 6 and thousands 1, so 1,205 + 348 + 96 = 1,649.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom adds 6,478 + 2,865 and gets 8,343. Find Tom's mistake and write the correct sum.",
    answer: "9,343",
    hints: [
      "Check Tom's size first: 6,478 + 2,865 must be more than 6,478 + 2,000, and closer to 9,000 than 8,000 - what does that suggest?",
      "Rebuild the columns and watch every carry, especially out of the hundreds.",
      "Carries: ones 13, tens 14, hundreds 13, thousands 6 + 2 + 1 (the carry Tom lost) = 9: 9,343.",
    ],
    wrongFeedback:
      "Your columns are right until the hundreds - 4 + 8 + 1 = 13 means a thousand MUST move into the next column. Write every carry small and immediately, and tick it off as you use it.",
  },
  {
    n: 9, type: "short",
    question: "A school raised money three ways: bake sale $1,375.50, raffle $842.25, donations $390.00. How much did the school raise in total?",
    answer: "$2,607.75", accept: ["2,607.75", "$2607.75", "2607.75"],
    hints: [
      "Align all three amounts on their decimal points - write $390 as $390.00.",
      "Cents first: hundredths 0 + 5 + 0 = 5; tenths 5 + 2 + 0 = 7 - no regroup in the cents.",
      "Dollars: ones 5 + 2 + 0 = 7; tens 7 + 4 + 9 = 20, write 0 carry 2; hundreds 3 + 8 + 3 + 2 = 16, write 6 carry 1; thousands 1 + 0 + 0 + 1 = 2: $2,607.75.",
    ],
    wrongFeedback:
      "The tens column is the trap here: 7 + 4 + 9 = 20 tens, which is 2 hundreds, not 1. Carry 2: hundreds 3 + 8 + 3 + 2 = 16, write 6 and carry 1; thousands 1 + 0 + 0 + 1 = 2, with tenths 5 + 2 + 0 = 7 and hundredths 0 + 5 + 0 = 5, so the total is $2,607.75.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - heavy regrouping",
    question: "89,476 + 6,589 = ___",
    answer: "96,065",
    hints: [
      "Estimate first: roughly 89,000 + 7,000 - your answer must land near 96,000.",
      "Work the columns: ones 6 + 9 = 15; tens 7 + 8 + 1 = 16; hundreds 4 + 5 + 1 = 10 - write 0 and carry; thousands 9 + 6 + 1 = 16.",
      "Ten-thousands 8 + 1 = 9: 96,065. Four regroups in a row is exactly where dropped carries hide.",
    ],
    wrongFeedback:
      "Your columns are right until the hundreds - 4 + 5 + 1 = 10 means a thousand MUST move into the next column. Write every carry small and immediately, and tick it off as you use it.",
  },
];

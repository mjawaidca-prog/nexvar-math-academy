// Lesson G4U11 L1 - transcribed from curriculum/content/G4U11-time-duration.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U11L1_GOAL =
  "I can read an analog clock and say the time three ways: with the hands, in words like 'quarter past' and 'quarter to,' and as a digital time - and I know 'quarter to' names the hour that is coming next.";

export const G4U11L1_VOCAB = [
  { term: "Quarter past", def: "15 minutes after the hour. The minute hand points at the 3, one quarter of the way around the clock." },
  { term: "Half past", def: "30 minutes after the hour. The minute hand points at the 6, halfway around the clock." },
  { term: "Quarter to", def: "15 minutes before the next hour. The minute hand points at the 9, and we name the hour that is coming, not the hour that has passed." },
  { term: "Minute hand", def: "the long hand. Where it points tells how many minutes have passed in the hour: at the 3 it is 15 minutes, at the 6 it is 30 minutes, at the 9 it is 45 minutes." },
];

export const G4U11L1_TEACHING = {
  workedExample:
    "A clock has its hour hand just past the 4 and its minute hand pointing at the 3. Step 1: Read the minute hand first. At the 3 means 15 minutes have passed - that is one quarter of the full turn, so this is \"quarter past.\" Step 2: Read the hour hand. It has just passed the 4, so the hour we name is 4. Step 3: Say it and write it: quarter past 4 = 4:15. Timeline check: on a timeline from 4:00 to 5:00, the mark for this time sits one quarter of the way along - the clock quarter and the timeline quarter are the same 15 minutes. Say it plainly: \"quarter past\" always goes with the hour that has JUST passed, and the digital time always ends in :15.",
  selfExplanation: {
    prompt: "The minute hand points at the 6. Why do we call that 'half past'?",
    choices: [
      "The minute hand has gone halfway around the clock - 30 of the 60 minutes",
      "The hour hand is the hand that is halfway",
    ],
    answer: "The minute hand has gone halfway around the clock - 30 of the 60 minutes",
  },
  paired: "A clock's minute hand points at the 6 and its hour hand is halfway between the 7 and the 8. Say the time in words and write it digitally. -> Half past 7 = 7:30",
  faded:
    "\"The minute hand points at the 3 and the hour hand is just past the 9. It is quarter past ___ , which is written ___ :15.\" -> 9; 9:15",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [
        { angle: 90, label: "quarter past — 15 minutes gone", tone: "a" },
        { angle: 270, label: "the rest of the hour" },
      ],
      caption: "The minute hand at the 3 has covered one quarter of the full turn — 15 minutes. With the hour hand just past 4, that is quarter past 4 = 4:15.",
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      sectors: [
        { angle: 180, label: "half past — 30 minutes gone", tone: "a" },
        { angle: 180, label: "the rest of the hour" },
      ],
      caption: "The minute hand at the 6 has gone halfway around the clock — 30 of the 60 minutes. With the hour hand halfway between 7 and 8, that is half past 7 = 7:30.",
    } satisfies VisualSpec,
  },
};

export const G4U11L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A clock's minute hand points at the 3 and its hour hand is just past the 8. Write the time in words (using \"quarter\") and as a digital time.",
    answer: "Quarter past 8; 8:15", accept: ["quarter past 8, 8:15", "Quarter past 8, 8:15"],
    visual: {
      kind: "circle",
      sectors: [
        { angle: 90, label: "one quarter of the turn — 15 minutes", tone: "a" },
        { angle: 270, label: "the rest of the hour" },
      ],
      caption: "The minute hand at the 3 has covered one quarter of the turn: 15 minutes past the hour. The hour hand has just passed 8 — name that hour after 'quarter past,' and end the digital time in :15.",
    },
    hints: [
      "Start with the minute hand - what fraction of the clock has it covered when it points at the 3?",
      "On the clock face, the 3 is one quarter of the turn: that is 15 minutes past the hour.",
      "The words are \"quarter past\" plus the hour the hour hand has just passed - it has just passed 8 - and the digital minutes are :15.",
    ],
    wrongFeedback:
      "Check the minute hand first: at the 3 it means 15 minutes have passed, so the words use \"quarter past\" and the digital time ends in :15.",
  },
  {
    n: 2, type: "short",
    question: "A clock's minute hand points at the 6 and its hour hand is halfway between the 2 and the 3. Write the time in words and as a digital time.",
    answer: "Half past 2; 2:30", accept: ["half past 2, 2:30", "Half past 2, 2:30"],
    visual: {
      kind: "circle",
      sectors: [
        { angle: 180, label: "halfway around — 30 minutes", tone: "a" },
        { angle: 180, label: "the rest of the hour" },
      ],
      caption: "The minute hand at the 6 has covered half the turn: 30 minutes. The hour hand sits between 2 and 3, so it has passed 2 — name that hour after 'half past,' with digital minutes :30.",
    },
    hints: [
      "The minute hand at the 6 has covered what fraction of the whole turn?",
      "Halfway around the clock is halfway through the hour: 30 minutes.",
      "Say \"half past\" and then the hour the hour hand has passed - it sits between 2 and 3, so it has passed 2 - with digital minutes :30.",
    ],
    wrongFeedback:
      "The minute hand at the 6 means 30 minutes - that is \"half past,\" and the hour hand sitting halfway means it has passed the 2, not the 3.",
  },
  {
    n: 3, type: "mc",
    question: "Which clock shows quarter to 5?",
    choices: ["Minute hand at the 3, hour hand just past the 4", "Minute hand at the 9, hour hand almost at the 5", "Minute hand at the 6, hour hand halfway between the 4 and the 5", "Minute hand at the 9, hour hand almost at the 4"], answer: "Minute hand at the 9, hour hand almost at the 5",
    hints: [
      "For \"quarter to 5,\" where must the minute hand point, and where must the hour hand almost be?",
      "Quarter to needs 45 minutes gone: minute hand at the 9. The named hour (5) is the one coming next.",
      "Check each option's minute hand first: only B and D point at the 9; then check which one's hour hand is almost at 5.",
    ],
    wrongFeedback:
      "\"Quarter to\" needs the minute hand at the 9 AND the hour hand almost at the hour named - 5. Option D is quarter to 4, and option A is quarter PAST 4.",
  },
  {
    n: 4, type: "short",
    question: "Write \"quarter past 6\" as a digital time.",
    answer: "6:15",
    hints: [
      "How many minutes is one quarter of an hour?",
      "Picture the clock: \"quarter past\" puts the minute hand at the 3, which is 15 minutes.",
      "The digital time keeps the hour 6 and uses 15 for the minutes.",
    ],
    wrongFeedback:
      "\"Quarter past\" means 15 minutes after the hour named, so the minutes in the digital time are 15.",
  },
  {
    n: 5, type: "short",
    question: "Soccer practice starts at half past 3. Amara writes the start time on the board as a digital time. What does she write?",
    answer: "3:30",
    hints: [
      "\"Half past\" tells you how many minutes after 3:00 practice starts - how many minutes are in half an hour?",
      "Half of 60 minutes is 30 minutes, and the timeline mark sits halfway between 3:00 and 4:00.",
      "The hour stays 3 and the minutes become 30.",
    ],
    wrongFeedback:
      "\"Half past 3\" is 30 minutes after 3:00. Half an hour is 30 minutes, not 50.",
  },
  {
    n: 6, type: "short",
    question: "A clock's minute hand points at the 9 and its hour hand is almost at the 10. Write the time in words and as a digital time.",
    answer: "Quarter to 10; 9:45", accept: ["quarter to 10, 9:45", "Quarter to 10, 9:45"],
    visual: {
      kind: "circle",
      sectors: [
        { angle: 270, label: "45 minutes gone", tone: "a" },
        { angle: 90, label: "one quarter left" },
      ],
      caption: "The minute hand at the 9 leaves only one quarter of the turn before the next hour, 10 — so the words name the NEXT hour after 'quarter to,' while the digital time keeps the hour already passed, 9, with :45.",
    },
    hints: [
      "The minute hand at the 9 - how much of the hour is left, and does \"quarter past\" or \"quarter to\" fit?",
      "Only one quarter of the turn is left before the next hour, 10.",
      "In words, name the next hour (10) after \"quarter to\"; in digital time, use the hour already passed (9) with 45 minutes.",
    ],
    wrongFeedback:
      "The minute hand at the 9 means only a quarter of the hour is left, so name the NEXT hour (10) in words - but the digital hour is the one that has passed (9), with :45 minutes.",
  },
  {
    n: 7, type: "mc",
    question: "Half past 11 is the same time as:",
    choices: ["11:15", "11:30", "11:45", "10:30"], answer: "11:30",
    hints: [
      "Convert the words to minutes first: how many minutes is \"half past\" an hour?",
      "Half of 60 is 30, so look for the option ending in :30 with hour 11.",
      "Only one option has minutes of 30 and keeps the hour at 11.",
    ],
    wrongFeedback:
      "Half of one hour is 30 minutes. \"Half past 11\" is 30 minutes after 11:00.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo looks at a clock whose minute hand points at the 9 and whose hour hand is almost at the 7. He says, \"It is quarter past 7.\" Find Leo's mistake and write the correct time in words and digitally.",
    answer: "Quarter to 7; 6:45", accept: ["The minute hand at the 9 means 45 minutes have passed and only a quarter of the hour is left, so it is quarter TO the next hour, not quarter past. Correct: quarter to 7; 6:45.", "quarter to 7, 6:45"],
    visual: {
      kind: "circle",
      sectors: [
        { angle: 270, label: "45 minutes gone", tone: "a" },
        { angle: 90, label: "one quarter left" },
      ],
      caption: "At the 9, 45 minutes are gone and one quarter is LEFT — 'past' belongs to the 3, 'to' belongs to the 9. The next hour is 7, so the words are 'quarter to 7' and the digital hour is one less, with :45. Leo named the wrong side of the hour.",
    },
    hints: [
      "What does the minute hand at the 9 tell you - minutes gone, or minutes left?",
      "At the 9, 45 minutes are gone and one quarter is left; \"past\" phrases are used at the 3, \"to\" phrases at the 9.",
      "The next hour is 7, so the words are \"quarter to 7\"; the digital hour is one less than 7, with :45 minutes.",
    ],
    wrongFeedback:
      "\"Quarter past\" only happens when the minute hand is at the 3. At the 9, ask: how much of the hour is LEFT? One quarter is left, and the next hour is 7.",
  },
  {
    n: 9, type: "short",
    question: "The school bell rings at quarter to 9 in the morning. Ravi writes the bell time as a digital time. What does he write?",
    answer: "8:45",
    visual: {
      kind: "numberLine",
      min: -2, max: 62, step: 5,
      points: [
        { value: 0, label: "8:00" },
        { value: 45, label: "?", tone: "attention" },
        { value: 60, label: "9:00" },
      ],
      bracket: { from: 45, to: 60, label: "one quarter — 15 minutes" },
      caption: "Quarter to 9 sits one quarter — 15 minutes — before 9:00 on the timeline. Counting back from 9:00 lands in the 8 o'clock hour; that landing is marked ?.",
    },
    hints: [
      "\"Quarter to 9\" - is the bell before or after 9:00, and by how much?",
      "It is one quarter (15 minutes) before 9:00 on the timeline.",
      "Counting back 15 minutes from 9:00 lands in the 8 o'clock hour, 45 minutes into it.",
    ],
    wrongFeedback:
      "\"Quarter to 9\" means 15 minutes before 9:00. Count back one quarter (15 minutes) from 9:00, or think: the hour that has passed is 8, with 45 minutes gone.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write each time in words and as a digital time. (a) Minute hand at the 3, hour hand just past the 12. (b) Minute hand at the 9, hour hand almost at the 2. (c) Minute hand at the 6, hour hand halfway between the 5 and the 6.",
    answer: "(a) Quarter past 12; 12:15 (b) Quarter to 2; 1:45 (c) Half past 5; 5:30", accept: ["quarter past 12; 12:15, quarter to 2; 1:45, half past 5; 5:30", "Quarter past 12; 12:15, Quarter to 2; 1:45, Half past 5; 5:30", "Quarter past 12; 12:15. Quarter to 2; 1:45. Half past 5; 5:30", "12:15 - quarter past 12; 1:45 - quarter to 2; 5:30 - half past 5"],
    hints: [
      "Do them one at a time: minute hand first (3, 9, or 6?), then the hour hand.",
      "(a) 3 = quarter past; (b) 9 = quarter to, so look at the hour coming next; (c) 6 = half past.",
      "For (b), the hour hand is almost at 2, so the words name 2 and the digital hour is 1 with :45; (a) and (c) keep the hour the hand has passed, with :15 and :30.",
    ],
    wrongFeedback:
      "Use the minute hand to pick the phrase first (3 = quarter past, 6 = half past, 9 = quarter to), then use the hour hand to pick the hour. For \"quarter to,\" the digital hour is one less than the hour in the words.",
  },
];

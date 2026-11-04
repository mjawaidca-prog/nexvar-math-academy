// Lesson T3U03 L1 - transcribed from curriculum/content/T3U03-linear-measurement.md
import type { PracticeItem } from "../u04";

export const T3U03L1_GOAL =
  "I can pick a referent - a familiar object whose length I know - for any common SI or imperial unit, and use it to estimate lengths and the dimensions of objects before I measure them.";

export const T3U03L1_VOCAB = [
  { term: "Referent", def: "a familiar object you use as a personal measuring stick: \"about one door tall,\" \"about six shoe-lengths.\" A good referent is always with you." },
  { term: "Estimate", def: "a reasoned approximation, found by counting referents. It is not a guess: you can always say which referent you used and how many." },
  { term: "Linear measurement", def: "a measurement of length in a straight line: a width, a height, a distance, a diameter." },
];

export const T3U03L1_TEACHING = {
  workedExample:
    "Estimate the height of a classroom whiteboard in metres, without a tape. Step 1: Choose a referent for 1 m: the height of a doorknob from the floor is about 1 m. That referent is always available. Step 2: Stack it mentally up the board: the board's height is about one doorknob-height. That is not the question - the board's LENGTH runs sideways: it spans about 3 doorknob-heights laid end to end. Step 3: Estimate ≈ 3 m. Say the whole sentence: \"About 3 metres, because it is about 3 doorknob-heights long.\" An estimate without its referent is just a number.",
  selfExplanation: {
    prompt: "Which is the best referent for 1 cm?",
    choices: [
      "The width of your baby fingernail",
      "The length of your whole hand",
    ],
    answer: "The width of your baby fingernail",
  },
  paired: "Estimate the width of a textbook in centimetres using your fingernail referent. -> about 20-22 fingernail-widths, so ≈ 21 cm (accept 18-24 cm with the referent named).",
  faded:
    "\"A water bottle is about 2 hand-widths tall. One hand-width is about 10 cm. The bottle is about 2 x 10 cm = ___ cm tall.\" -> 20 cm",
};

export const T3U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is the best referent for estimating a length in millimetres?",
    choices: ["The thickness of a dime", "The width of a thumb", "The length of a pencil", "The height of a door"], answer: "The thickness of a dime",
    hints: [
      "Which option is itself about a millimetre in size?",
      "Think of the edge of a coin between your fingers - which listed object's small dimension matches it?",
      "Eliminate anything measured in centimetres (thumb width ≈ 2 cm, pencil ≈ 19 cm, door ≈ 2 m): the millimetre-sized one remains.",
    ],
    wrongFeedback:
      "A referent must be the SIZE of the unit. A pencil is about 19 cm - that is 190 mm, useless for judging 3 mm. The dime's thickness is about 1 mm.",
  },
  {
    n: 2, type: "short",
    question: "A door is about 2 m tall. A gym wall is about 4 door-heights tall. Estimate the height of the wall, and name your referent.",
    answer: "≈ 8 m", accept: ["About 8 m", "8 m", "≈ 8 m (referent: door height, 2 m)"],
    hints: [
      "How tall is ONE referent here, and how many are stacked?",
      "Estimate = count x size of one referent.",
      "Set it up: 4 x 2 m = ? m.",
    ],
    wrongFeedback:
      "You counted referents but forgot each one is worth 2 m: 4 x 2 m. Multiply the count by the referent's size.",
  },
  {
    n: 3, type: "short",
    question: "Estimate the length of a classroom in metres. The room is about 9 big steps (paces) long, and one pace is about 1 m.",
    answer: "≈ 9 m", accept: ["About 9 m", "9 m", "8 m", "10 m"],
    hints: [
      "What is one pace worth, in metres?",
      "Nine paces, each about the same size - multiply or add repeatedly.",
      "Set it up: 9 x 1 m = ? m.",
    ],
    wrongFeedback:
      "Check the referent's size: one pace ≈ 1 m, not 10 m. 9 x 1 m. Always ask \"how big is ONE referent?\" before multiplying.",
  },
  {
    n: 4, type: "mc",
    question: "Which referent is best for estimating the width of a driveway in feet?",
    choices: ["An adult shoe", "The thickness of a dime", "A baseball bat", "A paper clip"], answer: "An adult shoe",
    hints: [
      "Which option is itself about a foot long?",
      "A shoe is worn ON a foot - its length is the classic 1 ft referent.",
      "Eliminate the cm-sized (dime, paper clip) and the yard-sized (bat): the foot-sized one remains.",
    ],
    wrongFeedback:
      "A bat is about 3 ft - a yard referent, three times too big for feet. Match the referent to the unit asked for.",
  },
  {
    n: 5, type: "short",
    question: "A picnic table is about 6 shoe-lengths long (1 ft each). Estimate its length in feet, then in yards.",
    answer: "≈ 6 ft = 2 yd", accept: ["6 ft = 2 yd", "About 6 ft, which is 2 yd"],
    hints: [
      "Six shoe-lengths at 1 ft each - how many feet is that before any converting?",
      "Feet -> yards divides by 3, because 1 yd = 3 ft.",
      "Set it up: 6 x 1 ft = ? ft; then ? / 3 = ? yd.",
    ],
    wrongFeedback:
      "6 shoe-lengths is 6 FEET. Yards come after: 6 ft / 3 ft per yard = 2 yd. Feet first, then convert.",
  },
  {
    n: 6, type: "short",
    question: "A fridge is about as tall as 6 stacked milk crates. Each crate is about 30 cm tall. Estimate the height of the fridge in metres.",
    answer: "≈ 1.8 m", accept: ["About 1.8 m", "1.8 m"],
    hints: [
      "Total height in centimetres first: how many crates, times how tall each is?",
      "Six crates of 30 cm stack to a centimetre total; metres need / 100.",
      "Set it up: 6 x 30 cm = ? cm; then ? / 100 = ? m.",
    ],
    wrongFeedback:
      "You found 180 CENTIMETRES. The question asks for metres: 180 cm / 100 = 1.8 m. The unit is part of the answer.",
  },
  {
    n: 7, type: "short",
    question: "A trundle wheel clicks once every metre. On a walk it clicked 250 times. Estimate the distance walked, in metres and in kilometres.",
    answer: "250 m = 0.25 km", accept: ["250 m, 0.25 km"],
    hints: [
      "Each click is worth how much distance?",
      "The metre answer is the click count itself; kilometres are the bigger unit, so the number must get smaller.",
      "Set it up: 250 x 1 m = ? m; then ? / 1000 = ? km.",
    ],
    wrongFeedback:
      "250 clicks at 1 m each is 250 m - about two and a half football fields, not a drive to another city. Sanity-check against the referent.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay estimates the width of a window (truly about 90 cm) as \"about 9 m,\" explaining: \"It is about 9 hand-widths, and each hand-width is 1 m.\" Find his error and give a reasonable estimate.",
    answer: "His referent size is wrong: a hand-width is about 10 cm, not 1 m. Estimate: 9 x 10 cm = 90 cm ≈ 0.9 m.",
    accept: ["The hand-width is about 10 cm, not 1 m; 9 x 10 cm = 90 cm (about 0.9 m)", "90 cm", "0.9 m"],
    hints: [
      "Test the claim \"one hand-width is 1 m\" against your own hand.",
      "Hold your hand beside a metre stick in your mind: about how many hand-widths fit in 1 m?",
      "If one hand-width ≈ 10 cm, the estimate is 9 x 10 cm = ? cm - compare that with the true 90 cm.",
    ],
    wrongFeedback:
      "The COUNT (9) is fine - the SIZE of one referent is the error. One hand-width ≈ 10 cm. A 9 m window would be as wide as a house.",
  },
  {
    n: 9, type: "short",
    question: "A running track has a lap of 400 m. A trail is about 2 km long. About how many laps of the track equal the trail?",
    answer: "5 laps", accept: ["5"],
    hints: [
      "The trail and the lap are in different units - fix that first.",
      "2 km in metres is 2 x 1000. Then: how many 400 m laps fit?",
      "Set it up: 2000 m / 400 m per lap = ? laps.",
    ],
    wrongFeedback:
      "Convert first: 2 km = 2000 m, then 2000 / 400. Dividing 2 by 400 mixes units - kilometres against metres.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Estimate the length of a school bus. A bus is about as long as 3 car lengths, and one car is about 4.5 m long. Give your estimate and the reasoning.",
    answer: "≈ 13.5 m", accept: ["About 13.5 m (3 x 4.5 m)", "13.5 m", "12 m", "15 m"],
    hints: [
      "The bus is not measured directly - what is it measured IN?",
      "Chain the referents: bus -> cars -> metres.",
      "Set it up: 3 x 4.5 m = ? m, and say both links of the chain out loud.",
    ],
    wrongFeedback:
      "That is ONE car. The referent chain has two links: bus = 3 cars, car = 4.5 m. Multiply both links: 3 x 4.5.",
  },
];

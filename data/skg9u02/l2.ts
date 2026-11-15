// Lesson SKG9U02 L2 - SK G9 SP9.3 "Demonstrate an understanding of the role
// of probability in society." (one probability supporting opposing
// positions; decisions combining theoretical, experimental and subjective
// probability - SK indicators)
import type { PracticeItem } from "../u04";
import type { SKG9U02LessonData } from "./index";

export const SKG9U02L2_GOAL =
  "I can rewrite one probability in its opposite frame (winning vs losing), judge claims built on probabilities, and describe how real decisions combine theoretical probability, experimental probability and subjective judgement.";

export const SKG9U02L2_VOCAB = [
  { term: "Complement", def: "the opposite outcome. If P(win) is 1/5, the complement - not winning - is 4/5. A probability and its complement add to 1." },
  { term: "Frame", def: "the way a fact is presented. '1 in 5 win' and '4 in 5 lose' are two frames for the same probability." },
  { term: "Absolute change", def: "the actual size of a change, not just its ratio. A risk doubling from 1 in 10 000 to 2 in 10 000 changed by only 1 in 10 000." },
];

export const SKG9U02L2_TEACHING: SKG9U02LessonData["teaching"] = {
  workedExample:
    "One probability can argue both sides. A contest advertises: '1 in 1 000 entries wins a prize!' A critic answers with the SAME probability: '999 in 1 000 entries win nothing.' Both statements are true - they are the two frames of one fact, and each side picks the frame that sounds better. Watch for the doubling trick too: 'Risk DOUBLES!' sounds terrifying, but if the risk went from 1 in 10 000 to 2 in 10 000, the absolute change is tiny and the risk is still extremely small. Finally, real decisions rarely use one kind of probability alone: a doctor combines the theory of how a test works, experimental success rates from trials, and her subjective judgement about the patient in front of her. Good decisions name all three.",
  selfExplanation: {
    prompt: "A headline says 'Risk DOUBLES!' about something that went from 1 in 10 000 to 2 in 10 000. Why can that headline mislead?",
    choices: [
      "Doubling is impossible for risks",
      "Both risks are still extremely small - the absolute change is tiny",
      "Percents cannot double",
    ],
    answer: "Both risks are still extremely small - the absolute change is tiny",
  },
  paired:
    "A contest says 1 in 8 entries wins a prize. Rewrite the same fact in the losing frame: ___ in 8 entries do not win. -> 7",
  faded:
    "'25% of flights on this route are delayed' also means ___% arrive on time, and out of 200 flights about ___ are delayed. -> 75; 50",
};

export const SKG9U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A draw gives you a 1 in 5 chance of winning. What is your chance of NOT winning, as a fraction?",
    answer: "4/5", accept: ["four fifths", "0.8"],
    hints: [
      "Winning and not winning must add to 1 (the whole).",
      "1 - 1/5 = ?",
      "The complement of 1/5 is 4/5.",
    ],
    wrongFeedback:
      "Probabilities of opposite outcomes add to 1: P(not win) = 1 - 1/5 = 4/5. The advertiser quotes the 1/5; the 4/5 is the same fact in the other frame.",
  },
  {
    n: 2, type: "mc",
    question: "Which pair of statements says exactly the SAME thing?",
    choices: [
      "1 in 4 win / 75% lose",
      "1 in 4 win / 25% lose",
      "1 in 4 win / 4 in 4 lose",
    ],
    answer: "1 in 4 win / 75% lose",
    hints: [
      "If 1/4 win, what fraction lose? Convert it to a percent.",
      "Losing = 3/4 = 75%.",
      "The matching pair is '1 in 4 win / 75% lose'.",
    ],
    wrongFeedback:
      "Winning 1 in 4 means losing 3 in 4, and 3/4 = 75%. So the same fact can be framed as '1 in 4 win' or '75% lose'. (25% lose would mean 75% WIN - a different fact.)",
  },
  {
    n: 3, type: "short",
    question: "A treatment helps 92% of patients. Out of 300 patients, about how many would it NOT help?",
    answer: "24", accept: ["24 patients", "about 24"],
    hints: [
      "First find the complement percent: 100% - 92%.",
      "8% of 300 = 0.08 x 300.",
      "About 24 patients.",
    ],
    wrongFeedback:
      "The complement frame: 100% - 92% = 8% are not helped, and 8% of 300 = 24 patients. 'Helps 92%' and 'fails about 24 in 300' are the same probability, framed two ways.",
  },
  {
    n: 4, type: "mc",
    question: "Headline: 'Phone battery fires DOUBLE in risk!' The figures: last year 1 in 50 000 phones caught fire; this year 2 in 50 000. The honest conclusion is...",
    choices: [
      "Phones are now very dangerous",
      "The risk grew, but it is still extremely small",
      "Half of all phones now catch fire",
    ],
    answer: "The risk grew, but it is still extremely small",
    hints: [
      "Compare the actual sizes, not just the word 'double'.",
      "2 in 50 000 is still only 0.004% - nowhere near half.",
      "'Double' describes the ratio; the absolute risk is still tiny.",
    ],
    wrongFeedback:
      "Doubling a minuscule risk keeps it minuscule: 2 in 50 000 is 0.004%, not 'very dangerous' and certainly not half of all phones. The headline uses the ratio and hides the absolute change.",
  },
  {
    n: 5, type: "short",
    question: "A goalie stopped 84% of shots in practice this month. In tomorrow's game she expects to face 25 shots. About how many goals should her team expect her to allow?",
    answer: "4 goals", accept: ["4", "about 4 goals"],
    hints: [
      "If she stops 84%, what percent get past her?",
      "16% of 25 shots = 0.16 x 25.",
      "About 4 goals.",
    ],
    wrongFeedback:
      "Use the complement of her practice (experimental) rate: she allows 100% - 84% = 16%, and 16% of 25 shots is 4 goals - assuming tomorrow behaves like practice, which is the assumption to notice.",
  },
  {
    n: 6, type: "mc",
    question: "Two ads promote the same game. Ad 1: '20% chance to win!' Ad 2: '80% chance to lose!' Which ad is lying?",
    choices: ["Ad 1 is lying", "Ad 2 is lying", "Neither - they state the same probability"],
    answer: "Neither - they state the same probability",
    hints: [
      "If 20% win, what percent lose?",
      "100% - 20% = 80%.",
      "20% win and 80% lose are complements - the same fact.",
    ],
    wrongFeedback:
      "Neither lies: P(win) = 20% forces P(lose) = 80%. The two ads frame one probability in opposite directions - one to attract players, one (perhaps a rival or a critic) to warn them.",
  },
  {
    n: 7, type: "short",
    question: "Out of 1 000 raffle tickets, exactly 1 wins the grand prize. As a percent, what is the chance that a single ticket wins?",
    answer: "0.1%", accept: ["0.1 percent", "0.001"],
    hints: [
      "Write 1/1000 as a decimal first.",
      "1 / 1000 = 0.001. Convert to a percent.",
      "0.001 = 0.1%.",
    ],
    wrongFeedback:
      "1/1000 = 0.001 = 0.1%. 'You could win the grand prize!' is the advertiser's frame; 0.1% - and a 99.9% chance of losing - is the same fact in full.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A blogger writes: 'This investment doubled its money last year, so there is a 100% chance it will double again this year.' (a) Is the 100% claim justified? Answer yes or no. (b) Which kind of probability is he misusing: theoretical, experimental, or subjective?",
    answer: "(a) No (b) Experimental",
    accept: ["no; experimental", "No - he treats past results (experimental) as a guarantee", "(a) No (b) Experimental probability"],
    hints: [
      "His only evidence is what happened last year. Which kind of probability comes from past results?",
      "Past performance is data from the past - it estimates, it never guarantees 100%.",
      "(a) No. (b) Experimental - last year's result is past-performance data.",
    ],
    wrongFeedback:
      "Last year's doubling is experimental evidence - a record of the past. Experimental probability can inform a judgement but can never justify 100% certainty about the future. (a) No. (b) Experimental.",
  },
  {
    n: 9, type: "mc",
    question: "Which decision uses ALL THREE kinds of probability together?",
    choices: [
      "A doctor weighing a test's known accuracy, trial success rates, and her judgement about this particular patient",
      "A student flipping one coin one time and calling heads, relying only on the theory that the two sides are equally likely",
      "A commuter reading only a weather forecast before leaving home and taking an umbrella on the strength of that single report",
    ],
    answer: "A doctor weighing a test's known accuracy, trial success rates, and her judgement about this particular patient",
    hints: [
      "Look for theory (how the thing works) + data (past results) + judgement (this case) in one choice.",
      "The coin flip is pure theory; the forecast is someone else's blend, not the reader's decision.",
      "The doctor combines all three kinds in a single decision.",
    ],
    wrongFeedback:
      "The doctor's decision mixes theoretical probability (how the test works), experimental probability (trial success rates) and subjective judgement (this patient). Real decisions in society usually blend all three like this.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A survey reports that 3 in 10 voters support a plan, and the rest do not. (a) What percent of voters do NOT support the plan? (b) A supporter writes: 'Most voters support the plan!' Is that claim true? Answer yes or no.",
    answer: "(a) 70% (b) No",
    accept: ["70%; no", "70 percent and no", "(a) 70 (b) No"],
    hints: [
      "(a) 3 in 10 support, so 7 in 10 do not - as a percent? (b) 'Most' means more than half.",
      "(a) 7/10 = 70%. (b) Support is only 30% - is that 'most'?",
      "(a) 70%. (b) No - 30% is not most.",
    ],
    wrongFeedback:
      "Part (a): if 3 in 10 support, then 7 in 10 - 70% - do not. Part (b): support is 30%, which is well under half, so 'most voters support it' is false. The supporter quoted the small frame and hoped nobody would flip it.",
  },
];

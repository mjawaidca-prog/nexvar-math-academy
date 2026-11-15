// Lesson SKG9U02 L1 - SK G9 SP9.3 "Demonstrate an understanding of the role
// of probability in society." (where quoted probabilities come from, and
// the assumptions hidden inside them)
import type { PracticeItem } from "../u04";
import type { SKG9U02LessonData } from "./index";

export const SKG9U02L1_GOAL =
  "I can explain what a quoted probability in everyday life really means, tell theoretical, experimental and subjective probabilities apart, and spot the assumptions a quoted probability depends on.";

export const SKG9U02L1_VOCAB = [
  { term: "Theoretical probability", def: "a probability worked out from equally likely outcomes, like 1/2 for heads on a fair coin. It assumes the outcomes really are equally likely." },
  { term: "Experimental probability", def: "a probability estimated from past results - trials, records or data that actually happened." },
  { term: "Subjective judgement", def: "a probability based on a person's opinion or feeling rather than on counting or data." },
  { term: "Assumption", def: "something taken for granted behind a probability - like 'the coin is fair' or 'the people surveyed are typical'." },
];

export const SKG9U02L1_TEACHING: SKG9U02LessonData["teaching"] = {
  workedExample:
    "A weather app says: '70% chance of rain tomorrow.' That does NOT mean it will rain for 70% of the day, and it does not promise rain. It means forecasters looked at many past days with conditions like tomorrow's, and on about 7 out of 10 of those days, it rained. The number is built from past data (experimental) mixed with expert judgement (subjective) - and it carries assumptions: that tomorrow really is like those past days. Every probability you meet in society - in weather, sports, medicine, advertising - is one of three kinds: THEORETICAL (counted from equally likely outcomes), EXPERIMENTAL (measured from past results), or SUBJECTIVE (someone's judgement). Naming the kind tells you what could make the number wrong.",
  selfExplanation: {
    prompt: "What does a '70% chance of rain' actually claim?",
    choices: [
      "It will rain for exactly 70% of the day and stay dry for the other 30% of the day",
      "Out of 10 similar days in the past, about 7 had rain",
      "It is certain to rain tomorrow, just not all day",
    ],
    answer: "Out of 10 similar days in the past, about 7 had rain",
  },
  paired:
    "A forecast says '30% chance of snow.' Out of 10 similar past days, about how many had snow? -> About 3: 30% of 10 days is 3 days.",
  faded:
    "A probability found by counting equally likely outcomes is ___ probability. A probability found from past results is ___ probability. -> theoretical; experimental",
};

export const SKG9U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A forecast says '40% chance of rain.' Which is the best meaning?",
    choices: [
      "It will rain for 40% of the day",
      "On about 4 out of 10 similar days, it rained",
      "Rain is impossible tomorrow",
    ],
    answer: "On about 4 out of 10 similar days, it rained",
    hints: [
      "Remember the worked example: the percent describes past similar days.",
      "40% of 10 days is 4 days.",
      "The forecast compares tomorrow to similar days that already happened.",
    ],
    wrongFeedback:
      "A rain percent is not a share of the day. It says: of 10 past days with conditions like these, about 4 had rain. Tomorrow is one day - it will either rain or not.",
  },
  {
    n: 2, type: "short",
    question: "A forecast gives a 60% chance of snow. Out of 20 similar days, about how many would you expect to have had snow?",
    answer: "12 days", accept: ["12", "about 12 days"],
    hints: [
      "Take 60% of 20.",
      "60% is 0.6, and 0.6 x 20 = ?",
      "About 12 of the 20 days.",
    ],
    wrongFeedback:
      "60% of 20 days is 0.6 x 20 = 12 days. The percent is a rate across many similar days, not a promise about any single day.",
  },
  {
    n: 3, type: "mc",
    question: "For a fair coin, P(heads) = 1/2. This probability is an example of...",
    choices: ["Experimental probability", "Theoretical probability", "Subjective judgement"],
    answer: "Theoretical probability",
    hints: [
      "Was the 1/2 measured from past flips, or worked out from the coin's structure?",
      "Two equally likely outcomes, one favourable: that is counting, not measuring.",
      "Counted from equally likely outcomes = theoretical.",
    ],
    wrongFeedback:
      "The 1/2 comes from reasoning about the coin - 1 favourable outcome out of 2 equally likely ones - not from flipping records or anyone's feelings. That makes it theoretical.",
  },
  {
    n: 4, type: "short",
    question: "In 200 free throws this season, a player scored 150 times. What is the experimental probability that she scores on a free throw, as a percent?",
    answer: "75%", accept: ["75 percent", "0.75", "75"],
    hints: [
      "Experimental probability = successes / trials, from the actual record.",
      "150 / 200 = ?",
      "150 / 200 = 0.75 = 75%.",
    ],
    wrongFeedback:
      "Use her actual results: 150 scores out of 200 attempts = 150/200 = 75%. Because it comes from past performance, it is an experimental probability.",
  },
  {
    n: 5, type: "mc",
    question: "A coach says: 'I feel we have a good chance tonight - maybe 65%.' That number is mainly...",
    choices: ["Theoretical probability", "Experimental probability", "Subjective judgement"],
    answer: "Subjective judgement",
    hints: [
      "Listen to his words: 'I feel.' Did he count outcomes or measure past games?",
      "A number based on a feeling or opinion has a specific name.",
      "'I feel' = subjective judgement.",
    ],
    wrongFeedback:
      "The coach offers no count and no data - just his feeling. A probability based on opinion is subjective judgement, however experienced the person is.",
  },
  {
    n: 6, type: "short",
    question: "A spinner has 5 equal sections and 1 is red. A student spins 10 times, never gets red, and says 'The probability of red must be 0.' Using theoretical probability, what is P(red) as a fraction?",
    answer: "1/5", accept: ["one fifth", "0.2"],
    hints: [
      "Theoretical probability comes from the spinner itself, not from 10 spins.",
      "Favourable sections / total equal sections.",
      "1 red section out of 5 equal sections: P(red) = 1/5.",
    ],
    wrongFeedback:
      "Ten spins is far too few trials to erase the spinner's structure: 1 of its 5 equal sections is red, so P(red) = 1/5. A short run with zero reds is bad luck, not a zero probability.",
  },
  {
    n: 7, type: "mc",
    question: "A survey asks 20 students at a hockey arena and announces: '90% of teens love hockey.' What is the hidden weakness?",
    choices: [
      "The sample is small and not representative of all teens",
      "90% is too big a percent to be allowed",
      "Surveys can never tell us anything",
    ],
    answer: "The sample is small and not representative of all teens",
    hints: [
      "Who was asked, and where? Would teens NOT at a hockey arena answer the same way?",
      "The claim is about ALL teens, but the people asked were picked from one very biased place.",
      "A tiny, one-sided sample cannot speak for all teens.",
    ],
    wrongFeedback:
      "The survey's assumption - 'these 20 arena fans speak for all teens' - is false. People at a hockey arena are far more likely to love hockey, and 20 people is a tiny sample. The percent is fine arithmetic on a broken assumption.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "An ad says: 'This cream works for 9 out of 10 people!' The fine print says it was tried on 10 people, all chosen by the company selling the cream. (a) Is '9 out of 10' a trustworthy probability for everyone? Answer yes or no. (b) On how many people was the cream actually tried?",
    answer: "(a) No (b) 10",
    accept: ["no; 10", "No - only 10 people, chosen by the company", "(a) No (b) 10 people"],
    hints: [
      "Read the fine print: how big was the trial, and who picked the people?",
      "(a) Ten company-chosen people cannot stand for everyone. (b) The fine print gives the number.",
      "(a) No. (b) 10 people.",
    ],
    wrongFeedback:
      "The claim rests on a broken assumption: 10 people, hand-picked by the seller, cannot represent everyone - and 9/10 from such a tiny, biased trial could easily be luck or cherry-picking. (a) No. (b) It was tried on just 10 people.",
  },
  {
    n: 9, type: "short",
    question: "A bag holds 1 red marble, 3 blue marbles and 4 green marbles. What is the theoretical probability of drawing a green marble, as a percent?",
    answer: "50%", accept: ["50 percent", "0.5", "1/2"],
    hints: [
      "Count all the marbles first: 1 + 3 + 4.",
      "P(green) = green / total = 4 / 8.",
      "4 / 8 = 1/2 = 50%.",
    ],
    wrongFeedback:
      "There are 8 marbles in all and 4 are green, so P(green) = 4/8 = 50%.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A raffle sells 200 tickets and there is 1 winning ticket. You buy 5 tickets. What is your theoretical probability of winning, as a fraction in lowest terms? (b) Are you more likely to win or to lose?",
    answer: "(a) 1/40 (b) Less likely to win",
    accept: ["1/40; less likely to win", "(a) 1/40 (b) Lose is more likely", "1/40 and losing is more likely"],
    hints: [
      "(a) Your tickets / all tickets, then reduce. (b) Compare your chance with 1/2.",
      "(a) 5 / 200 = 1 / 40. (b) 1/40 is far below one half.",
      "(a) 1/40. (b) Losing is much more likely.",
    ],
    wrongFeedback:
      "Part (a): you hold 5 of the 200 tickets, so P(win) = 5/200 = 1/40 in lowest terms. Part (b): a 1/40 chance means losing is far more likely - 39/40 of the outcomes lose.",
  },
];

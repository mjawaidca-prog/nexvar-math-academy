// Lesson ONG7U02 L1 - ON G7 F1.2/F1.4
import type { PracticeItem } from "../u04";
import type { ONG7U02LessonData } from "./index";

export const ONG7U02L1_GOAL =
  "I can identify reliable sources of financial information for reaching a goal, and describe personal and societal factors that influence financial decisions and their effects.";

export const ONG7U02L1_VOCAB = [
  { term: "Reliable source", def: "a source of information you can trust because it is knowledgeable, checks facts, and is not mainly trying to sell you something." },
  { term: "Financial goal", def: "something you plan and save toward, such as a bike, a trip, or an emergency fund." },
  { term: "Influence", def: "something that affects a decision, such as advertising, peers, family habits, culture, or your income." },
];

export const ONG7U02L1_TEACHING: ONG7U02LessonData["teaching"] = {
  workedExample:
    "Leah in Ottawa is saving toward a $240 bike. To plan, she uses two reliable sources: the Financial Consumer Agency of Canada (a federal government agency) website, which explains savings accounts without selling anything, and a bank advisor who shows her actual account rates. She ignores a social media post promising 'double your money in a month' - it is selling something and makes an unbelievable claim. Then she checks influences: an ad makes the most expensive bike seem necessary (advertising), her friends all ride a certain brand (peers), and her family's habit is to save before buying (family values). Naming the sources and the influences lets her decide with facts instead of pressure.",
  selfExplanation: {
    prompt: "Why is the government consumer agency a more reliable source than the 'double your money' post?",
    choices: [
      "It gives checked information and is not trying to sell her a product",
      "It promises the biggest profits of any source, so it must know the most about money",
      "It is more colourful and has more followers, which is how you can tell a source is trustworthy",
    ],
    answer: "It gives checked information and is not trying to sell her a product",
  },
  paired:
    "Marco wants reliable information about student bank accounts. -> He compares the account pages of two banks and checks a government consumer website. An advertisement for one bank is NOT his main source, because an ad's job is to sell that bank's account, not to compare all options fairly.",
  faded:
    "An influencer is paid to praise a budgeting app. As a source for deciding whether the app is good, this is ___ (reliable / not reliable), because the influencer is paid to sell it. -> not reliable",
};

export const ONG7U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is the most reliable source for learning how savings accounts work in Canada?",
    choices: ["The Financial Consumer Agency of Canada website", "An anonymous social media post promising huge profits", "An advertisement for one bank's account"],
    answer: "The Financial Consumer Agency of Canada website",
    hints: ["Reliable sources check facts and are not mainly selling.", "A government consumer agency informs; ads sell.", "The government agency is the reliable source."],
    wrongFeedback: "A federal consumer agency publishes checked information to protect consumers, not to sell a product. Ads and profit-promise posts are selling something, which makes them unreliable as main sources.",
  },
  {
    n: 2, type: "mc",
    question: "Sofia's friends all buy a certain brand of headphones, so she feels she should buy them too, even though a cheaper pair sounds the same. Which factor is influencing her?",
    choices: ["Peer influence", "Interest rates", "Government tax policy"],
    answer: "Peer influence",
    hints: ["The pressure comes from people her age around her.", "Friends' choices are a social factor.", "Peers are influencing Sofia."],
    wrongFeedback: "Her friends' choices are peer influence - a personal/social factor. It can push spending toward matching the group rather than comparing value.",
  },
  {
    n: 3, type: "mc",
    question: "Which factor is a SOCIETAL influence on financial decisions?",
    choices: ["One student's personal taste in music", "Advertising and media that make products seem necessary", "The colour of a wallet"],
    answer: "Advertising and media that make products seem necessary",
    hints: ["Societal means coming from society around you.", "Ads reach whole communities.", "Advertising is a societal factor."],
    wrongFeedback: "Advertising and media operate across society and shape what people feel they need. Personal taste is individual, and a wallet's colour does not influence decisions in this sense.",
  },
  {
    n: 4, type: "short",
    question: "Dev is saving $15 per week toward a goal. His goal costs $180. In how many weeks will he reach it?",
    answer: "12 weeks",
    accept: ["12", "twelve weeks", "12 wk"],
    hints: ["Divide the goal by the weekly saving.", "$180 / $15 = ?", "180 / 15 = 12 weeks."],
    wrongFeedback: "Weeks needed = $180 / $15 per week = 12 weeks.",
  },
  {
    n: 5, type: "mc",
    question: "A family's income drops for a few months. What is a likely EFFECT on their financial decisions?",
    choices: ["They may postpone large purchases and focus spending on needs", "They will automatically earn more interest", "Income never affects decisions"],
    answer: "They may postpone large purchases and focus spending on needs",
    hints: ["Less income means tighter choices.", "Needs come before wants when money is tight.", "Postponing big purchases is the likely effect."],
    wrongFeedback: "With less income, families commonly delay large purchases and prioritize needs - income level is a personal factor that directly changes decisions.",
  },
  {
    n: 6, type: "mc",
    question: "Which question helps you judge whether a financial source is reliable?",
    choices: ["Does it have the most entertaining videos?", "Who made it, and are they trying to sell me something?", "Did my friend share it first?"],
    answer: "Who made it, and are they trying to sell me something?",
    hints: ["Reliability is about the source's purpose and knowledge.", "Selling motives can bias information.", "Ask who made it and whether they are selling."],
    wrongFeedback: "Checking who produced information and whether they profit from your decision is a key reliability test. Entertainment value and sharing do not make information accurate.",
  },
  {
    n: 7, type: "mc",
    question: "In some families, saving a set amount from every paycheque is a strong habit passed down by parents. This influence is best described as...",
    choices: ["Family and cultural values", "A bank fee", "A government law"],
    answer: "Family and cultural values",
    hints: ["The influence comes from family habits and beliefs.", "It is learned at home, not charged or legislated.", "Family and cultural values are the influence."],
    wrongFeedback: "Habits and beliefs learned from family and culture are personal factors that shape decisions. They are not fees or laws.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "A reliable source says Account K pays 2% interest per year. You save $600 in Account K for one year. How much interest will you earn?",
    answer: "$12",
    accept: ["12", "12 dollars", "$12.00"],
    hints: ["Interest for one year = rate x amount saved.", "0.02 x $600 = ?", "Interest earned is $12."],
    wrongFeedback: "Interest = 0.02 x $600 = $12 for one year.",
  },
  {
    n: 9, type: "mc",
    question: "Which is the best plan for reaching a $300 goal in 10 weeks?",
    choices: ["Save whatever is left over and hope it is enough", "Save $30 each week, using information from a reliable source about accounts", "Borrow $300 now and think about repaying later"],
    answer: "Save $30 each week, using information from a reliable source about accounts",
    hints: ["$300 in 10 weeks needs a fixed weekly amount.", "$300 / 10 = $30 per week.", "A steady $30 per week plan reaches the goal."],
    wrongFeedback: "$300 / 10 weeks = $30 per week, saved steadily, reaches the goal on time. Hoping leftovers add up is not a plan, and borrowing creates a debt instead of a saving.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: an advertisement is a reliable main source for comparing all banks' accounts fairly.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["What is an advertisement's job?", "Ads promote one seller's product.", "Ads sell, they do not compare fairly: false."],
    wrongFeedback: "False. An advertisement promotes its own product; it will not fairly compare competitors. Use neutral, knowledgeable sources for comparisons.",
  },
];

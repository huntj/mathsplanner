// Teacher plans for Year 7, Probability: the probability scale, experiments, and probabilities
// that add up to 1. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";

const scale: TeachPlan = {
  lesson: "y7-probability/scale",
  preflight: [
    {
      prompt: "Is the sun certain to rise tomorrow?",
      answer: "Yes: certain",
      reteach: "It always has: certain events always happen.",
    },
    {
      prompt: "A fair coin lands heads. How likely is that?",
      answer: "An even chance",
      reteach: "Two outcomes, equally likely: heads half the time.",
    },
    {
      prompt: "Which is bigger: 0.8 or 0.3?",
      answer: "$0.8$",
      reteach: "Compare the tenths: 8 tenths beats 3 tenths.",
    },
  ],
  problem: {
    title: "The weather forecast",
    context: "Tomorrow's forecast gives a 0.8 chance of rain and a 0.1 chance of snow.",
    find: "What each means, and what to take out with you.",
    steps: [
      { step: "0 is impossible; 1 is certain", result: "both are between" },
      { step: "0.5 is an even chance", result: "0.8 is above it, 0.1 below" },
      { step: "Nearer 1 is likely; nearer 0 is unlikely", result: "rain likely, snow unlikely" },
    ],
    answer: "Rain is likely, so take an umbrella; snow is unlikely.",
  },
  nonExample: {
    text: "A probability of 1.5.",
    why: "Impossible: probabilities run from 0 to 1. Nothing is more than certain.",
  },
  hinge: {
    prompt: "Which of these is the most likely?",
    options: [
      { text: "$0.07$", means: "Read the digit 7, not 7 hundredths." },
      { text: "$0.5$", means: "An even chance: less than 0.7." },
      { text: "$0.7$", correct: true, means: "7 tenths: the closest to 1." },
      { text: "$0.65$", means: "Thinks more digits means bigger." },
    ],
  },
  faded: [
    {
      problem: "Describe a probability of 0.9.",
      steps: [
        { step: "Where is it on the scale?", result: "close to 1" },
        { step: "So it is", result: "very likely" },
      ],
      answer: "Very likely",
    },
    {
      problem: "Describe a probability of 0.5.",
      steps: [
        { step: "Where is it on the scale?", result: "halfway" },
        { step: "So it is", result: "an even chance" },
      ],
      answer: "An even chance",
    },
    {
      problem: "Describe a probability of 0.05.",
      steps: [
        { step: "Where is it on the scale?", result: "very close to 0" },
        { step: "So it is", result: "very unlikely" },
      ],
      answer: "Very unlikely",
    },
  ],
  youDo: {
    problem: "Describe a probability of 0.3, and one of 1.",
    steps: [
      { step: "0.3 is below 0.5", result: "unlikely" },
      { step: "1 is the top of the scale", result: "certain" },
    ],
    answer: "Unlikely; certain",
  },
  change: [
    { prompt: "Describe a probability of 0.", answer: "Impossible" },
    { prompt: "Describe a probability of 0.2.", changed: "A little above 0.", answer: "Unlikely" },
    { prompt: "Describe a probability of 0.5.", changed: "Halfway.", answer: "An even chance" },
    { prompt: "Describe a probability of 0.75.", changed: "Above halfway.", answer: "Likely" },
    { prompt: "Describe a probability of 1.", changed: "The top.", answer: "Certain" },
  ],
  unknown: [
    {
      prompt: "Give a probability for an event that is likely.",
      answer: "Any between 0.5 and 1, such as 0.8",
    },
    {
      prompt: "Give an event with a probability of 0.",
      answer: "Such as rolling a 7 on a normal dice",
    },
    { prompt: "Which word fits a probability of $\\frac12$?", answer: "An even chance" },
    {
      prompt: "Put 0.3, $\\frac34$ and 0.05 in order, least likely first.",
      answer: "0.05, 0.3, $\\frac34$",
    },
  ],
  contexts: [
    {
      problem: "A bag holds 9 red counters and 1 blue. Describe the chance of picking red.",
      steps: [
        { step: "9 out of 10", result: "$0.9$" },
        { step: "Nearer 1", result: "very likely" },
      ],
      answer: "Very likely",
    },
    {
      problem: "Describe the chance of rolling a 7 on a normal dice.",
      steps: [
        { step: "A dice shows 1 to 6", result: "7 can't happen" },
        { step: "On the scale", result: "0" },
      ],
      answer: "Impossible",
    },
  ],
  exit: [
    { prompt: "Describe a probability of 0.95.", answer: "Very likely" },
    {
      prompt: "Give a probability for an event that is unlikely.",
      answer: "Any between 0 and 0.5, such as 0.2",
    },
    { prompt: "What is the probability of a fair coin landing heads?", answer: "0.5" },
  ],
};

const experiments: TeachPlan = {
  lesson: "y7-probability/experiments",
  preflight: [
    {
      prompt: "Write $\\frac{30}{50}$ as a decimal.",
      answer: "$0.6$",
      reteach: "Make it out of 100: $\\frac{60}{100} = 0.6$.",
    },
    {
      prompt: "What is $\\frac14$ of 100?",
      answer: "$25$",
      reteach: "A quarter means divide by 4: $100 \\div 4 = 25$.",
    },
    {
      prompt: "Write $\\frac{10}{40}$ as a decimal.",
      answer: "$0.25$",
      reteach: "Simplify to $\\frac14$, which is 0.25.",
    },
  ],
  problem: {
    title: "A drawing pin",
    context: "A drawing pin is dropped 100 times. It lands point up 62 times.",
    find: "The probability of point up, and how many times in 500 drops.",
    steps: [
      { step: "Count the times it happened", result: "62" },
      { step: "Divide by the number of trials", result: "$62 \\div 100 = 0.62$" },
      { step: "To predict: probability × trials", result: "$0.62 \\times 500 = 310$" },
    ],
    answer: "About 0.62; about 310 times in 500 drops.",
  },
  nonExample: {
    text: "The probability a fair coin lands heads.",
    why: "The outcomes are equally likely, so it's 0.5: no experiment is needed.",
  },
  hinge: {
    prompt: "A spinner lands on red 12 times in 40 spins. Estimate P(red).",
    options: [
      { text: "$12$", means: "Gave the count, not a probability." },
      { text: "$0.12$", means: "Divided by 100, not by 40 trials." },
      { text: "$0.3$", correct: true, means: "$12 \\div 40$." },
    ],
  },
  faded: [
    {
      problem: "A coin landed heads 27 times in 50 throws. Estimate P(heads).",
      steps: [
        { step: "The times it happened", result: "27" },
        { step: "Divide by the trials", result: "$27 \\div 50 = 0.54$" },
      ],
      answer: "$0.54$",
    },
    {
      problem: "A dice showed a six 15 times in 60 rolls. Estimate P(six).",
      steps: [
        { step: "The times it happened", result: "15" },
        { step: "Divide by the trials", result: "$15 \\div 60 = 0.25$" },
      ],
      answer: "$0.25$",
    },
    {
      problem: "P(red) for a spinner is 0.3. How many reds would you expect in 200 spins?",
      steps: [
        { step: "Probability × trials", result: "$0.3 \\times 200$" },
        { step: "Work it out", result: "60" },
      ],
      answer: "About 60",
    },
  ],
  youDo: {
    problem: "A paper cup lands upright 18 times in 40 throws. Estimate P(upright).",
    steps: [
      { step: "The times it happened", result: "18" },
      { step: "Divide by the trials", result: "$18 \\div 40 = 0.45$" },
    ],
    answer: "$0.45$",
  },
  change: [
    { prompt: "Red 20 times in 50 spins. Estimate P(red).", answer: "$0.4$" },
    {
      prompt: "Red 40 times in 100 spins. Estimate P(red).",
      changed: "More trials.",
      answer: "$0.4$",
    },
    {
      prompt: "Red 45 times in 100 spins. Estimate P(red).",
      changed: "A different count.",
      answer: "$0.45$",
    },
    {
      prompt: "P(red) = 0.45. How many reds in 200 spins?",
      changed: "Now predict.",
      answer: "About 90",
    },
    {
      prompt: "P(red) = 0.45. How many reds in 1000 spins?",
      changed: "More spins.",
      answer: "About 450",
    },
  ],
  unknown: [
    {
      prompt: "P(win) was estimated as 0.2 from 50 games. How many wins were there?",
      answer: "10",
    },
    { prompt: "P(six) is $\\frac16$. How many rolls would give about 30 sixes?", answer: "180" },
    {
      prompt: "Which estimate is more reliable: 3 out of 10, or 300 out of 1000?",
      answer: "300 out of 1000: more trials",
    },
    { prompt: "P(late) = 0.1. How many late days would you expect in 20?", answer: "2" },
  ],
  contexts: [
    {
      problem:
        "A goalkeeper saved 18 of 60 penalties. Estimate the probability she saves the next.",
      steps: [
        { step: "The times it happened", result: "18" },
        { step: "Divide by the trials", result: "$18 \\div 60 = 0.3$" },
      ],
      answer: "0.3",
    },
    {
      problem: "The same keeper faces 20 penalties. How many would you expect her to save?",
      steps: [
        { step: "Probability × trials", result: "$0.3 \\times 20$" },
        { step: "Work it out", result: "6" },
      ],
      answer: "About 6",
    },
  ],
  exit: [
    { prompt: "A coin landed heads 14 times in 40 throws. Estimate P(heads).", answer: "0.35" },
    { prompt: "P(red) = 0.2. How many reds would you expect in 150 spins?", answer: "30" },
    {
      prompt: "A bus was late on 9 of 30 days. Estimate the probability it is late.",
      answer: "0.3",
    },
  ],
};

const sumToOne: TeachPlan = {
  lesson: "y7-probability/sum-to-one",
  preflight: [
    {
      prompt: "What is $1 - 0.7$?",
      answer: "$0.3$",
      reteach: "1 is 10 tenths; take 7 tenths away: 3 tenths.",
    },
    {
      prompt: "What is $0.5 + 0.2$?",
      answer: "$0.7$",
      reteach: "5 tenths and 2 tenths make 7 tenths.",
    },
    {
      prompt: "What is $1 - \\frac16$?",
      answer: "$\\frac56$",
      reteach: "1 whole is $\\frac66$; take away $\\frac16$.",
    },
  ],
  problem: {
    title: "The missing chance",
    context: "A football team's chance of winning its next match is 0.5, and of drawing is 0.2.",
    find: "The chance of losing.",
    steps: [
      { step: "Add the probabilities you know", result: "$0.5 + 0.2 = 0.7$" },
      { step: "Take the total from 1", result: "$1 - 0.7 = 0.3$" },
      { step: "Check: they all add to 1", result: "$0.5 + 0.2 + 0.3 = 1$" },
    ],
    answer: "0.3",
  },
  nonExample: {
    text: "P(rain today) = 0.6 and P(sun today) = 0.7.",
    why: "Rain and sun can both happen in one day, so they needn't add to 1: only outcomes that can't happen together and cover everything do.",
  },
  hinge: {
    prompt: "P(red) = 0.35, P(blue) = 0.4, and the rest are green. Find P(green).",
    options: [
      { text: "$0.75$", means: "Gave P(red or blue), not what's left." },
      { text: "$0.65$", means: "Took only red away from 1." },
      { text: "$0.25$", correct: true, means: "$1 - 0.75$." },
    ],
  },
  faded: [
    {
      problem: "P(rain) = 0.3. Find P(no rain).",
      steps: [
        { step: "The probability you know", result: "0.3" },
        { step: "Take it from 1", result: "0.7" },
      ],
      answer: "$0.7$",
    },
    {
      problem: "P(red) = 0.1, P(blue) = 0.6, the rest green. Find P(green).",
      steps: [
        { step: "Add the ones you know", result: "0.7" },
        { step: "Take it from 1", result: "0.3" },
      ],
      answer: "$0.3$",
    },
    {
      problem: "P(A) = $\\frac14$, P(B) = $\\frac13$, the rest is C. Find P(C).",
      steps: [
        {
          step: "Add the ones you know",
          result: "$\\frac{3}{12} + \\frac{4}{12} = \\frac{7}{12}$",
        },
        { step: "Take it from 1", result: "$\\frac{5}{12}$" },
      ],
      answer: "$\\frac{5}{12}$",
    },
  ],
  youDo: {
    problem: "P(red) = 0.15 and P(blue) = 0.45. The rest are yellow. Find P(yellow).",
    steps: [
      { step: "Add the ones you know", result: "$0.15 + 0.45 = 0.6$" },
      { step: "Take it from 1", result: "$1 - 0.6 = 0.4$" },
      { step: "Check: they all add to 1", result: "$0.15 + 0.45 + 0.4 = 1$" },
    ],
    answer: "$0.4$",
  },
  change: [
    { prompt: "P(A) = 0.3. Find P(not A).", answer: "$0.7$" },
    {
      prompt: "P(A) = 0.3, P(B) = 0.4, the rest C. Find P(C).",
      changed: "Three outcomes.",
      answer: "$0.3$",
    },
    {
      prompt: "P(A) = 0.3, P(B) = 0.4, P(C) = 0.2, the rest D. Find P(D).",
      changed: "Four outcomes.",
      answer: "$0.1$",
    },
    {
      prompt: "P(A) = $\\frac15$, P(B) = $\\frac25$, the rest C. Find P(C).",
      changed: "Fractions.",
      answer: "$\\frac25$",
    },
    {
      prompt: "P(A) = P(B) = x, P(C) = 0.4. Find x.",
      changed: "Two equal unknowns.",
      answer: "$0.3$",
    },
  ],
  unknown: [
    { prompt: "P(not win) = 0.65. Find P(win).", answer: "0.35" },
    { prompt: "Outcomes A, B and C are equally likely. Find each.", answer: "$\\frac13$" },
    {
      prompt: "A spinner has only red and blue. Red is twice as likely as blue. Find P(red).",
      answer: "$\\frac23$",
    },
    { prompt: "Can P(A) = 0.6 and P(not A) = 0.5?", answer: "No: they must add to 1" },
  ],
  contexts: [
    {
      problem: "The chance of winning a raffle is 0.02. What is the chance of not winning?",
      steps: [
        { step: "The probability you know", result: "0.02" },
        { step: "Take it from 1", result: "0.98" },
      ],
      answer: "0.98",
    },
    {
      problem:
        "A bag of 40 counters: P(red) = 0.25, P(green) = 0.4, the rest blue. How many are blue?",
      steps: [
        { step: "P(blue): take the others from 1", result: "$1 - 0.65 = 0.35$" },
        { step: "That share of 40", result: "$0.35 \\times 40 = 14$" },
      ],
      answer: "14",
    },
  ],
  exit: [
    { prompt: "P(win) = 0.45 and P(draw) = 0.3. Find P(lose).", answer: "0.25" },
    { prompt: "P(not late) = 0.85. Find P(late).", answer: "0.15" },
    {
      prompt:
        "A spinner: P(red) = $\\frac13$, P(blue) = $\\frac12$, the rest green. Find P(green).",
      answer: "$\\frac16$",
    },
  ],
};

export const y7ProbabilityPlans: TeachPlan[] = [scale, experiments, sumToOne];

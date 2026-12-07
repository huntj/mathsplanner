// Teacher plans for Year 8, Percentages: one amount as a percentage of another, changing by a
// percentage, finding the original, and simple interest. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, dec, range, gbp } from "./vary.ts";

const ofAnother: TeachPlan = {
  lesson: "y8-percentages/of-another",
  preflight: [
    {
      prompt: "Write $\\frac34$ as a percentage.",
      answer: "75%",
      reteach: "Make it out of 100: $\\frac{75}{100}$, which is 75%.",
    },
    {
      prompt: "Write 0.4 as a percentage.",
      answer: "40%",
      reteach: "Times by 100: 0.4 is 40 hundredths, 40%.",
    },
    {
      prompt: "Work out $42 \\div 60$.",
      answer: "$0.7$",
      reteach: "Simplify first: $\\frac{42}{60} = \\frac{7}{10} = 0.7$.",
    },
  ],
  problem: {
    title: "Two tests",
    context:
      "Ola scored 42 out of 60 in maths and 36 out of 45 in science. She says maths went better: 42 beats 36.",
    find: "Which test really went better.",
    steps: [
      {
        step: "Write it as a fraction: the part over the whole",
        result: "$\\frac{42}{60}$ and $\\frac{36}{45}$",
      },
      { step: "Divide to get a decimal", result: "0.7 and 0.8" },
      { step: "Times by 100 for the percentage", result: "70% and 80%" },
    ],
    answer: "Science: 80% beats 70%",
  },
  nonExample: {
    text: "Find 20% of £60.",
    why: "That's a percentage of an amount: $0.2 \\times 60 = £12$. Here we want what percentage one amount is of another.",
  },
  hinge: {
    prompt: "What percentage of 40 is 10?",
    options: [
      { text: "400%", means: "Divided the whole by the part." },
      { text: "25%", correct: true, means: "$10 \\div 40 = 0.25$." },
      { text: "10%", means: "Thinks the part is the percentage." },
      { text: "30%", means: "Took the part from the whole." },
    ],
  },
  faded: [
    {
      problem: "Write 42 out of 60 as a percentage.",
      steps: [
        { step: "Divide", result: "$42 \\div 60 = 0.7$" },
        { step: "Times by 100", result: "70%" },
      ],
      answer: "70%",
    },
    {
      problem: "Write 9 out of 12 as a percentage.",
      steps: [
        { step: "Divide", result: "$9 \\div 12 = 0.75$" },
        { step: "Times by 100", result: "75%" },
      ],
      answer: "75%",
    },
    {
      problem: "What percentage of 1 kg is 300 g?",
      steps: [
        { step: "Same units: the fraction", result: "$\\frac{300}{1000}$" },
        { step: "Divide", result: "0.3" },
        { step: "Times by 100", result: "30%" },
      ],
      answer: "30%",
    },
  ],
  youDo: {
    problem: "Write 36 out of 45 as a percentage.",
    steps: [
      { step: "Write it as a fraction: the part over the whole", result: "$\\frac{36}{45}$" },
      { step: "Divide to get a decimal", result: "0.8" },
      { step: "Times by 100 for the percentage", result: "80%" },
    ],
    answer: "80%",
  },
  change: [
    {
      prompt: "What percentage is 9 out of 12?",
      answer: "75%",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]);
        const n = r.pick(range(2, 60).filter((x) => (x * p) % 100 === 0));
        return { prompt: `What percentage is ${(n * p) / 100} out of ${n}?`, answer: `${p}%` };
      },
    },
    {
      prompt: "What percentage is 9 out of 36?",
      changed: "A bigger whole.",
      answer: "25%",
      vary: (r) => {
        const p = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 75]);
        const n = r.pick(range(10, 80).filter((x) => (x * p) % 100 === 0));
        return { prompt: `What percentage is ${(n * p) / 100} out of ${n}?`, answer: `${p}%` };
      },
    },
    {
      prompt: "What percentage is 9 out of 9?",
      changed: "The part is the whole.",
      answer: "100%",
      vary: (r) => {
        const n = r.int(2, 50);
        return { prompt: `What percentage is ${n} out of ${n}?`, answer: "100%" };
      },
    },
    {
      prompt: "What percentage is 18 out of 12?",
      changed: "The part is bigger.",
      answer: "150%",
      vary: (r) => {
        const p = r.pick([110, 120, 125, 150, 175, 200, 250, 300]);
        const n = r.pick(range(2, 40).filter((x) => (x * p) % 100 === 0));
        return { prompt: `What percentage is ${(n * p) / 100} out of ${n}?`, answer: `${p}%` };
      },
    },
    {
      prompt: "What percentage of £2 is 50p?",
      changed: "Different units.",
      answer: "25%",
      vary: (r) => {
        const a = r.int(1, 10);
        const p = r.pick([5, 10, 20, 25, 50, 75].filter((x) => a * x < 100));
        return { prompt: `What percentage of £${a} is ${a * p}p?`, answer: `${p}%` };
      },
    },
  ],
  unknown: [
    {
      prompt: "15 is 30% of what number?",
      answer: "50",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50, 60, 75, 80]);
        const w = r.pick(range(4, 120).filter((x) => (x * p) % 100 === 0));
        return { prompt: `${(w * p) / 100} is ${p}% of what number?`, answer: `${w}` };
      },
    },
    {
      prompt: "What is 30% of 50?",
      answer: "15",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50, 60, 75, 80]);
        const w = r.pick(range(4, 120).filter((x) => (x * p) % 100 === 0));
        return { prompt: `What is ${p}% of ${w}?`, answer: `${(w * p) / 100}` };
      },
    },
    {
      prompt: "A part of 80 is 25%. What is the part?",
      answer: "20",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50, 60, 75, 80]);
        const w = r.pick(range(4, 120).filter((x) => (x * p) % 100 === 0));
        return { prompt: `A part of ${w} is ${p}%. What is the part?`, answer: `${(w * p) / 100}` };
      },
    },
    { prompt: "Can a part be more than 100% of a whole?", answer: "Yes, if it's bigger" },
  ],
  contexts: [
    {
      problem: "A team won 18 of its 24 games. What percentage did it win?",
      steps: [
        { step: "Divide", result: "$18 \\div 24 = 0.75$" },
        { step: "Times by 100", result: "75%" },
      ],
      answer: "75%",
    },
    {
      problem: "A £50 phone bill had £4 of texts. What percentage was texts?",
      steps: [
        { step: "Divide", result: "$4 \\div 50 = 0.08$" },
        { step: "Times by 100", result: "8%" },
      ],
      answer: "8%",
    },
  ],
  exit: [
    { prompt: "Write 12 out of 20 as a percentage.", answer: "60%" },
    { prompt: "18 is 45% of what number?", answer: "40" },
    { prompt: "A class has 30 pupils; 21 walk to school. What percentage walk?", answer: "70%" },
  ],
};

const change: TeachPlan = {
  lesson: "y8-percentages/change",
  preflight: [
    { prompt: "Find 10% of £250.", answer: "£25", reteach: "10% is a tenth: divide by 10." },
    {
      prompt: "Write 85% as a decimal.",
      answer: "$0.85$",
      reteach: "Per cent means out of 100: 85 ÷ 100.",
    },
    {
      prompt: "Work out $250 \\times 1.1$.",
      answer: "$275$",
      reteach: "$250 \\times 1 = 250$, plus $250 \\times 0.1 = 25$.",
    },
  ],
  problem: {
    title: "The bus fare",
    context: "A bus fare is £2.50. It goes up by 12%.",
    find: "The new fare.",
    steps: [
      { step: "Up: 100% plus the change", result: "112%" },
      { step: "Write it as a decimal: the multiplier", result: "1.12" },
      { step: "Times the amount by the multiplier", result: "$2.50 \\times 1.12 = 2.80$" },
    ],
    answer: "£2.80",
  },
  nonExample: {
    text: "A fare goes up by 30p.",
    why: "That's an amount, not a percentage: just add 30p. No multiplier needed.",
  },
  hinge: {
    prompt: "The multiplier for a 30% decrease is…",
    options: [
      { text: "0.3", means: "Used the change, not what's left." },
      { text: "1.3", means: "That's an increase." },
      { text: "0.7", correct: true, means: "100% − 30% = 70%." },
      { text: "−0.3", means: "Thinks a decrease needs a negative." },
    ],
  },
  faded: [
    {
      problem: "Increase £250 by 12%.",
      steps: [
        { step: "The multiplier", result: "1.12" },
        { step: "Times the amount", result: "£280" },
      ],
      answer: "£280",
    },
    {
      problem: "Decrease £80 by 15%.",
      steps: [
        { step: "The multiplier", result: "0.85" },
        { step: "Times the amount", result: "£68" },
      ],
      answer: "£68",
    },
    {
      problem: "Increase 40 kg by 5%.",
      steps: [
        { step: "The percentage", result: "105%" },
        { step: "The multiplier", result: "1.05" },
        { step: "Times the amount", result: "42 kg" },
      ],
      answer: "42 kg",
    },
  ],
  youDo: {
    problem: "Decrease £120 by 25%.",
    steps: [
      { step: "Down: 100% minus the change", result: "75%" },
      { step: "Write it as a decimal: the multiplier", result: "0.75" },
      { step: "Times the amount by the multiplier", result: "$120 \\times 0.75 = 90$" },
    ],
    answer: "£90",
  },
  change: [
    {
      prompt: "The multiplier for a 4% rise?",
      answer: "1.04",
      vary: (r) => {
        const p = r.int(1, 9);
        return { prompt: `The multiplier for a ${p}% rise?`, answer: tn(dec(100 + p, 2)) };
      },
    },
    {
      prompt: "The multiplier for a 40% rise?",
      changed: "Ten times the change.",
      answer: "1.4",
      vary: (r) => {
        const p = r.pick([10, 15, 20, 25, 30, 35, 45, 50, 60, 70, 75, 80, 90]);
        return { prompt: `The multiplier for a ${p}% rise?`, answer: tn(dec(100 + p, 2)) };
      },
    },
    {
      prompt: "The multiplier for a 40% fall?",
      changed: "Down, not up.",
      answer: "0.6",
      vary: (r) => {
        const p = r.pick([5, 10, 15, 20, 25, 30, 35, 45, 50, 60, 70, 75, 80, 90]);
        return { prompt: `The multiplier for a ${p}% fall?`, answer: tn(dec(100 - p, 2)) };
      },
    },
    {
      prompt: "The multiplier for a 100% rise?",
      changed: "Doubling.",
      answer: "2",
      vary: (r) => {
        const p = r.pick([120, 125, 150, 175, 200, 250, 300, 400, 500]);
        return { prompt: `The multiplier for a ${p}% rise?`, answer: tn(dec(100 + p, 2)) };
      },
    },
    {
      prompt: "The multiplier for a 2.5% rise?",
      changed: "A decimal percentage.",
      answer: "1.025",
      vary: (r) => {
        const q = r.pick([15, 25, 35, 45, 55, 65, 75, 85, 95, 125, 175]);
        return {
          prompt: `The multiplier for a ${tn(dec(q, 1))}% rise?`,
          answer: tn(dec(1000 + q, 3)),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A price is multiplied by 0.8. What happened?",
      answer: "A 20% decrease",
      vary: (r) => {
        const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]);
        return {
          prompt: `A price is multiplied by ${tn(dec(100 - p, 2))}. What happened?`,
          answer: `A ${p}% decrease`,
        };
      },
    },
    {
      prompt: "A price is multiplied by 1.15. What happened?",
      answer: "A 15% increase",
      vary: (r) => {
        const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]);
        return {
          prompt: `A price is multiplied by ${tn(dec(100 + p, 2))}. What happened?`,
          answer: `A ${p}% increase`,
        };
      },
    },
    {
      prompt: "£50 rises to £60. What is the percentage increase?",
      answer: "20%",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50, 75]);
        const a = r.pick(range(10, 200).filter((x) => (x * p) % 100 === 0));
        return {
          prompt: `£${a} rises to £${a + (a * p) / 100}. What is the percentage increase?`,
          answer: `${p}%`,
        };
      },
    },
    {
      prompt: "£80 falls to £60. What is the percentage decrease?",
      answer: "25%",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50, 75]);
        const a = r.pick(range(10, 200).filter((x) => (x * p) % 100 === 0));
        return {
          prompt: `£${a} falls to £${a - (a * p) / 100}. What is the percentage decrease?`,
          answer: `${p}%`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A £24 000 salary rises by 3%. What is the new salary?",
      steps: [
        { step: "The multiplier", result: "1.03" },
        { step: "Times the amount", result: "£24 720" },
      ],
      answer: "£24 720",
    },
    {
      problem: "A £650 laptop is 20% off. What is the sale price?",
      steps: [
        { step: "The multiplier", result: "0.8" },
        { step: "Times the amount", result: "£520" },
      ],
      answer: "£520",
    },
  ],
  exit: [
    { prompt: "Decrease £120 by 25%.", answer: "£90" },
    { prompt: "A price rises from £50 to £60. The percentage increase?", answer: "20%" },
    { prompt: "A £15 ticket goes up 8%. The new price?", answer: "£16.20" },
  ],
};

const original: TeachPlan = {
  lesson: "y8-percentages/original",
  preflight: [
    {
      prompt: "Work out $50 \\times 1.2$.",
      answer: "$60$",
      reteach: "$50 \\times 1 = 50$, and $50 \\times 0.2 = 10$: 60.",
    },
    {
      prompt: "$x \\times 1.2 = 60$. What is x?",
      answer: "$50$",
      reteach: "Undo times 1.2 by dividing: $60 \\div 1.2 = 50$.",
    },
    {
      prompt: "The multiplier for 25% off?",
      answer: "$0.75$",
      reteach: "What's left: 100% − 25% = 75%.",
    },
  ],
  problem: {
    title: "The game",
    context: "In a sale, a game is 25% off. It now costs £36. Leo says it was £45: £36 plus 25%.",
    find: "The price before the sale.",
    steps: [
      { step: "What percentage is the new amount?", result: "75%" },
      { step: "Write it as a multiplier", result: "0.75" },
      { step: "Divide the new amount by it", result: "$36 \\div 0.75 = 48$" },
    ],
    answer: "£48. Leo took 25% of the wrong amount.",
  },
  nonExample: {
    text: "A £48 game is 25% off. What does it cost now?",
    why: "We know the original here, so multiply: $48 \\times 0.75 = £36$. Divide only when working back.",
  },
  hinge: {
    prompt: "With 20% VAT, a phone is £240. Its price before VAT is…",
    options: [
      { text: "£192", means: "Took 20% of £240, the wrong amount." },
      { text: "£288", means: "Added 20% again." },
      { text: "£200", correct: true, means: "$240 \\div 1.2$." },
    ],
  },
  faded: [
    {
      problem: "After a 20% rise, a price is £60. What was it?",
      steps: [
        { step: "The multiplier", result: "1.2" },
        { step: "Divide", result: "£50" },
      ],
      answer: "£50",
    },
    {
      problem: "After 20% off, a top is £40. What was it?",
      steps: [
        { step: "The multiplier", result: "0.8" },
        { step: "Divide", result: "£50" },
      ],
      answer: "£50",
    },
    {
      problem: "After a 10% rise, a price is £44. What was it?",
      steps: [
        { step: "The percentage", result: "110%" },
        { step: "The multiplier", result: "1.1" },
        { step: "Divide", result: "£40" },
      ],
      answer: "£40",
    },
  ],
  youDo: {
    problem: "After 40% off, a coat costs £30. What was it before?",
    steps: [
      { step: "What percentage is the new amount?", result: "60%" },
      { step: "Write it as a multiplier", result: "0.6" },
      { step: "Divide the new amount by it", result: "$30 \\div 0.6 = 50$" },
    ],
    answer: "£50",
  },
  change: [
    {
      prompt: "After 20% off, a top is £40. Before?",
      answer: "£50",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40]);
        const o = r.pick(range(10, 150).filter((x) => (x * p) % 100 === 0));
        const thing = r.pick(["a top", "a coat", "a game", "a bike", "a lamp"]);
        return {
          prompt: `After ${p}% off, ${thing} is £${o - (o * p) / 100}. Before?`,
          answer: `£${o}`,
        };
      },
    },
    {
      prompt: "After 20% off, a top is £48. Before?",
      changed: "A different sale price.",
      answer: "£60",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40]);
        const o = r.pick(range(10, 150).filter((x) => (x * p) % 100 === 0));
        const thing = r.pick(["a top", "a coat", "a game", "a bike", "a lamp"]);
        return {
          prompt: `After ${p}% off, ${thing} is £${o - (o * p) / 100}. Before?`,
          answer: `£${o}`,
        };
      },
    },
    {
      prompt: "After a 20% rise, a top is £48. Before?",
      changed: "A rise, not a fall.",
      answer: "£40",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50]);
        const o = r.pick(range(10, 150).filter((x) => (x * p) % 100 === 0));
        const thing = r.pick(["a top", "a coat", "a game", "a bike", "a lamp"]);
        return {
          prompt: `After a ${p}% rise, ${thing} is £${o + (o * p) / 100}. Before?`,
          answer: `£${o}`,
        };
      },
    },
    {
      prompt: "With 20% VAT, a top is £48. Before VAT?",
      changed: "VAT is a rise.",
      answer: "£40",
      vary: (r) => {
        const o = r.pick(range(10, 150).filter((x) => x % 5 === 0));
        const thing = r.pick(["a top", "a coat", "a game", "a bike", "a lamp"]);
        return {
          prompt: `With 20% VAT, ${thing} is £${(o * 6) / 5}. Before VAT?`,
          answer: `£${o}`,
        };
      },
    },
    {
      prompt: "After 50% off, a top is £48. Before?",
      changed: "Half price.",
      answer: "£96",
      vary: (r) => {
        const p = r.pick([50, 60, 75, 80]);
        const o = r.pick(range(10, 200).filter((x) => (x * p) % 100 === 0));
        const thing = r.pick(["a top", "a coat", "a game", "a bike", "a lamp"]);
        return {
          prompt: `After ${p}% off, ${thing} is £${o - (o * p) / 100}. Before?`,
          answer: `£${o}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A £50 top is 20% off. The sale price?",
      answer: "£40",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50]);
        const o = r.pick(range(10, 150).filter((x) => (x * p) % 100 === 0));
        return {
          prompt: `A £${o} top is ${p}% off. The sale price?`,
          answer: `£${o - (o * p) / 100}`,
        };
      },
    },
    {
      prompt: "A top goes from £50 to £40. The percentage off?",
      answer: "20%",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50]);
        const o = r.pick(range(10, 150).filter((x) => (x * p) % 100 === 0));
        return {
          prompt: `A top goes from £${o} to £${o - (o * p) / 100}. The percentage off?`,
          answer: `${p}%`,
        };
      },
    },
    {
      prompt: "A top is £40 after a cut from £50. Check: is $40 \\div 0.8 = 50$?",
      answer: "Yes",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50]);
        const o = r.pick(range(10, 150).filter((x) => (x * p) % 100 === 0));
        const s = o - (o * p) / 100;
        return {
          prompt: `A top is £${s} after a cut from £${o}. Check: is $${s} \\div ${ln(dec(100 - p, 2))} = ${o}$?`,
          answer: "Yes",
        };
      },
    },
    {
      prompt: "Why isn't the original £36 + 25% of £36?",
      answer: "The 25% was of the original, not £36",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 40, 50]);
        const o = r.pick(range(10, 150).filter((x) => (x * p) % 100 === 0));
        const s = o - (o * p) / 100;
        return {
          prompt: `Why isn't the original £${s} + ${p}% of £${s}?`,
          answer: `The ${p}% was of the original, not £${s}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A house is worth £230 000 after a 15% rise. What was it worth before?",
      steps: [
        { step: "The multiplier", result: "1.15" },
        { step: "Divide", result: "£200 000" },
      ],
      answer: "£200 000",
    },
    {
      problem: "A car has lost 30% of its value. It's now worth £8400. What did it cost?",
      steps: [
        { step: "The multiplier", result: "0.7" },
        { step: "Divide", result: "£12 000" },
      ],
      answer: "£12 000",
    },
  ],
  exit: [
    { prompt: "After a 10% rise, a price is £44. The original?", answer: "£40" },
    { prompt: "With 20% VAT, a price is £60. Before VAT?", answer: "£50" },
    { prompt: "A bike is £180 after 25% off. What was it before?", answer: "£240" },
  ],
};

const interest: TeachPlan = {
  lesson: "y8-percentages/interest",
  preflight: [
    { prompt: "Find 1% of £500.", answer: "£5", reteach: "1% is a hundredth: $500 \\div 100$." },
    { prompt: "Find 3% of £500.", answer: "£15", reteach: "Three lots of 1%: $3 \\times 5$." },
    {
      prompt: "Work out $15 \\times 4$.",
      answer: "$60$",
      reteach: "$10 \\times 4 = 40$ and $5 \\times 4 = 20$: 60.",
    },
  ],
  problem: {
    title: "Gran's savings",
    context: "Gran puts £500 in a savings account. It pays 3% simple interest a year.",
    find: "How much is there after 4 years.",
    steps: [
      { step: "Find one year's interest", result: "3% of £500 = £15" },
      { step: "Times by the number of years", result: "$4 \\times 15 = £60$" },
      { step: "Add it on for the total", result: "$500 + 60 = £560$" },
    ],
    answer: "£560",
  },
  nonExample: {
    text: "Interest added to the new total each year.",
    why: "That's compound interest: each year earns more. Simple interest is always on the first amount.",
  },
  hinge: {
    prompt: "£600 at 2% simple interest for 5 years. The interest is…",
    options: [
      { text: "£12", means: "Found one year only." },
      { text: "£60", correct: true, means: "£12 a year for 5 years." },
      { text: "£660", means: "Gave the total, not the interest." },
      { text: "£62.45", means: "Compounded it: simple interest stays on £600." },
    ],
  },
  faded: [
    {
      problem: "£400 at 2% simple interest for 3 years. The total?",
      steps: [
        { step: "One year, then three", result: "£8, so £24" },
        { step: "Add it on", result: "£424" },
      ],
      answer: "£424",
    },
    {
      problem: "£1000 at 5% simple interest for 3 years. The total?",
      steps: [
        { step: "One year, then three", result: "£50, so £150" },
        { step: "Add it on", result: "£1150" },
      ],
      answer: "£1150",
    },
    {
      problem: "£250 at 4% simple interest for 6 years. The total?",
      steps: [
        { step: "One year", result: "£10" },
        { step: "Six years", result: "£60" },
        { step: "Add it on", result: "£310" },
      ],
      answer: "£310",
    },
  ],
  youDo: {
    problem: "£300 at 4% simple interest for 2 years. The total?",
    steps: [
      { step: "Find one year's interest", result: "£12" },
      { step: "Times by the number of years", result: "£24" },
      { step: "Add it on for the total", result: "£324" },
    ],
    answer: "£324",
  },
  change: [
    {
      prompt: "£600 at 2% for 5 years: the interest?",
      answer: "£60",
      vary: (r) => {
        const [a, p, n] = [r.int(2, 20) * 100, r.int(1, 6), r.int(2, 10)];
        return { prompt: `£${a} at ${p}% for ${n} years: the interest?`, answer: gbp(a * p * n) };
      },
    },
    {
      prompt: "£600 at 2% for 10 years?",
      changed: "Twice the years.",
      answer: "£120",
      vary: (r) => {
        const [a, p, n] = [r.int(2, 20) * 100, r.int(1, 6), r.int(2, 10)];
        return { prompt: `£${a} at ${p}% for ${n} years?`, answer: gbp(a * p * n) };
      },
    },
    {
      prompt: "£600 at 4% for 5 years?",
      changed: "Twice the rate.",
      answer: "£120",
      vary: (r) => {
        const [a, p, n] = [r.int(2, 20) * 100, r.int(1, 6), r.int(2, 10)];
        return { prompt: `£${a} at ${p}% for ${n} years?`, answer: gbp(a * p * n) };
      },
    },
    {
      prompt: "£1200 at 2% for 5 years?",
      changed: "Twice the money.",
      answer: "£120",
      vary: (r) => {
        const [a, p, n] = [r.int(10, 50) * 100, r.int(1, 6), r.int(2, 10)];
        return { prompt: `£${a} at ${p}% for ${n} years?`, answer: gbp(a * p * n) };
      },
    },
    {
      prompt: "£600 at 2% for 6 months?",
      changed: "Half a year.",
      answer: "£6",
      vary: (r) => {
        const [a, p] = [r.int(2, 20) * 100, r.int(1, 6)];
        const m = r.pick([3, 6, 9]);
        return { prompt: `£${a} at ${p}% for ${m} months?`, answer: gbp((a * p * m) / 12) };
      },
    },
  ],
  unknown: [
    {
      prompt: "£400 at 5% simple interest earns £100. How many years?",
      answer: "5",
      vary: (r) => {
        const [a, p, n] = [r.int(2, 20) * 100, r.int(1, 6), r.int(2, 10)];
        return {
          prompt: `£${a} at ${p}% simple interest earns £${(a * p * n) / 100}. How many years?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "£500 earns £60 in 4 years. What rate?",
      answer: "3%",
      vary: (r) => {
        const [a, p, n] = [r.int(2, 20) * 100, r.int(1, 6), r.int(2, 10)];
        return {
          prompt: `£${a} earns £${(a * p * n) / 100} in ${n} years. What rate?`,
          answer: `${p}%`,
        };
      },
    },
    {
      prompt: "An amount at 2% earns £30 in 3 years. How much was put in?",
      answer: "£500",
      vary: (r) => {
        const [a, p, n] = [r.int(2, 20) * 100, r.int(1, 6), r.int(2, 10)];
        return {
          prompt: `An amount at ${p}% earns £${(a * p * n) / 100} in ${n} years. How much was put in?`,
          answer: `£${a}`,
        };
      },
    },
    { prompt: "Does simple interest earn more each year?", answer: "No: the same each year" },
  ],
  contexts: [
    {
      problem: "A loan of £2000 charges 6% simple interest a year. How much is owed after 3 years?",
      steps: [
        { step: "Interest", result: "£120 a year, so £360" },
        { step: "Add it on", result: "£2360" },
      ],
      answer: "£2360",
    },
    {
      problem: "Sam saves £150 at 2% simple interest. How much after 4 years?",
      steps: [
        { step: "Interest", result: "£3 a year, so £12" },
        { step: "Add it on", result: "£162" },
      ],
      answer: "£162",
    },
  ],
  exit: [
    { prompt: "£300 at 4% simple interest for 2 years: the interest?", answer: "£24" },
    { prompt: "£400 at 5% earns £100. How many years?", answer: "5" },
    { prompt: "Kai saves £800 at 3% simple interest. How much after 5 years?", answer: "£920" },
  ],
};

export const y8PercentagesPlans: TeachPlan[] = [ofAnother, change, original, interest];

// Teacher plans for Year 7, Fractions, decimals and percentages: converting between decimals and
// fractions, percentages, and percentage changes as multipliers. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, dec, fr, hcfOf, range, reject, an } from "./vary.ts";

const decimalsFractions: TeachPlan = {
  lesson: "y7-fdp/decimals-fractions",
  preflight: [
    {
      prompt: "What is the 7 worth in 0.7, as a fraction?",
      answer: "$\\frac{7}{10}$",
      reteach: "The first column after the point is tenths: 7 tenths is $\\frac{7}{10}$.",
    },
    {
      prompt: "Simplify $\\frac{25}{100}$.",
      answer: "$\\frac14$",
      reteach: "Divide the top and the bottom by the same number, 25: $\\frac{1}{4}$.",
    },
    {
      prompt: "What is $\\frac34$ of 100?",
      answer: "$75$",
      reteach: "A quarter of 100 is 25, so three quarters is $3 \\times 25 = 75$.",
    },
  ],
  problem: {
    title: "Weighing flour",
    context: "A recipe needs $\\frac38$ kg of flour. The scales show 0.4 kg.",
    find: "Whether that is too much or too little, and by how much.",
    steps: [
      { step: "Fraction to decimal: divide the top by the bottom", result: "$3 \\div 8 = 0.375$" },
      { step: "Compare, with the same places", result: "$0.400 > 0.375$" },
      { step: "Find the difference", result: "$0.4 - 0.375 = 0.025$" },
    ],
    answer: "A little too much: take off 0.025 kg, which is 25 g.",
  },
  nonExample: {
    text: "Make the bottom of $\\frac13$ into 10, 100 or 1000.",
    why: "3 doesn't divide into 10, 100 or 1000: $\\frac13 = 0.333\\ldots$, a decimal that never ends. Divide instead.",
  },
  hinge: {
    prompt: "Write 0.35 as a fraction in its simplest form.",
    options: [
      { text: "$\\frac{35}{10}$", means: "Two decimal places put over 10, not 100." },
      { text: "$\\frac{35}{100}$", means: "Right, but not simplified." },
      {
        text: "$\\frac{7}{20}$",
        correct: true,
        means: "$\\frac{35}{100}$, then divide both by 5.",
      },
      { text: "$\\frac35$", means: "Read the digits 3 and 5 as a fraction." },
    ],
  },
  faded: [
    {
      problem: "Write 0.6 as a fraction in its simplest form.",
      steps: [
        { step: "Write it over 10", result: "$\\frac{6}{10}$" },
        { step: "Then simplify", result: "$\\frac35$" },
      ],
      answer: "$\\frac35$",
    },
    {
      problem: "Write 0.45 as a fraction in its simplest form.",
      steps: [
        { step: "Write it over 100", result: "$\\frac{45}{100}$" },
        { step: "Then simplify", result: "$\\frac{9}{20}$" },
      ],
      answer: "$\\frac{9}{20}$",
    },
    {
      problem: "Write $\\frac{7}{20}$ as a decimal.",
      steps: [
        { step: "Make the bottom 100", result: "$\\frac{35}{100}$" },
        { step: "Write it as a decimal", result: "$0.35$" },
      ],
      answer: "$0.35$",
    },
  ],
  youDo: {
    problem: "Write 0.625 as a fraction in its simplest form.",
    steps: [
      { step: "Write it over 1000", result: "$\\frac{625}{1000}$" },
      { step: "Then simplify", result: "$\\frac{125}{200} = \\frac{25}{40} = \\frac58$" },
    ],
    answer: "$\\frac58$",
  },
  change: [
    {
      prompt: "Write 0.5 as a fraction.",
      answer: "$\\frac12$",
      vary: (r) => {
        const n = r.int(1, 9);
        return { prompt: `Write ${tn(dec(n, 1))} as a fraction.`, answer: `$${fr(n, 10)}$` };
      },
    },
    {
      prompt: "Write 0.05 as a fraction.",
      changed: "A 0 holds the tenths.",
      answer: "$\\frac{1}{20}$",
      vary: (r) => {
        const n = r.int(1, 9);
        return { prompt: `Write ${tn(dec(n, 2))} as a fraction.`, answer: `$${fr(n, 100)}$` };
      },
    },
    {
      prompt: "Write 0.25 as a fraction.",
      changed: "Two digits after the point.",
      answer: "$\\frac14$",
      vary: (r) => {
        const n = r.int(11, 99);
        if (n % 10 === 0) reject();
        return { prompt: `Write ${tn(dec(n, 2))} as a fraction.`, answer: `$${fr(n, 100)}$` };
      },
    },
    {
      prompt: "Write 0.75 as a fraction.",
      changed: "Three of those.",
      answer: "$\\frac34$",
      vary: (r) => {
        const n = r.pick([15, 35, 45, 55, 65, 75, 85, 95, 24, 36, 48, 64, 72, 88]);
        return { prompt: `Write ${tn(dec(n, 2))} as a fraction.`, answer: `$${fr(n, 100)}$` };
      },
    },
    {
      prompt: "Write 0.125 as a fraction.",
      changed: "Three decimal places.",
      answer: "$\\frac18$",
      vary: (r) => {
        const n = r.pick([125, 375, 625, 875, 225, 175, 325, 425, 575, 675, 825]);
        return { prompt: `Write ${tn(dec(n, 3))} as a fraction.`, answer: `$${fr(n, 1000)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Write $\\frac35$ as a decimal.",
      answer: "$0.6$",
      vary: (r) => {
        const q = r.pick([2, 4, 5, 8, 10, 20, 25]);
        const p = r.int(1, q - 1);
        if (hcfOf(p, q) !== 1) reject();
        return { prompt: `Write $${fr(p, q)}$ as a decimal.`, answer: `$${ln(p / q)}$` };
      },
    },
    {
      prompt: "$\\frac{\\square}{4} = 0.75$. What is in the box?",
      answer: "$3$",
      vary: (r) => {
        const q = r.pick([2, 4, 5, 8, 10, 20, 25]);
        const p = r.int(1, q - 1);
        if (hcfOf(p, q) !== 1) reject();
        return {
          prompt: `$\\frac{\\square}{${q}} = ${ln(p / q)}$. What is in the box?`,
          answer: `$${p}$`,
        };
      },
    },
    {
      prompt: "$0.2 = \\frac{1}{\\square}$. What is in the box?",
      answer: "$5$",
      vary: (r) => {
        const q = r.pick([2, 4, 5, 8, 10, 20, 25, 50, 100, 40]);
        return {
          prompt: `$${ln(1 / q)} = \\frac{1}{\\square}$. What is in the box?`,
          answer: `$${q}$`,
        };
      },
    },
    {
      prompt: "Which is bigger: 0.7 or $\\frac23$?",
      answer: "$0.7$, as $\\frac23 = 0.666\\ldots$",
      vary: (r) => {
        const q = r.pick([3, 6, 7, 9, 11]);
        const p = r.int(1, q - 1);
        if (hcfOf(p, q) !== 1) reject();
        const x = p / q;
        const d = dec(Math.round(x * 10) + r.pick([0, 0, 1, -1]), 1);
        if (d <= 0 || d >= 1 || Math.abs(d - x) > 0.1) reject();
        const bigger = d > x ? `$${ln(d)}$` : `$${fr(p, q)}$`;
        return {
          prompt: `Which is bigger: ${tn(d)} or $${fr(p, q)}$?`,
          answer: `${bigger}, as $${fr(p, q)} = ${(Math.floor(x * 1000) / 1000).toFixed(3)}\\ldots$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A runner has finished 0.6 of a race. What fraction is that?",
      steps: [
        { step: "Write it over 10", result: "$\\frac{6}{10}$" },
        { step: "Then simplify", result: "$\\frac35$" },
      ],
      answer: "$\\frac35$ of the race.",
    },
    {
      problem: "7 out of 8 apples in a box are ripe. What decimal is that?",
      steps: [
        { step: "Divide the top by the bottom", result: "$7 \\div 8$" },
        { step: "Work it out", result: "$0.875$" },
      ],
      answer: "$0.875$",
    },
  ],
  exit: [
    { prompt: "Write 0.4 as a fraction in its simplest form.", answer: "$\\frac25$" },
    { prompt: "$\\frac{\\square}{20} = 0.15$. What is in the box?", answer: "$3$" },
    {
      prompt: "A cake needs $\\frac14$ kg of sugar. There is 0.3 kg. Is that enough?",
      answer: "Yes: $\\frac14 = 0.25$, with 0.05 kg to spare",
    },
  ],
};

const percentages: TeachPlan = {
  lesson: "y7-fdp/percentages",
  preflight: [
    {
      prompt: "30 out of 100 squares are shaded. Write it as a fraction.",
      answer: "$\\frac{30}{100}$",
      reteach: "The shaded part goes on top and the whole on the bottom.",
    },
    {
      prompt: "Work out $40 \\div 100$.",
      answer: "$0.4$",
      reteach: "Divide by 100: every digit moves two columns right.",
    },
    {
      prompt: "Simplify $\\frac{40}{100}$.",
      answer: "$\\frac25$",
      reteach: "Divide the top and bottom by 20: $\\frac{2}{5}$.",
    },
  ],
  problem: {
    title: "Test scores",
    context: "In a test, Ali scored 70%, Ben scored $\\frac{18}{25}$ and Cara scored 0.68.",
    find: "Who did best.",
    steps: [
      {
        step: "Fraction to percentage: make it out of 100",
        result: "$\\frac{18}{25} = \\frac{72}{100} = 72\\%$",
      },
      { step: "Decimal to percentage: times by 100", result: "$0.68 = 68\\%$" },
      { step: "Compare the percentages", result: "$72\\% > 70\\% > 68\\%$" },
    ],
    answer: "Ben did best, with 72%.",
  },
  nonExample: {
    text: "12 of the 30 pupils in a class are girls. Is that 12%?",
    why: "No: 12 is out of 30, not out of 100. Make it out of 100 first: $\\frac{12}{30} = \\frac{40}{100} = 40\\%$.",
  },
  hinge: {
    prompt: "Write $\\frac{3}{20}$ as a percentage.",
    options: [
      { text: "$3\\%$", means: "Took the top as the percentage." },
      { text: "$15\\%$", correct: true, means: "$\\frac{3}{20} = \\frac{15}{100}$." },
      { text: "$0.15\\%$", means: "Wrote the decimal with a % sign." },
      { text: "$60\\%$", means: "Timesed the top by the bottom." },
    ],
  },
  faded: [
    {
      problem: "Write 35% as a decimal and as a fraction.",
      steps: [
        { step: "Per cent means out of 100", result: "$\\frac{35}{100}$" },
        { step: "Divide by 100", result: "$0.35$" },
        { step: "Simplify the fraction", result: "$\\frac{7}{20}$" },
      ],
      answer: "$0.35$ and $\\frac{7}{20}$",
    },
    {
      problem: "Write $\\frac25$ as a percentage.",
      steps: [
        { step: "Make it out of 100", result: "$\\frac{40}{100}$" },
        { step: "Out of 100 is per cent", result: "$40\\%$" },
      ],
      answer: "$40\\%$",
    },
    {
      problem: "Write $\\frac{7}{25}$ as a percentage.",
      steps: [
        { step: "Make it out of 100", result: "$\\frac{28}{100}$" },
        { step: "Out of 100 is per cent", result: "$28\\%$" },
      ],
      answer: "$28\\%$",
    },
  ],
  youDo: {
    problem: "Write 60% as a decimal and as a fraction.",
    steps: [
      { step: "Per cent means out of 100", result: "$\\frac{60}{100}$" },
      { step: "Divide by 100", result: "$0.6$" },
      { step: "Simplify the fraction", result: "$\\frac35$" },
    ],
    answer: "$0.6$ and $\\frac35$",
  },
  change: [
    {
      prompt: "Write 50% as a fraction.",
      answer: "$\\frac12$",
      vary: (r) => {
        const n = r.pick([10, 20, 30, 40, 60, 70, 80, 90, 25, 75, 50]);
        return { prompt: `Write ${n}% as a fraction.`, answer: `$${fr(n, 100)}$` };
      },
    },
    {
      prompt: "Write 25% as a fraction.",
      changed: "Half as much.",
      answer: "$\\frac14$",
      vary: (r) => {
        const n = r.pick([10, 20, 30, 40, 60, 70, 80, 90, 25, 75, 50]);
        return { prompt: `Write ${n}% as a fraction.`, answer: `$${fr(n, 100)}$` };
      },
    },
    {
      prompt: "Write 75% as a fraction.",
      changed: "Three of those.",
      answer: "$\\frac34$",
      vary: (r) => {
        const n = r.pick([15, 35, 45, 55, 65, 85, 95, 12, 24, 36, 48, 64, 75]);
        return { prompt: `Write ${n}% as a fraction.`, answer: `$${fr(n, 100)}$` };
      },
    },
    {
      prompt: "Write 5% as a fraction.",
      changed: "A tenth of 50%.",
      answer: "$\\frac{1}{20}$",
      vary: (r) => {
        const n = r.int(1, 9);
        return { prompt: `Write ${n}% as a fraction.`, answer: `$${fr(n, 100)}$` };
      },
    },
    {
      prompt: "Write 150% as a fraction.",
      changed: "More than the whole.",
      answer: "$\\frac32$",
      vary: (r) => {
        const n = r.pick([110, 120, 125, 130, 140, 160, 175, 180, 200, 225, 250, 300]);
        return { prompt: `Write ${n}% as a fraction.`, answer: `$${fr(n, 100)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Write 0.35 as a percentage.",
      answer: "$35\\%$",
      vary: (r) => {
        const n = r.int(1, 99);
        return { prompt: `Write ${tn(dec(n, 2))} as a percentage.`, answer: `$${n}\\%$` };
      },
    },
    {
      prompt: "$\\square\\% = 0.07$. What is in the box?",
      answer: "$7$",
      vary: (r) => {
        const n = r.int(1, 9);
        return {
          prompt: `$\\square\\% = ${ln(dec(n, 2))}$. What is in the box?`,
          answer: `$${n}$`,
        };
      },
    },
    {
      prompt: "$\\frac{\\square}{50} = 40\\%$. What is in the box?",
      answer: "$20$",
      vary: (r) => {
        const q = r.pick([10, 20, 25, 50, 200]);
        const n = r.int(1, 19) * 5;
        const p = (q * n) / 100;
        if (!Number.isInteger(p)) reject();
        return {
          prompt: `$\\frac{\\square}{${q}} = ${n}\\%$. What is in the box?`,
          answer: `$${p}$`,
        };
      },
    },
    {
      prompt: "What fraction is 12.5%?",
      answer: "$\\frac18$",
      vary: (r) => {
        const n = r.pick([125, 375, 625, 875, 25, 75, 175, 225, 5, 15, 325]);
        return { prompt: `What fraction is ${tn(dec(n, 1))}%?`, answer: `$${fr(n, 1000)}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A phone is 80% charged. What fraction is that?",
      steps: [
        { step: "Per cent means out of 100", result: "$\\frac{80}{100}$" },
        { step: "Simplify", result: "$\\frac45$" },
      ],
      answer: "$\\frac45$ charged.",
    },
    {
      problem: "In a survey, 13 out of 20 pupils chose football. What percentage is that?",
      steps: [
        { step: "Make it out of 100", result: "$\\frac{13}{20} = \\frac{65}{100}$" },
        { step: "Out of 100 is per cent", result: "$65\\%$" },
      ],
      answer: "65%",
    },
  ],
  exit: [
    { prompt: "Write 40% as a fraction in its simplest form.", answer: "$\\frac25$" },
    { prompt: "$\\frac{\\square}{25} = 36\\%$. What is in the box?", answer: "$9$" },
    {
      prompt: "Jo got $\\frac{17}{20}$ in a test and Max got 82%. Who did better?",
      answer: "Jo, with 85%",
    },
  ],
};

const changes: TeachPlan = {
  lesson: "y7-fdp/changes",
  preflight: [
    {
      prompt: "What is 25% of £80?",
      answer: "£20",
      reteach: "25% is a quarter: $80 \\div 4 = 20$.",
    },
    {
      prompt: "Write 75% as a decimal.",
      answer: "$0.75$",
      reteach: "Divide by 100: 75% is 75 hundredths, 0.75.",
    },
    {
      prompt: "What is $100\\% + 20\\%$?",
      answer: "$120\\%$",
      reteach: "The whole is 100%. Add 20% more: 120%.",
    },
  ],
  problem: {
    title: "In the sale",
    context: "A coat costs £80. In the sale it is 25% off.",
    find: "The sale price.",
    steps: [
      { step: "Find the new percentage: 100% take the change", result: "$100\\% - 25\\% = 75\\%$" },
      { step: "Write it as a decimal: the multiplier", result: "$0.75$" },
      { step: "Times the old amount by it", result: "$80 \\times 0.75 = 60$" },
    ],
    answer: "£60",
  },
  nonExample: {
    text: "What is 25% of £80?",
    why: "That finds only the part taken off, £20, not the new price. A multiplier finds the new amount in one go.",
  },
  hinge: {
    prompt: "A £50 price goes up 10%. Which works out the new price?",
    options: [
      { text: "$50 \\times 0.1$", means: "Found the increase only." },
      { text: "$50 \\times 0.9$", means: "Took the change away instead of adding it." },
      { text: "$50 \\times 1.1$", correct: true, means: "$100\\% + 10\\% = 110\\% = 1.1$." },
      { text: "$50 + 10$", means: "Added £10, not 10%." },
    ],
  },
  faded: [
    {
      problem: "£40 goes up by 20%. Find the new amount.",
      steps: [
        { step: "The new percentage", result: "$120\\%$" },
        { step: "The multiplier", result: "$1.2$" },
        { step: "Times the old amount", result: "$40 \\times 1.2 = 48$" },
      ],
      answer: "£48",
    },
    {
      problem: "£60 goes down by 15%. Find the new amount.",
      steps: [
        { step: "The new percentage", result: "$85\\%$" },
        { step: "The multiplier", result: "$0.85$" },
        { step: "Times the old amount", result: "$60 \\times 0.85 = 51$" },
      ],
      answer: "£51",
    },
    {
      problem: "250 g goes up by 4%. Find the new amount.",
      steps: [
        { step: "The new percentage", result: "$104\\%$" },
        { step: "The multiplier", result: "$1.04$" },
        { step: "Times the old amount", result: "$250 \\times 1.04 = 260$" },
      ],
      answer: "260 g",
    },
  ],
  youDo: {
    problem: "A £30 ticket goes up 15%. Find the new price.",
    steps: [
      { step: "The new percentage", result: "$115\\%$" },
      { step: "The multiplier", result: "$1.15$" },
      { step: "Times the old amount", result: "$30 \\times 1.15 = 34.5$" },
    ],
    answer: "£34.50",
  },
  change: [
    {
      prompt: "What is the multiplier for a 10% increase?",
      answer: "$1.1$",
      vary: (r) => {
        const n = r.int(2, 19) * 5;
        return {
          prompt: `What is the multiplier for ${an(n)} ${n}% increase?`,
          answer: `$${ln(dec(100 + n, 2))}$`,
        };
      },
    },
    {
      prompt: "What is the multiplier for a 10% decrease?",
      changed: "Down, not up.",
      answer: "$0.9$",
      vary: (r) => {
        const n = r.int(1, 9) * 5;
        return {
          prompt: `What is the multiplier for ${an(n)} ${n}% decrease?`,
          answer: `$${ln(dec(100 - n, 2))}$`,
        };
      },
    },
    {
      prompt: "What is the multiplier for a 1% increase?",
      changed: "A small rise.",
      answer: "$1.01$",
      vary: (r) => {
        const n = r.int(2, 9);
        const [word, m] = r.pick([
          ["increase", 100 + n],
          ["decrease", 100 - n],
        ] as const);
        return {
          prompt: `What is the multiplier for ${an(n)} ${n}% ${word}?`,
          answer: `$${ln(dec(m, 2))}$`,
        };
      },
    },
    {
      prompt: "What is the multiplier for a 50% decrease?",
      changed: "Half off.",
      answer: "$0.5$",
      vary: (r) => {
        const n = r.int(10, 19) * 5;
        return {
          prompt: `What is the multiplier for ${an(n)} ${n}% decrease?`,
          answer: `$${ln(dec(100 - n, 2))}$`,
        };
      },
    },
    {
      prompt: "What is the multiplier for a 100% increase?",
      changed: "The whole again.",
      answer: "$2$: it doubles",
      vary: (r) => {
        const n = r.pick([100, 200, 300, 400, 150, 250, 120, 175, 110, 125, 500]);
        const m = dec(100 + n, 2);
        const note = n === 100 ? ": it doubles" : n === 200 ? ": it trebles" : "";
        return {
          prompt: `What is the multiplier for ${an(n)} ${n}% increase?`,
          answer: `$${ln(m)}$${note}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A multiplier is 1.3. Up or down, and by how much?",
      answer: "Up 30%",
      vary: (r) => {
        const n = r.pick([...range(1, 19).map((x) => x * 5), 1, 2, 3, 4, 6, 7, 8, 9]);
        return {
          prompt: `A multiplier is ${tn(dec(100 + n, 2))}. Up or down, and by how much?`,
          answer: `Up ${n}%`,
        };
      },
    },
    {
      prompt: "A multiplier is 0.8. Up or down, and by how much?",
      answer: "Down 20%",
      vary: (r) => {
        const n = r.pick([...range(1, 19).map((x) => x * 5), 1, 2, 3, 4, 6, 7, 8, 9]);
        return {
          prompt: `A multiplier is ${tn(dec(100 - n, 2))}. Up or down, and by how much?`,
          answer: `Down ${n}%`,
        };
      },
    },
    {
      prompt: "$£80 \\times \\square = £92$. What is in the box?",
      answer: "$1.15$: up 15%",
      vary: (r) => {
        const base = r.int(2, 12) * 20;
        const n = r.int(1, 8) * 5;
        const after = (base * (100 + n)) / 100;
        return {
          prompt: `$£${base} \\times \\square = £${ln(after)}$. What is in the box?`,
          answer: `$${ln(dec(100 + n, 2))}$: up ${n}%`,
        };
      },
    },
    {
      prompt: "A price fell 20% to £40. What was it before?",
      answer: "£50: $40 \\div 0.8$",
      vary: (r) => {
        const n = r.pick([10, 20, 25, 30, 40, 50, 60, 75]);
        const before = r.int(2, 20) * 10;
        const after = (before * (100 - n)) / 100;
        if (!Number.isInteger(after)) reject();
        return {
          prompt: `A price fell ${n}% to £${after}. What was it before?`,
          answer: `£${before}: $${after} \\div ${ln(dec(100 - n, 2))}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A house worth £200 000 rises 5% in value. What is it worth now?",
      steps: [
        { step: "The new percentage", result: "$105\\%$" },
        { step: "The multiplier", result: "$1.05$" },
        { step: "Times the old amount", result: "$200\\,000 \\times 1.05 = 210\\,000$" },
      ],
      answer: "£210 000",
    },
    {
      problem: "A car worth £12 000 loses 30% of its value. What is it worth now?",
      steps: [
        { step: "The new percentage", result: "$70\\%$" },
        { step: "The multiplier", result: "$0.7$" },
        { step: "Times the old amount", result: "$12\\,000 \\times 0.7 = 8400$" },
      ],
      answer: "£8400",
    },
  ],
  exit: [
    { prompt: "What is the multiplier for a 35% decrease?", answer: "$0.65$" },
    { prompt: "$£40 \\times \\square = £46$. What is in the box?", answer: "$1.15$" },
    { prompt: "A £60 jacket is 20% off. What is the sale price?", answer: "£48" },
  ],
};

export const y7FdpPlans: TeachPlan[] = [decimalsFractions, percentages, changes];

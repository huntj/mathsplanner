// Teacher plans for Year 7, Calculating: negative numbers, decimals, fractions, mixed numbers and
// inverse operations. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, dec, fr, mix, hcfOf, range, DIGITS, reject, draw, frac } from "./vary.ts";

const line = (min: number, max: number, marks: number[]) => ({
  kind: "number-line" as const,
  min,
  max,
  step: 1,
  every: 1,
  marks: marks.map((at) => ({ at, label: at < 0 ? `−${-at}` : String(at) })),
});

const negatives: TeachPlan = {
  lesson: "y7-calculating/negatives",
  preflight: [
    {
      prompt: "What is $7 - 3$?",
      answer: "$4$",
      reteach: "Start at 7 on a number line and hop 3 to the left: 6, 5, 4.",
    },
    {
      prompt: "What is $3 - 7$?",
      answer: "$-4$",
      reteach:
        "Start at 3 and hop 7 left: past 0 to −4. Taking away more than you have goes below 0.",
    },
    {
      prompt: "Which is bigger: −5 or −2?",
      answer: "$-2$",
      reteach: "Further right on the number line is bigger: −2 is right of −5.",
    },
  ],
  problem: {
    title: "The diver",
    context: "A diver starts 4 m below the surface. She dives down 8 m, then rises 5 m.",
    picture: line(-13, 1, [-4, -12, -7]),
    find: "Where she ends up.",
    steps: [
      { step: "Start at the first number", result: "$-4$" },
      { step: "Down 8 is taking away: hop left", result: "$-4 - 8 = -12$" },
      { step: "Up 5 is adding: hop right", result: "$-12 + 5 = -7$" },
    ],
    answer: "$-7$ m: 7 m below the surface.",
  },
  nonExample: {
    text: "Two negatives make a positive, so $-2 - 3 = 1$?",
    why: "That rule is for times and divide only. $-2 - 3$ is a hop of 3 left from −2: $-5$.",
  },
  hinge: {
    prompt: "What is $-6 - (-4)$?",
    options: [
      {
        text: "$-10$",
        means: "Took away 4 instead of taking away −4: missed the double negative.",
      },
      { text: "$-2$", correct: true, means: "Taking away a negative is adding: $-6 + 4 = -2$." },
      { text: "$10$", means: "Used 'two negatives make a positive' on the whole sum." },
      { text: "$2$", means: "Hopped the right way but from 6, not −6." },
    ],
  },
  faded: [
    {
      problem: "Work out $-3 + 7$.",
      picture: line(-4, 5, [-3, 4]),
      steps: [
        { step: "Start at the first number", result: "$-3$" },
        { step: "Adding hops right", result: "7 right lands on $4$" },
      ],
      answer: "$4$",
    },
    {
      problem: "Work out $2 - (-5)$.",
      steps: [
        { step: "Start at the first number", result: "$2$" },
        { step: "Taking away a negative is adding", result: "$2 + 5$" },
        { step: "Adding hops right", result: "$7$" },
      ],
      answer: "$7$",
    },
    {
      problem: "Work out $-6 \\times -4$.",
      steps: [
        { step: "Times the numbers", result: "$6 \\times 4 = 24$" },
        { step: "Same signs are positive", result: "$-6 \\times -4 = 24$" },
      ],
      answer: "$24$",
    },
  ],
  youDo: {
    problem: "Work out $7 - (-2)$ and $-3 \\times 6$.",
    steps: [
      { step: "Taking away a negative is adding", result: "$7 - (-2) = 7 + 2 = 9$" },
      { step: "Different signs are negative", result: "$-3 \\times 6 = -18$" },
    ],
    answer: "$9$ and $-18$",
  },
  change: [
    {
      prompt: "Work out $-2 - 3$.",
      answer: "$-5$",
      vary: (r) => {
        const [a, c] = [r.int(1, 12), r.int(1, 12)];
        return { prompt: `Work out $-${a} - ${c}$.`, answer: `$${ln(-a - c)}$` };
      },
    },
    {
      prompt: "Work out $-2 + 3$.",
      changed: "Add, not take away.",
      answer: "$1$",
      vary: (r) => {
        const a = r.int(1, 11);
        const c = r.int(a + 1, 15);
        return { prompt: `Work out $-${a} + ${c}$.`, answer: `$${c - a}$` };
      },
    },
    {
      prompt: "Work out $-2 - (-3)$.",
      changed: "Take away a negative.",
      answer: "$1$",
      vary: (r) => {
        const a = r.int(1, 11);
        const c = r.int(a + 1, 15);
        return { prompt: `Work out $-${a} - (-${c})$.`, answer: `$${c - a}$` };
      },
    },
    {
      prompt: "Work out $-2 \\times -3$.",
      changed: "Now times.",
      answer: "$6$",
      vary: (r) => {
        const [a, c] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `Work out $-${a} \\times -${c}$.`, answer: `$${a * c}$` };
      },
    },
    {
      prompt: "Work out $-2 \\times 3$.",
      changed: "One sign is positive.",
      answer: "$-6$",
      vary: (r) => {
        const [a, c] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `Work out $-${a} \\times ${c}$.`, answer: `$${ln(-a * c)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$-4 + \\square = 3$. What is in the box?",
      answer: "$7$",
      vary: (r) => {
        const [a, c] = [r.int(1, 12), r.int(1, 12)];
        return { prompt: `$-${a} + \\square = ${c}$. What is in the box?`, answer: `$${a + c}$` };
      },
    },
    {
      prompt: "$\\square - 5 = -8$. What is in the box?",
      answer: "$-3$",
      vary: (r) => {
        const a = r.int(2, 11);
        const c = r.int(a + 1, 15);
        return {
          prompt: `$\\square - ${a} = -${c}$. What is in the box?`,
          answer: `$${ln(a - c)}$`,
        };
      },
    },
    {
      prompt: "$\\square \\times -2 = 10$. What is in the box?",
      answer: "$-5$",
      vary: (r) => {
        const [a, k] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$\\square \\times -${a} = ${a * k}$. What is in the box?`,
          answer: `$-${k}$`,
        };
      },
    },
    {
      prompt: "Two numbers multiply to make −12 and add to make 1. What are they?",
      answer: "$4$ and $-3$",
      vary: (r) => {
        const q = r.int(2, 8);
        const p = r.int(q + 1, 10);
        return {
          prompt: `Two numbers multiply to make −${p * q} and add to make ${p - q}. What are they?`,
          answer: `$${p}$ and $-${q}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "It is −3 °C at 6 am. By noon it is 8 degrees warmer. What is the temperature at noon?",
      steps: [
        { step: "Start at the first number", result: "$-3$" },
        { step: "Warmer is adding: hop right", result: "$-3 + 8 = 5$" },
      ],
      answer: "5 °C",
    },
    {
      problem: "Ben has £12 in the bank and spends £20 on his card. What is his balance?",
      steps: [
        { step: "Start at the first number", result: "$12$" },
        { step: "Spending is taking away: hop left", result: "$12 - 20 = -8$" },
      ],
      answer: "$-£8$: he is £8 overdrawn.",
    },
  ],
  exit: [
    { prompt: "Work out $-5 + 8$.", answer: "$3$" },
    { prompt: "$\\square - 4 = -9$. What is in the box?", answer: "$-5$" },
    { prompt: "It is −6 °C and it gets 4 degrees colder. What is it now?", answer: "−10 °C" },
  ],
};

const decimals: TeachPlan = {
  lesson: "y7-calculating/decimals",
  preflight: [
    {
      prompt: "What is $345 + 120$?",
      answer: "$465$",
      reteach: "Line up the columns, add the ones, then the tens, then the hundreds.",
    },
    {
      prompt: "What is $13 \\times 2$?",
      answer: "$26$",
      reteach: "Split it: $10 \\times 2 = 20$ and $3 \\times 2 = 6$, so 26.",
    },
    {
      prompt: "How many decimal places does 1.45 have?",
      answer: "$2$",
      reteach: "Count the digits after the point: 4 and 5, so two decimal places.",
    },
  ],
  problem: {
    title: "At the shop",
    context: "Max buys a sandwich for £3.45 and two apples at £0.65 each. He pays with a £5 note.",
    find: "How much change he gets.",
    steps: [
      { step: "Times: work it out without the points", result: "$65 \\times 2 = 130$" },
      { step: "Put the 2 decimal places back", result: "$0.65 \\times 2 = 1.30$" },
      { step: "Add: line up the points", result: "$3.45 + 1.30 = 4.75$" },
      { step: "Take away: line up the points, with zeros", result: "$5.00 - 4.75 = 0.25$" },
    ],
    answer: "25p change.",
  },
  nonExample: {
    text: "$345 + 120 = 465$",
    why: "Whole numbers: there are no points to line up or decimal places to count.",
  },
  hinge: {
    prompt: "What is $0.4 \\times 0.2$?",
    options: [
      { text: "$0.8$", means: "Counted one decimal place instead of two in all." },
      { text: "$0.08$", correct: true, means: "$4 \\times 2 = 8$, then two decimal places." },
      { text: "$8$", means: "Left the points out and never put them back." },
      { text: "$0.6$", means: "Added instead of timesing." },
    ],
  },
  faded: [
    {
      problem: "Work out $2.6 + 1.35$.",
      steps: [
        { step: "Line up the points, with zeros", result: "$2.60 + 1.35$" },
        { step: "Add column by column", result: "$3.95$" },
      ],
      answer: "$3.95$",
    },
    {
      problem: "Work out $1.23 \\times 3$.",
      steps: [
        { step: "Times without the points", result: "$123 \\times 3 = 369$" },
        { step: "Count the decimal places", result: "1.23 has 2" },
        { step: "Put them back", result: "$3.69$" },
      ],
      answer: "$3.69$",
    },
    {
      problem: "Work out $0.3 \\times 0.7$.",
      steps: [
        { step: "Times without the points", result: "$3 \\times 7 = 21$" },
        { step: "Count the decimal places", result: "1 and 1 make 2" },
        { step: "Put them back", result: "$0.21$" },
      ],
      answer: "$0.21$",
    },
  ],
  youDo: {
    problem: "Work out $2.15 \\times 4$.",
    steps: [
      { step: "Times without the points", result: "$215 \\times 4 = 860$" },
      { step: "Count the decimal places", result: "2.15 has 2" },
      { step: "Put them back", result: "$8.60$" },
    ],
    answer: "$8.6$",
  },
  change: [
    {
      prompt: "Work out $0.2 \\times 3$.",
      answer: "$0.6$",
      vary: (r) => {
        const [a, c] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `Work out $0.${a} \\times ${c}$.`, answer: `$${ln(dec(a * c, 1))}$` };
      },
    },
    {
      prompt: "Work out $0.2 \\times 0.3$.",
      changed: "Both are decimals.",
      answer: "$0.06$",
      vary: (r) => {
        const [a, c] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `Work out $0.${a} \\times 0.${c}$.`, answer: `$${ln(dec(a * c, 2))}$` };
      },
    },
    {
      prompt: "Work out $0.02 \\times 0.3$.",
      changed: "One more decimal place.",
      answer: "$0.006$",
      vary: (r) => {
        const [a, c] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `Work out $0.0${a} \\times 0.${c}$.`, answer: `$${ln(dec(a * c, 3))}$` };
      },
    },
    {
      prompt: "Work out $0.2 + 0.3$.",
      changed: "Add, not times.",
      answer: "$0.5$",
      vary: (r) => {
        const a = r.int(1, 8);
        const c = r.int(1, 9 - a);
        return { prompt: `Work out $0.${a} + 0.${c}$.`, answer: `$0.${a + c}$` };
      },
    },
    {
      prompt: "Work out $0.2 + 0.03$.",
      changed: "Different numbers of places.",
      answer: "$0.23$",
      vary: (r) => {
        const [a, c] = [r.pick(DIGITS), r.pick(DIGITS)];
        return { prompt: `Work out $0.${a} + 0.0${c}$.`, answer: `$0.${a}${c}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$1.5 + \\square = 4.2$. What is in the box?",
      answer: "$2.7$",
      vary: (r) => {
        const x = r.int(11, 59);
        const y = x + r.int(11, 39);
        if (y % 10 >= x % 10) reject();
        return {
          prompt: `$${ln(dec(x, 1))} + \\square = ${ln(dec(y, 1))}$. What is in the box?`,
          answer: `$${ln(dec(y - x, 1))}$`,
        };
      },
    },
    {
      prompt: "$\\square \\times 3 = 0.9$. What is in the box?",
      answer: "$0.3$",
      vary: (r) => {
        const [a, c] = [r.int(1, 9), r.int(2, 9)];
        return {
          prompt: `$\\square \\times ${c} = ${ln(dec(a * c, 1))}$. What is in the box?`,
          answer: `$0.${a}$`,
        };
      },
    },
    {
      prompt: "$6.4 - \\square = 3.75$. What is in the box?",
      answer: "$2.65$",
      vary: (r) => {
        const x = r.int(31, 99);
        const y = r.int(101, x * 10 - 50);
        if (y % 10 === 0) reject();
        return {
          prompt: `$${ln(dec(x, 1))} - \\square = ${ln(dec(y, 2))}$. What is in the box?`,
          answer: `$${ln(dec(x * 10 - y, 2))}$`,
        };
      },
    },
    {
      prompt: "Two decimals multiply to 0.12. Give a pair.",
      answer: "Such as $0.3 \\times 0.4$",
      vary: (r) => {
        const [p, q] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `Two decimals multiply to ${tn(dec(p * q, 2))}. Give a pair.`,
          answer: `Such as $0.${p} \\times 0.${q}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Petrol costs £1.45 a litre. How much do 6 litres cost?",
      steps: [
        { step: "Times without the points", result: "$145 \\times 6 = 870$" },
        { step: "Put the 2 decimal places back", result: "$8.70$" },
      ],
      answer: "£8.70",
    },
    {
      problem: "A plank is 2.4 m long. Jo cuts off 0.85 m. How much is left?",
      steps: [
        { step: "Line up the points, with zeros", result: "$2.40 - 0.85$" },
        { step: "Take away column by column", result: "$1.55$" },
      ],
      answer: "1.55 m",
    },
  ],
  exit: [
    { prompt: "Work out $3.6 + 1.75$.", answer: "$5.35$" },
    { prompt: "$\\square \\times 0.2 = 0.08$. What is in the box?", answer: "$0.4$" },
    { prompt: "Pens cost £0.35 each. How much do 4 pens cost?", answer: "£1.40" },
  ],
};

const fractions: TeachPlan = {
  lesson: "y7-calculating/fractions",
  preflight: [
    {
      prompt: "Work out $\\frac14 + \\frac24$.",
      answer: "$\\frac34$",
      reteach: "Same-size parts, so just count them: 1 quarter and 2 quarters make 3 quarters.",
    },
    {
      prompt: "Which is equal to $\\frac12$: $\\frac36$ or $\\frac23$?",
      answer: "$\\frac36$",
      reteach:
        "Times the top and bottom of $\\frac12$ by 3: $\\frac36$. Equal fractions are the same amount.",
    },
    {
      prompt: "What is the lowest common multiple of 3 and 4?",
      answer: "$12$",
      reteach: "List the 4 times table until a number is in the 3 times table too: 4, 8, 12.",
    },
  ],
  problem: {
    title: "Pancake batter",
    context:
      "A recipe uses $\\frac23$ of a cup of milk and $\\frac14$ of a cup of water. The jug holds 1 cup.",
    find: "How much liquid in all, and whether it fits in the jug.",
    steps: [
      {
        step: "Make the parts the same size: twelfths",
        result: "$\\frac23 = \\frac{8}{12}$, $\\frac14 = \\frac{3}{12}$",
      },
      { step: "Add the tops", result: "$\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$" },
      { step: "Compare with 1 cup", result: "$\\frac{11}{12} < \\frac{12}{12}$" },
    ],
    answer: "$\\frac{11}{12}$ of a cup: it fits, with $\\frac{1}{12}$ to spare.",
  },
  nonExample: {
    text: "Work out $\\frac12 \\times \\frac35$.",
    why: "To times fractions you don't need same-size parts: times the tops and the bottoms, $\\frac{3}{10}$.",
  },
  hinge: {
    prompt: "What is $\\frac12 + \\frac13$?",
    options: [
      { text: "$\\frac25$", means: "Added the tops and the bottoms." },
      { text: "$\\frac56$", correct: true, means: "Sixths: $\\frac36 + \\frac26 = \\frac56$." },
      { text: "$\\frac26$", means: "Made sixths but did not change the tops." },
      { text: "$\\frac16$", means: "Timesed instead of adding." },
    ],
  },
  faded: [
    {
      problem: "Work out $\\frac12 + \\frac15$.",
      steps: [
        { step: "Make the parts the same size", result: "$\\frac{5}{10} + \\frac{2}{10}$" },
        { step: "Add the tops", result: "$\\frac{7}{10}$" },
      ],
      answer: "$\\frac{7}{10}$",
    },
    {
      problem: "Work out $\\frac56 - \\frac14$.",
      steps: [
        { step: "Make the parts the same size", result: "$\\frac{10}{12} - \\frac{3}{12}$" },
        { step: "Take away the tops", result: "$\\frac{7}{12}$" },
      ],
      answer: "$\\frac{7}{12}$",
    },
    {
      problem: "Work out $\\frac23 \\times \\frac34$.",
      steps: [
        { step: "Times the tops and times the bottoms", result: "$\\frac{6}{12}$" },
        { step: "Simplify", result: "$\\frac12$" },
      ],
      answer: "$\\frac12$",
    },
  ],
  youDo: {
    problem: "Work out $\\frac34 - \\frac25$.",
    steps: [
      { step: "Make the parts the same size", result: "$\\frac{15}{20} - \\frac{8}{20}$" },
      { step: "Take away the tops", result: "$\\frac{7}{20}$" },
    ],
    answer: "$\\frac{7}{20}$",
  },
  change: [
    {
      prompt: "Work out $\\frac12 + \\frac14$.",
      answer: "$\\frac34$",
      vary: (r) => {
        const [a, k] = [r.int(2, 6), r.int(2, 3)];
        return {
          prompt: `Work out $${fr(1, a)} + ${fr(1, k * a)}$.`,
          answer: `$${fr(frac(1, a).add(frac(1, k * a)))}$`,
        };
      },
    },
    {
      prompt: "Work out $\\frac12 - \\frac14$.",
      changed: "Take away now.",
      answer: "$\\frac14$",
      vary: (r) => {
        const [a, k] = [r.int(2, 6), r.int(2, 3)];
        return {
          prompt: `Work out $${fr(1, a)} - ${fr(1, k * a)}$.`,
          answer: `$${fr(frac(1, a).sub(frac(1, k * a)))}$`,
        };
      },
    },
    {
      prompt: "Work out $\\frac12 \\times \\frac14$.",
      changed: "Times now.",
      answer: "$\\frac18$",
      vary: (r) => {
        const [a, c] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `Work out $${fr(1, a)} \\times ${fr(1, c)}$.`,
          answer: `$${fr(1, a * c)}$`,
        };
      },
    },
    {
      prompt: "Work out $\\frac12 + \\frac13$.",
      changed: "Thirds, not quarters.",
      answer: "$\\frac56$",
      vary: (r) => {
        const [a, c] = draw(r, range(2, 7), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `Work out $${fr(1, a)} + ${fr(1, c)}$.`,
          answer: `$${fr(frac(1, a).add(frac(1, c)))}$`,
        };
      },
    },
    {
      prompt: "Work out $\\frac23 + \\frac13$.",
      changed: "Same-size parts already.",
      answer: "$1$",
      vary: (r) => {
        const d = r.int(3, 12);
        const n = r.int(1, d - 1);
        if (hcfOf(n, d) !== 1) reject();
        return { prompt: `Work out $${fr(d - n, d)} + ${fr(n, d)}$.`, answer: "$1$" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac14 + \\square = \\frac34$. What is in the box?",
      answer: "$\\frac12$",
      vary: (r) => {
        const d = r.int(4, 12);
        const [p, q] = draw(
          r,
          range(1, d - 1),
          2,
          (x, y) => x < y && hcfOf(x, d) === 1 && hcfOf(y, d) === 1,
        );
        return {
          prompt: `$${fr(p, d)} + \\square = ${fr(q, d)}$. What is in the box?`,
          answer: `$${fr(q - p, d)}$`,
        };
      },
    },
    {
      prompt: "$\\frac56 - \\square = \\frac13$. What is in the box?",
      answer: "$\\frac12$",
      vary: (r) => {
        const a = r.int(2, 4);
        const d = a * r.int(2, 3);
        const p = r.int(d / a + 1, d - 1);
        if (hcfOf(p, d) !== 1) reject();
        return {
          prompt: `$${fr(p, d)} - \\square = ${fr(1, a)}$. What is in the box?`,
          answer: `$${fr(frac(p, d).sub(frac(1, a)))}$`,
        };
      },
    },
    {
      prompt: "$\\frac23 \\times \\square = \\frac{2}{15}$. What is in the box?",
      answer: "$\\frac15$",
      vary: (r) => {
        const q = r.int(3, 7);
        const p = r.int(2, q - 1);
        const c = r.int(2, 6);
        if (hcfOf(p, q) !== 1) reject();
        return {
          prompt: `$${fr(p, q)} \\times \\square = ${fr(p, q * c)}$. What is in the box?`,
          answer: `$${fr(1, c)}$`,
        };
      },
    },
    {
      prompt: "Two different unit fractions add to $\\frac34$. What are they?",
      answer: "$\\frac12$ and $\\frac14$",
      vary: (r) => {
        const [a, c] = draw(r, range(2, 8), 2, (x, y) => x < y);
        return {
          prompt: `Two different unit fractions add to $${fr(frac(1, a).add(frac(1, c)))}$. What are they?`,
          answer: `Such as $${fr(1, a)}$ and $${fr(1, c)}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "Sam reads $\\frac13$ of a book on Monday and $\\frac25$ on Tuesday. What fraction has he read?",
      steps: [
        { step: "Make the parts the same size", result: "$\\frac{5}{15} + \\frac{6}{15}$" },
        { step: "Add the tops", result: "$\\frac{11}{15}$" },
      ],
      answer: "$\\frac{11}{15}$ of the book.",
    },
    {
      problem:
        "$\\frac34$ of a class walk to school, and $\\frac23$ of those walkers come with a friend. What fraction of the class is that?",
      steps: [
        {
          step: "'Of' is times: times the tops and the bottoms",
          result: "$\\frac34 \\times \\frac23 = \\frac{6}{12}$",
        },
        { step: "Simplify", result: "$\\frac12$" },
      ],
      answer: "$\\frac12$ of the class.",
    },
  ],
  exit: [
    { prompt: "Work out $\\frac15 + \\frac12$.", answer: "$\\frac{7}{10}$" },
    { prompt: "$\\frac34 - \\square = \\frac14$. What is in the box?", answer: "$\\frac12$" },
    {
      prompt:
        "A cake is $\\frac23$ eaten. Then half of what is left is eaten. What fraction is left?",
      answer: "$\\frac16$",
    },
  ],
};

const mixed: TeachPlan = {
  lesson: "y7-calculating/mixed-numbers",
  preflight: [
    {
      prompt: "How many quarters make 1 whole?",
      answer: "$4$",
      reteach: "Draw a bar cut into 4 equal parts: 4 quarters make the whole bar.",
    },
    {
      prompt: "What is $\\frac12 + \\frac14$?",
      answer: "$\\frac34$",
      reteach: "Make quarters: $\\frac12 = \\frac24$, and $\\frac24 + \\frac14 = \\frac34$.",
    },
    {
      prompt: "Write $\\frac{11}{4}$ as a mixed number.",
      answer: "$2\\frac34$",
      reteach: "Each 4 quarters makes a whole: 8 quarters is 2 wholes, with 3 quarters left.",
    },
  ],
  problem: {
    title: "Cutting a plank",
    context: "A plank is $3\\frac12$ m long. Ali cuts off $1\\frac34$ m for a shelf.",
    find: "How long the plank is now.",
    steps: [
      { step: "Borrowing is needed, so use improper fractions", result: "$\\frac72 - \\frac74$" },
      { step: "Same-size parts: quarters", result: "$\\frac{14}{4} - \\frac74 = \\frac74$" },
      { step: "Back to a mixed number", result: "$1\\frac34$" },
    ],
    answer: "$1\\frac34$ m is left.",
  },
  nonExample: {
    text: "Work out $2\\frac14 + \\frac12$, carrying a whole.",
    why: "$\\frac14 + \\frac12 = \\frac34$, which is less than 1: there is no whole to carry. It's $2\\frac34$.",
  },
  hinge: {
    prompt: "What is $3\\frac14 - 1\\frac34$?",
    options: [
      {
        text: "$2\\frac12$",
        means: "Took the smaller fraction from the bigger: $\\frac34 - \\frac14$.",
      },
      {
        text: "$1\\frac12$",
        correct: true,
        means: "$\\frac{13}{4} - \\frac74 = \\frac64 = 1\\frac12$.",
      },
      { text: "$2\\frac24$", means: "Same mistake, and did not simplify." },
      { text: "$5$", means: "Added instead of taking away." },
    ],
  },
  faded: [
    {
      problem: "Work out $1\\frac12 + 2\\frac14$.",
      steps: [
        { step: "Add the whole ones", result: "$1 + 2 = 3$" },
        { step: "Add the fractions", result: "$\\frac24 + \\frac14 = \\frac34$" },
      ],
      answer: "$3\\frac34$",
    },
    {
      problem: "Work out $2\\frac23 + 1\\frac23$.",
      steps: [
        { step: "Add the whole ones", result: "$2 + 1 = 3$" },
        { step: "Add the fractions", result: "$\\frac23 + \\frac23 = \\frac43$" },
        { step: "Over 1? Carry a whole", result: "$3 + 1\\frac13 = 4\\frac13$" },
      ],
      answer: "$4\\frac13$",
    },
    {
      problem: "Work out $4\\frac15 - 1\\frac35$.",
      steps: [
        { step: "Borrowing is needed: improper fractions", result: "$\\frac{21}{5} - \\frac85$" },
        { step: "Take away the tops", result: "$\\frac{13}{5}$" },
        { step: "Back to a mixed number", result: "$2\\frac35$" },
      ],
      answer: "$2\\frac35$",
    },
  ],
  youDo: {
    problem: "Work out $1\\frac34 + 2\\frac12$.",
    steps: [
      { step: "Add the whole ones", result: "$1 + 2 = 3$" },
      { step: "Add the fractions", result: "$\\frac34 + \\frac24 = \\frac54$" },
      { step: "Over 1? Carry a whole", result: "$3 + 1\\frac14 = 4\\frac14$" },
    ],
    answer: "$4\\frac14$",
  },
  change: [
    {
      prompt: "Work out $1\\frac14 + 1\\frac14$.",
      answer: "$2\\frac12$",
      vary: (r) => {
        const d = r.int(4, 10);
        const n = r.int(1, Math.floor((d - 1) / 2));
        const [w, v] = [r.int(1, 5), r.int(1, 5)];
        if (hcfOf(n, d) !== 1) reject();
        return {
          prompt: `Work out $${mix(frac(n, d).add(w))} + ${mix(frac(n, d).add(v))}$.`,
          answer: `$${mix(frac(2 * n, d).add(w + v))}$`,
        };
      },
    },
    {
      prompt: "Work out $1\\frac34 + 1\\frac34$.",
      changed: "The fractions add to more than 1.",
      answer: "$3\\frac12$",
      vary: (r) => {
        const d = r.int(3, 10);
        const n = r.int(Math.floor(d / 2) + 1, d - 1);
        const [w, v] = [r.int(1, 5), r.int(1, 5)];
        if (hcfOf(n, d) !== 1) reject();
        return {
          prompt: `Work out $${mix(frac(n, d).add(w))} + ${mix(frac(n, d).add(v))}$.`,
          answer: `$${mix(frac(2 * n, d).add(w + v))}$`,
        };
      },
    },
    {
      prompt: "Work out $1\\frac34 - 1\\frac14$.",
      changed: "Take away now.",
      answer: "$\\frac12$",
      vary: (r) => {
        const d = r.int(4, 10);
        const [q, p] = draw(
          r,
          range(1, d - 1),
          2,
          (x, y) => x < y && hcfOf(x, d) === 1 && hcfOf(y, d) === 1,
        );
        const w = r.int(1, 6);
        return {
          prompt: `Work out $${mix(frac(p, d).add(w))} - ${mix(frac(q, d).add(w))}$.`,
          answer: `$${fr(p - q, d)}$`,
        };
      },
    },
    {
      prompt: "Work out $2\\frac14 - 1\\frac34$.",
      changed: "Borrowing is needed.",
      answer: "$\\frac12$",
      vary: (r) => {
        const d = r.int(4, 10);
        const [q, p] = draw(
          r,
          range(1, d - 1),
          2,
          (x, y) => x < y && hcfOf(x, d) === 1 && hcfOf(y, d) === 1,
        );
        const w = r.int(1, 6);
        return {
          prompt: `Work out $${mix(frac(q, d).add(w + 1))} - ${mix(frac(p, d).add(w))}$.`,
          answer: `$${fr(d + q - p, d)}$`,
        };
      },
    },
    {
      prompt: "Work out $2\\frac14 - 1\\frac13$.",
      changed: "Different-size parts.",
      answer: "$\\frac{11}{12}$",
      vary: (r) => {
        const [d, e] = draw(r, range(2, 6), 2, (x, y) => hcfOf(x, y) === 1);
        const p = r.int(1, d - 1);
        const q = r.int(1, e - 1);
        if (hcfOf(p, d) !== 1 || hcfOf(q, e) !== 1 || frac(p, d).ge(frac(q, e))) reject();
        const w = r.int(1, 5);
        const big = frac(p, d).add(w + 1);
        const small = frac(q, e).add(w);
        return {
          prompt: `Work out $${mix(big)} - ${mix(small)}$.`,
          answer: `$${mix(big.sub(small))}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Write $2\\frac13$ as an improper fraction.",
      answer: "$\\frac73$",
      vary: (r) => {
        const d = r.int(2, 9);
        const n = r.int(1, d - 1);
        const w = r.int(1, 6);
        if (hcfOf(n, d) !== 1) reject();
        return {
          prompt: `Write $${mix(frac(n, d).add(w))}$ as an improper fraction.`,
          answer: `$${fr(w * d + n, d)}$`,
        };
      },
    },
    {
      prompt: "$1\\frac12 + \\square = 4$. What is in the box?",
      answer: "$2\\frac12$",
      vary: (r) => {
        const d = r.int(2, 8);
        const n = r.int(1, d - 1);
        const w = r.int(1, 5);
        const total = w + r.int(2, 4);
        if (hcfOf(n, d) !== 1) reject();
        const given = frac(n, d).add(w);
        return {
          prompt: `$${mix(given)} + \\square = ${total}$. What is in the box?`,
          answer: `$${mix(frac(total).sub(given))}$`,
        };
      },
    },
    {
      prompt: "$\\square - 1\\frac14 = 2\\frac12$. What is in the box?",
      answer: "$3\\frac34$",
      vary: (r) => {
        const [d, e] = [r.pick([2, 4, 8]), r.pick([2, 4, 8])];
        const p = r.int(1, d - 1);
        const q = r.int(1, e - 1);
        if (hcfOf(p, d) !== 1 || hcfOf(q, e) !== 1) reject();
        const a = frac(p, d).add(r.int(1, 4));
        const c = frac(q, e).add(r.int(1, 4));
        return {
          prompt: `$\\square - ${mix(a)} = ${mix(c)}$. What is in the box?`,
          answer: `$${mix(a.add(c))}$`,
        };
      },
    },
    {
      prompt: "Two mixed numbers add to $5\\frac12$. Give a pair.",
      answer: "Such as $2\\frac14 + 3\\frac14$",
      vary: (r) => {
        const d = r.pick([2, 3, 4, 5]);
        const [w, v] = [r.int(1, 4), r.int(1, 4)];
        const total = frac(1, d)
          .mul(r.int(1, d - 1) * 2)
          .add(w + v);
        const part = frac(r.int(1, d - 1), d);
        const first = part.add(w);
        const second = total.sub(first);
        if (second.isInteger() || second.lt(1) || first.isInteger() || total.isInteger()) reject();
        return {
          prompt: `Two mixed numbers add to $${mix(total)}$. Give a pair.`,
          answer: `Such as $${mix(first)} + ${mix(second)}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A film is $1\\frac34$ hours long and the next is $2\\frac12$ hours. How long are both?",
      steps: [
        { step: "Add the whole ones", result: "$1 + 2 = 3$" },
        { step: "Add the fractions", result: "$\\frac34 + \\frac24 = \\frac54$" },
        { step: "Over 1? Carry a whole", result: "$4\\frac14$" },
      ],
      answer: "$4\\frac14$ hours.",
    },
    {
      problem:
        "A jug holds $2\\frac14$ litres. Mo pours out $\\frac34$ of a litre. How much is left?",
      steps: [
        { step: "Borrowing is needed: improper fractions", result: "$\\frac94 - \\frac34$" },
        { step: "Take away the tops", result: "$\\frac64 = 1\\frac12$" },
      ],
      answer: "$1\\frac12$ litres.",
    },
  ],
  exit: [
    { prompt: "Work out $2\\frac13 + 1\\frac13$.", answer: "$3\\frac23$" },
    { prompt: "$\\square + 1\\frac12 = 3\\frac14$. What is in the box?", answer: "$1\\frac34$" },
    {
      prompt: "A ribbon is $2\\frac12$ m. Kim cuts off $\\frac34$ m. How much is left?",
      answer: "$1\\frac34$ m",
    },
  ],
};

const inverse: TeachPlan = {
  lesson: "y7-calculating/inverse",
  preflight: [
    {
      prompt: "What is $28 \\div 4$?",
      answer: "$7$",
      reteach: "Use the times table: what times 4 is 28? $7 \\times 4 = 28$, so 7.",
    },
    {
      prompt: "What is $31 - 3$?",
      answer: "$28$",
      reteach: "Count back 3 from 31: 30, 29, 28.",
    },
    {
      prompt: "What undoes + 3?",
      answer: "− 3",
      reteach: "Add 3 to 10 and get 13. To get back to 10, take 3 away.",
    },
  ],
  problem: {
    title: "The taxi",
    context: "A taxi charges £3, plus £2 for every mile. Zara's ride costs £15.",
    find: "How many miles she went.",
    steps: [
      { step: "Write the steps in order", result: "miles $\\times 2$, then $+ 3$, gives 15" },
      { step: "Undo the last step first: undo + 3", result: "$15 - 3 = 12$" },
      { step: "Undo × 2", result: "$12 \\div 2 = 6$" },
    ],
    answer: "6 miles. Check: $6 \\times 2 + 3 = 15$.",
  },
  nonExample: {
    text: "× 2, then + 3. What comes out when 4 goes in?",
    why: "Here the input is known: just do the steps forwards, $4 \\times 2 + 3 = 11$. Nothing to undo.",
  },
  hinge: {
    prompt: "× 3, then − 2, gives 13. What went in?",
    options: [
      {
        text: "$5$",
        correct: true,
        means: "Undo − 2 first: $13 + 2 = 15$, then $15 \\div 3 = 5$.",
      },
      { text: "$\\frac{11}{3}$", means: "Undid − 2 by taking away 2: used the wrong inverse." },
      { text: "$6\\frac13$", means: "Undid × 3 first, then − 2: the wrong order." },
      { text: "$37$", means: "Did the steps forwards instead of undoing them." },
    ],
  },
  faded: [
    {
      problem: "× 4, then + 1, gives 21. What went in?",
      steps: [
        { step: "Undo + 1", result: "$21 - 1 = 20$" },
        { step: "Undo × 4", result: "$20 \\div 4 = 5$" },
      ],
      answer: "$5$",
    },
    {
      problem: "÷ 2, then + 6, gives 10. What went in?",
      steps: [
        { step: "Undo + 6", result: "$10 - 6 = 4$" },
        { step: "Undo ÷ 2", result: "$4 \\times 2 = 8$" },
      ],
      answer: "$8$",
    },
    {
      problem: "− 5, then × 3, gives 18. What went in?",
      steps: [
        { step: "Undo × 3", result: "$18 \\div 3 = 6$" },
        { step: "Undo − 5", result: "$6 + 5 = 11$" },
      ],
      answer: "$11$",
    },
  ],
  youDo: {
    problem: "× 5, then − 4, gives 31. What went in?",
    steps: [
      { step: "Undo − 4", result: "$31 + 4 = 35$" },
      { step: "Undo × 5", result: "$35 \\div 5 = 7$" },
    ],
    answer: "$7$",
  },
  change: [
    {
      prompt: "× 4, then − 3, gives 25. What went in?",
      answer: "$7$",
      vary: (r) => {
        const [a, c, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `× ${a}, then − ${c}, gives ${a * x - c}. What went in?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "− 3, then × 4, gives 28. What went in?",
      changed: "The steps swap order.",
      answer: "$10$",
      vary: (r) => {
        const [a, c] = [r.int(2, 9), r.int(1, 9)];
        const x = r.int(c + 1, c + 10);
        return {
          prompt: `− ${c}, then × ${a}, gives ${(x - c) * a}. What went in?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "+ 3, then × 4, gives 28. What went in?",
      changed: "Add, not take away.",
      answer: "$4$",
      vary: (r) => {
        const [a, c, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 12)];
        return {
          prompt: `+ ${c}, then × ${a}, gives ${(x + c) * a}. What went in?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "+ 3, then ÷ 4, gives 5. What went in?",
      changed: "Divide, not times.",
      answer: "$17$",
      vary: (r) => {
        const [a, c, y] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `+ ${c}, then ÷ ${a}, gives ${y}. What went in?`,
          answer: `$${a * y - c}$`,
        };
      },
    },
    {
      prompt: "+ 3, then ÷ 4, gives 0. What went in?",
      changed: "Zero comes out.",
      answer: "$-3$",
      vary: (r) => {
        const [a, c] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `+ ${c}, then ÷ ${a}, gives 0. What went in?`, answer: `$-${c}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "× 3, then + 2. What comes out when 5 goes in?",
      answer: "$17$",
      vary: (r) => {
        const [a, c, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `× ${a}, then + ${c}. What comes out when ${x} goes in?`,
          answer: `$${a * x + c}$`,
        };
      },
    },
    {
      prompt: "× 3, then + 2, gives 17. What went in?",
      answer: "$5$",
      vary: (r) => {
        const [a, c, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `× ${a}, then + ${c}, gives ${a * x + c}. What went in?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "× 3, then + ?, turns 5 into 20. What is added?",
      answer: "$5$",
      vary: (r) => {
        const [a, c, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `× ${a}, then + ?, turns ${x} into ${a * x + c}. What is added?`,
          answer: `$${c}$`,
        };
      },
    },
    {
      prompt: "× ?, then + 2, turns 5 into 22. What is the times?",
      answer: "$4$",
      vary: (r) => {
        const [a, c, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `× ?, then + ${c}, turns ${x} into ${a * x + c}. What is the times?`,
          answer: `$${a}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A gym charges a £10 joining fee, then £4 a week. Liam has paid £38. How many weeks?",
      steps: [
        { step: "Undo + 10", result: "$38 - 10 = 28$" },
        { step: "Undo × 4", result: "$28 \\div 4 = 7$" },
      ],
      answer: "7 weeks.",
    },
    {
      problem:
        "Mia thinks of a number, halves it, then takes away 3. She gets 9. What was her number?",
      steps: [
        { step: "Undo − 3", result: "$9 + 3 = 12$" },
        { step: "Undo ÷ 2", result: "$12 \\times 2 = 24$" },
      ],
      answer: "24",
    },
  ],
  exit: [
    { prompt: "× 3, then + 4, gives 19. What went in?", answer: "$5$" },
    { prompt: "× 2, then − ?, turns 6 into 7. What is taken away?", answer: "$5$" },
    {
      prompt: "Bowling costs £2 for shoes and £5 a game. Ed pays £22. How many games?",
      answer: "4 games",
    },
  ],
};

export const y7CalculatingPlans: TeachPlan[] = [negatives, decimals, fractions, mixed, inverse];

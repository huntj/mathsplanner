// Teacher plans for Year 7, Powers and roots: squares, cubes, higher powers, and estimating roots
// that are not exact. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, dec, range, reject, draw } from "./vary.ts";

const squares: TeachPlan = {
  lesson: "y7-powers/squares",
  preflight: [
    {
      prompt: "What is $6 \\times 6$?",
      answer: "$36$",
      reteach: "Six lots of 6: 6, 12, 18, 24, 30, 36.",
    },
    {
      prompt: "What times itself makes 25?",
      answer: "$5$",
      reteach: "Try numbers: $4 \\times 4 = 16$, $5 \\times 5 = 25$.",
    },
    {
      prompt: "How many small squares are in a 3 by 3 square?",
      answer: "$9$",
      reteach: "Draw it: 3 rows of 3 is $3 \\times 3 = 9$.",
    },
  ],
  problem: {
    title: "A square lawn",
    context: "A square lawn has an area of 49 m². Josh says each side must be 24.5 m.",
    find: "How long each side really is.",
    steps: [
      { step: "Square root: what times itself makes it?", result: "$7 \\times 7 = 49$" },
      { step: "So", result: "$\\sqrt{49} = 7$" },
      { step: "Check: square your answer", result: "$7^2 = 49$" },
    ],
    answer: "7 m. Josh halved 49 instead of finding its square root.",
  },
  nonExample: {
    text: "Find the area of a rectangle 4 m by 9 m.",
    why: "Not a square: the sides are different, so times them, $4 \\times 9 = 36$. There is no squaring.",
  },
  hinge: {
    prompt: "What is $6^2$?",
    options: [
      { text: "$12$", means: "Timesed by 2 instead of by itself." },
      { text: "$36$", correct: true, means: "$6 \\times 6 = 36$." },
      { text: "$8$", means: "Added 2." },
    ],
  },
  faded: [
    {
      problem: "Work out $8^2$.",
      steps: [
        { step: "The number times itself", result: "$8 \\times 8$" },
        { step: "Work it out", result: "$64$" },
      ],
      answer: "$64$",
    },
    {
      problem: "Work out $\\sqrt{144}$.",
      steps: [
        { step: "What times itself makes it?", result: "$12 \\times 12 = 144$" },
        { step: "Check: square your answer", result: "$12^2 = 144$" },
      ],
      answer: "$12$",
    },
    {
      problem: "Work out $15^2$.",
      steps: [
        { step: "The number times itself", result: "$15 \\times 15$" },
        { step: "Work it out", result: "$225$" },
      ],
      answer: "$225$",
    },
  ],
  youDo: {
    problem: "Work out $7^2$ and $\\sqrt{64}$.",
    steps: [
      { step: "Squaring: the number times itself", result: "$7^2 = 7 \\times 7 = 49$" },
      {
        step: "Square root: what times itself makes it?",
        result: "$\\sqrt{64} = 8$, as $8 \\times 8 = 64$",
      },
    ],
    answer: "$49$ and $8$",
  },
  change: [
    {
      prompt: "Work out $5^2$.",
      answer: "$25$",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `Work out $${n}^2$.`, answer: `$${n * n}$` };
      },
    },
    {
      prompt: "Work out $50^2$.",
      changed: "Ten times bigger.",
      answer: "$2500$",
      vary: (r) => {
        const n = r.int(2, 12) * 10;
        return { prompt: `Work out $${n}^2$.`, answer: `$${ln(n * n)}$` };
      },
    },
    {
      prompt: "Work out $0.5^2$.",
      changed: "A decimal.",
      answer: "$0.25$",
      vary: (r) => {
        const n = r.int(1, 9);
        return { prompt: `Work out $0.${n}^2$.`, answer: `$${ln(dec(n * n, 2))}$` };
      },
    },
    {
      prompt: "Work out $(-5)^2$.",
      changed: "A negative.",
      answer: "$25$",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `Work out $(-${n})^2$.`, answer: `$${n * n}$` };
      },
    },
    {
      prompt: "Work out $\\sqrt{25}$.",
      changed: "Back the other way.",
      answer: "$5$",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `Work out $\\sqrt{${n * n}}$.`, answer: `$${n}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square^2 = 121$. What is in the box?",
      answer: "$11$",
      vary: (r) => {
        const n = r.int(4, 20);
        return { prompt: `$\\square^2 = ${n * n}$. What is in the box?`, answer: `$${n}$` };
      },
    },
    {
      prompt: "$\\sqrt{\\square} = 9$. What is in the box?",
      answer: "$81$",
      vary: (r) => {
        const n = r.int(3, 15);
        return { prompt: `$\\sqrt{\\square} = ${n}$. What is in the box?`, answer: `$${n * n}$` };
      },
    },
    {
      prompt: "A square has an area of 100 cm². How long is a side?",
      answer: "10 cm",
      vary: (r) => {
        const n = r.int(3, 15);
        const unit = r.pick(["cm", "m", "mm"]);
        return {
          prompt: `A square has an area of ${n * n} ${unit}². How long is a side?`,
          answer: `${n} ${unit}`,
        };
      },
    },
    {
      prompt: "Which two square numbers add to 25?",
      answer: "9 and 16",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y);
        const s = a * a + b * b;
        const ways = range(1, 9).filter((x) => {
          const y = Math.sqrt(s - x * x);
          return x * x < s && Number.isInteger(y) && x < y;
        });
        if (ways.length !== 1) reject();
        return { prompt: `Which two square numbers add to ${s}?`, answer: `${a * a} and ${b * b}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A chessboard is a square of 64 small squares. How many are along each side?",
      steps: [
        { step: "What times itself makes 64?", result: "$8 \\times 8 = 64$" },
        { step: "So", result: "$\\sqrt{64} = 8$" },
      ],
      answer: "8",
    },
    {
      problem: "A square patio is 6 m wide. What is its area?",
      steps: [
        { step: "The number times itself", result: "$6 \\times 6$" },
        { step: "Work it out", result: "$36$" },
      ],
      answer: "36 m²",
    },
  ],
  exit: [
    { prompt: "Work out $9^2$.", answer: "$81$" },
    { prompt: "$\\square^2 = 169$. What is in the box?", answer: "$13$" },
    { prompt: "A square garden has an area of 81 m². How long is a side?", answer: "9 m" },
  ],
};

const cubes: TeachPlan = {
  lesson: "y7-powers/cubes",
  preflight: [
    { prompt: "What is $4 \\times 4$?", answer: "$16$", reteach: "Four lots of 4: 4, 8, 12, 16." },
    {
      prompt: "What is $16 \\times 4$?",
      answer: "$64$",
      reteach: "Double 16 is 32, and double again is 64.",
    },
    {
      prompt: "What is $2 \\times 2 \\times 2$?",
      answer: "$8$",
      reteach: "Two at a time: $2 \\times 2 = 4$, then $4 \\times 2 = 8$.",
    },
  ],
  problem: {
    title: "A cube of sugar",
    context: "64 small sugar cubes are stacked to make one big cube.",
    find: "How many small cubes are along each edge.",
    steps: [
      { step: "Cube root: what cubed makes it?", result: "try 4" },
      { step: "Cube it", result: "$4 \\times 4 \\times 4 = 64$" },
      { step: "Check: cube your answer", result: "$4^3 = 64$" },
    ],
    answer: "4 along each edge.",
  },
  nonExample: {
    text: "Find the volume of a box 2 cm by 3 cm by 5 cm.",
    why: "Not a cube: the edges are different, so times them, $2 \\times 3 \\times 5 = 30$ cm³.",
  },
  hinge: {
    prompt: "What is $3^3$?",
    options: [
      { text: "$9$", means: "Squared it: only two 3s." },
      { text: "$27$", correct: true, means: "$3 \\times 3 \\times 3 = 27$." },
      { text: "$6$", means: "Added: $3 + 3$." },
      { text: "$18$", means: "Got $3 \\times 3 = 9$, then doubled it instead of timesing by 3." },
    ],
  },
  faded: [
    {
      problem: "Work out $2^3$.",
      steps: [
        { step: "Three of the number, multiplied", result: "$2 \\times 2 \\times 2$" },
        { step: "Work it out", result: "$8$" },
      ],
      answer: "$8$",
    },
    {
      problem: "Work out $\\sqrt[3]{27}$.",
      steps: [
        { step: "What cubed makes it?", result: "$3 \\times 3 \\times 3 = 27$" },
        { step: "Check: cube your answer", result: "$3^3 = 27$" },
      ],
      answer: "$3$",
    },
    {
      problem: "Work out $6^3$.",
      steps: [
        { step: "Three of the number, multiplied", result: "$6 \\times 6 \\times 6$" },
        { step: "Two at a time", result: "$36 \\times 6 = 216$" },
      ],
      answer: "$216$",
    },
  ],
  youDo: {
    problem: "Work out $4^3$ and $\\sqrt[3]{125}$.",
    steps: [
      {
        step: "Cubing: three of the number, multiplied",
        result: "$4^3 = 4 \\times 4 \\times 4 = 64$",
      },
      { step: "Cube root: what cubed makes it?", result: "$\\sqrt[3]{125} = 5$, as $5^3 = 125$" },
    ],
    answer: "$64$ and $5$",
  },
  change: [
    {
      prompt: "Work out $2^3$.",
      answer: "$8$",
      vary: (r) => {
        const n = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10]);
        return { prompt: `Work out $${n}^3$.`, answer: `$${n ** 3}$` };
      },
    },
    {
      prompt: "Work out $20^3$.",
      changed: "Ten times bigger.",
      answer: "$8000$",
      vary: (r) => {
        const n = r.int(1, 9) * 10;
        return { prompt: `Work out $${n}^3$.`, answer: `$${ln(n ** 3)}$` };
      },
    },
    {
      prompt: "Work out $(-2)^3$.",
      changed: "A negative.",
      answer: "$-8$",
      vary: (r) => {
        const n = r.int(1, 10);
        return { prompt: `Work out $(-${n})^3$.`, answer: `$${ln(-(n ** 3))}$` };
      },
    },
    {
      prompt: "Work out $0.2^3$.",
      changed: "A decimal.",
      answer: "$0.008$",
      vary: (r) => {
        const n = r.int(1, 9);
        return { prompt: `Work out $0.${n}^3$.`, answer: `$${ln(dec(n ** 3, 3))}$` };
      },
    },
    {
      prompt: "Work out $\\sqrt[3]{8}$.",
      changed: "Back the other way.",
      answer: "$2$",
      vary: (r) => {
        const n = r.int(1, 10);
        return { prompt: `Work out $\\sqrt[3]{${n ** 3}}$.`, answer: `$${n}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square^3 = 1000$. What is in the box?",
      answer: "$10$",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `$\\square^3 = ${ln(n ** 3)}$. What is in the box?`, answer: `$${n}$` };
      },
    },
    {
      prompt: "$\\sqrt[3]{\\square} = 3$. What is in the box?",
      answer: "$27$",
      vary: (r) => {
        const n = r.int(2, 10);
        return {
          prompt: `$\\sqrt[3]{\\square} = ${n}$. What is in the box?`,
          answer: `$${ln(n ** 3)}$`,
        };
      },
    },
    {
      prompt: "A cube has a volume of 125 cm³. How long is an edge?",
      answer: "5 cm",
      vary: (r) => {
        const n = r.int(2, 10);
        const unit = r.pick(["cm", "m", "mm"]);
        return {
          prompt: `A cube has a volume of ${tn(n ** 3)} ${unit}³. How long is an edge?`,
          answer: `${n} ${unit}`,
        };
      },
    },
    {
      prompt: "$\\square^3 = -27$. What is in the box?",
      answer: "$-3$",
      vary: (r) => {
        const n = r.int(1, 10);
        return {
          prompt: `$\\square^3 = ${ln(-(n ** 3))}$. What is in the box?`,
          answer: `$${-n}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A cube-shaped box has edges of 3 cm. What is its volume?",
      steps: [
        { step: "Three of the number, multiplied", result: "$3 \\times 3 \\times 3$" },
        { step: "Work it out", result: "$27$" },
      ],
      answer: "27 cm³",
    },
    {
      problem: "A cube-shaped tank holds 8 m³. How long is each edge?",
      steps: [
        { step: "What cubed makes it?", result: "$2 \\times 2 \\times 2 = 8$" },
        { step: "So", result: "$\\sqrt[3]{8} = 2$" },
      ],
      answer: "2 m",
    },
  ],
  exit: [
    { prompt: "Work out $5^3$.", answer: "$125$" },
    { prompt: "$\\square^3 = 64$. What is in the box?", answer: "$4$" },
    { prompt: "A dice is a cube with edges of 2 cm. What is its volume?", answer: "8 cm³" },
  ],
};

const higher: TeachPlan = {
  lesson: "y7-powers/higher-powers",
  preflight: [
    {
      prompt: "What is $2^3$?",
      answer: "$8$",
      reteach: "Three 2s multiplied: $2 \\times 2 \\times 2 = 8$.",
    },
    {
      prompt: "What is $8 \\times 2$?",
      answer: "$16$",
      reteach: "Times by 2 is doubling: $8 + 8 = 16$.",
    },
    {
      prompt: "What is $3 \\times 3 \\times 3 \\times 3$?",
      answer: "$81$",
      reteach: "Two at a time: 9, then 27, then 81.",
    },
  ],
  problem: {
    title: "Folding paper",
    context:
      "Each time you fold a sheet of paper in half, the number of layers doubles. Sam folds a sheet 6 times.",
    find: "How many layers there are.",
    steps: [
      { step: "The power says how many of the number", result: "$2^6$: six 2s" },
      { step: "Multiply them, two at a time", result: "4, 8, 16, 32, 64" },
    ],
    answer: "64 layers, not 12.",
  },
  nonExample: {
    text: "$2 \\times 6$",
    why: "That is six 2s added: 12. A power multiplies them: $2^6 = 64$.",
  },
  hinge: {
    prompt: "What is $3^4$?",
    options: [
      { text: "$12$", means: "Timesed 3 by 4." },
      { text: "$64$", means: "Worked out $4^3$ instead." },
      { text: "$27$", means: "Stopped at three 3s." },
      { text: "$81$", correct: true, means: "$3 \\times 3 \\times 3 \\times 3 = 81$." },
    ],
  },
  faded: [
    {
      problem: "Work out $2^5$.",
      steps: [
        { step: "The power says how many", result: "$2 \\times 2 \\times 2 \\times 2 \\times 2$" },
        { step: "Two at a time", result: "4, 8, 16, 32" },
      ],
      answer: "$32$",
    },
    {
      problem: "Work out $10^4$.",
      steps: [
        { step: "The power says how many", result: "$10 \\times 10 \\times 10 \\times 10$" },
        { step: "Two at a time", result: "100, 1000, 10 000" },
      ],
      answer: "$10\\,000$",
    },
    {
      problem: "Work out $\\sqrt[4]{81}$.",
      steps: [
        { step: "What to the power 4 makes it?", result: "try 3" },
        { step: "Check", result: "$3^4 = 81$" },
      ],
      answer: "$3$",
    },
  ],
  youDo: {
    problem: "Work out $2^7$ and $\\sqrt[5]{32}$.",
    steps: [
      { step: "One more 2 than $2^6$", result: "$2^7 = 64 \\times 2 = 128$" },
      { step: "A root goes back: what to the power 5 makes 32?", result: "$2$, as $2^5 = 32$" },
    ],
    answer: "$128$ and $2$",
  },
  change: [
    {
      prompt: "Work out $2^4$.",
      answer: "$16$",
      vary: (r) => {
        const a = r.int(2, 5);
        const b = r.int(4, 6);
        if (a ** b > 1000) reject();
        return { prompt: `Work out $${a}^${b}$.`, answer: `$${a ** b}$` };
      },
    },
    {
      prompt: "Work out $2^5$.",
      changed: "One more 2.",
      answer: "$32$",
      vary: (r) => {
        const a = r.int(2, 5);
        const b = r.int(3, 7);
        if (a ** b > 1100) reject();
        return { prompt: `Work out $${a}^${b}$.`, answer: `$${ln(a ** b)}$` };
      },
    },
    {
      prompt: "Work out $2^6$.",
      changed: "Another 2.",
      answer: "$64$",
      vary: (r) => {
        const b = r.int(4, 10);
        return { prompt: `Work out $2^{${b}}$.`, answer: `$${ln(2 ** b)}$` };
      },
    },
    {
      prompt: "Work out $4^3$.",
      changed: "Base 4, power 3.",
      answer: "$64$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(3, 4)];
        if (a ** b > 1000) reject();
        return { prompt: `Work out $${a}^${b}$.`, answer: `$${a ** b}$` };
      },
    },
    {
      prompt: "Work out $8^2$.",
      changed: "Base 8, power 2.",
      answer: "$64$",
      vary: (r) => {
        const a = r.int(11, 20);
        return { prompt: `Work out $${a}^2$.`, answer: `$${a * a}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$2^{\\square} = 32$. What is in the box?",
      answer: "$5$",
      vary: (r) => {
        const [a, b] = [r.int(2, 5), r.int(3, 9)];
        if (a ** b > 1100) reject();
        return {
          prompt: `$${a}^{\\square} = ${ln(a ** b)}$. What is in the box?`,
          answer: `$${b}$`,
        };
      },
    },
    {
      prompt: "$\\square^4 = 16$. What is in the box?",
      answer: "$2$",
      vary: (r) => {
        const [a, b] = [r.int(2, 6), r.int(3, 5)];
        if (a ** b > 1300) reject();
        return { prompt: `$\\square^${b} = ${ln(a ** b)}$. What is in the box?`, answer: `$${a}$` };
      },
    },
    {
      prompt: "$10^{\\square} = 1\\,000\\,000$. What is in the box?",
      answer: "$6$",
      vary: (r) => {
        const k = r.int(2, 12);
        return {
          prompt: `$10^{\\square} = ${ln(10 ** k)}$. What is in the box?`,
          answer: `$${k}$`,
        };
      },
    },
    {
      prompt: "$3^{\\square} = 243$. What is in the box?",
      answer: "$5$",
      vary: (r) => {
        const [a, b] = [r.int(3, 6), r.int(3, 6)];
        if (a ** b > 1300) reject();
        return {
          prompt: `$${a}^{\\square} = ${ln(a ** b)}$. What is in the box?`,
          answer: `$${b}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Bacteria double every hour. Starting from 1, how many are there after 5 hours?",
      steps: [
        { step: "The power says how many", result: "$2^5$" },
        { step: "Two at a time", result: "2, 4, 8, 16, 32" },
      ],
      answer: "32",
    },
    {
      problem:
        "A message is sent to 3 people, who each send it to 3 more, and so on. How many get it in round 4?",
      steps: [
        { step: "The power says how many", result: "$3^4$" },
        { step: "Two at a time", result: "9, 27, 81" },
      ],
      answer: "81",
    },
  ],
  exit: [
    { prompt: "Work out $2^6$.", answer: "$64$" },
    { prompt: "$2^{\\square} = 128$. What is in the box?", answer: "$7$" },
    { prompt: "Cells double every hour, from 1 cell. How many after 8 hours?", answer: "256" },
  ],
};

const exact: TeachPlan = {
  lesson: "y7-powers/exact",
  preflight: [
    {
      prompt: "What is $\\sqrt{25}$?",
      answer: "$5$",
      reteach: "What times itself makes 25? $5 \\times 5 = 25$.",
    },
    {
      prompt: "What is $\\sqrt{36}$?",
      answer: "$6$",
      reteach: "What times itself makes 36? $6 \\times 6 = 36$.",
    },
    {
      prompt: "Is 30 a square number?",
      answer: "No",
      reteach: "$5 \\times 5 = 25$ and $6 \\times 6 = 36$: no whole number times itself makes 30.",
    },
  ],
  problem: {
    title: "A square tablecloth",
    context:
      "A square tablecloth has an area of 2 m². A calculator says each side is 1.414213562 m.",
    find: "Roughly how long a side is, and whether the calculator is exact.",
    steps: [
      { step: "Find the square numbers either side", result: "$1^2 = 1$ and $2^2 = 4$" },
      { step: "The root is between their roots", result: "$\\sqrt2$ is between 1 and 2" },
      { step: "Nearer which square? Estimate", result: "2 is nearer 1: about 1.4" },
    ],
    answer: "About 1.4 m. $\\sqrt2$ never ends, so the calculator's answer is rounded, not exact.",
  },
  nonExample: {
    text: "$\\sqrt{49}$",
    why: "49 is a square number, so its root is exactly 7: nothing to estimate.",
  },
  hinge: {
    prompt: "Between which two whole numbers is $\\sqrt{40}$?",
    options: [
      { text: "20 and 21", means: "Halved 40 instead of finding a root." },
      { text: "6 and 7", correct: true, means: "$6^2 = 36$ and $7^2 = 49$, either side of 40." },
      { text: "4 and 5", means: "Treated 40 as 4 tens." },
    ],
  },
  faded: [
    {
      problem: "Estimate $\\sqrt{20}$.",
      steps: [
        { step: "The squares either side", result: "16 and 25" },
        { step: "Between their roots", result: "4 and 5" },
        { step: "Nearer which? Estimate", result: "about 4.5" },
      ],
      answer: "About 4.5",
    },
    {
      problem: "Estimate $\\sqrt{60}$.",
      steps: [
        { step: "The squares either side", result: "49 and 64" },
        { step: "Between their roots", result: "7 and 8" },
        { step: "Nearer which? Estimate", result: "nearer 64: about 7.7" },
      ],
      answer: "About 7.7",
    },
    {
      problem: "Estimate $\\sqrt{8}$.",
      steps: [
        { step: "The squares either side", result: "4 and 9" },
        { step: "Between their roots", result: "2 and 3" },
        { step: "Nearer which? Estimate", result: "nearer 9: about 2.8" },
      ],
      answer: "About 2.8",
    },
  ],
  youDo: {
    problem: "Estimate $\\sqrt{30}$.",
    steps: [
      { step: "The squares either side", result: "25 and 36" },
      { step: "Between their roots", result: "5 and 6" },
      { step: "Nearer which? Estimate", result: "about halfway: about 5.5" },
    ],
    answer: "About 5.5",
  },
  change: [
    {
      prompt: "Between which whole numbers is $\\sqrt{50}$?",
      answer: "7 and 8",
      vary: (r) => {
        const n = r.int(10, 99);
        const k = Math.floor(Math.sqrt(n));
        if (k * k === n) reject();
        return {
          prompt: `Between which whole numbers is $\\sqrt{${n}}$?`,
          answer: `${k} and ${k + 1}`,
        };
      },
    },
    {
      prompt: "Between which whole numbers is $\\sqrt{80}$?",
      changed: "Nearer 81 now.",
      answer: "8 and 9, just under 9",
      vary: (r) => {
        const k = r.int(4, 12);
        const n = k * k - r.int(1, 2);
        return {
          prompt: `Between which whole numbers is $\\sqrt{${n}}$?`,
          answer: `${k - 1} and ${k}, just under ${k}`,
        };
      },
    },
    {
      prompt: "Between which whole numbers is $\\sqrt{120}$?",
      changed: "A bigger number.",
      answer: "10 and 11",
      vary: (r) => {
        const n = r.int(101, 399);
        const k = Math.floor(Math.sqrt(n));
        if (k * k === n) reject();
        return {
          prompt: `Between which whole numbers is $\\sqrt{${n}}$?`,
          answer: `${k} and ${k + 1}`,
        };
      },
    },
    {
      prompt: "What is $\\sqrt{121}$?",
      changed: "A square number.",
      answer: "Exactly 11",
      vary: (r) => {
        const k = r.int(4, 20);
        return { prompt: `What is $\\sqrt{${k * k}}$?`, answer: `Exactly ${k}` };
      },
    },
    {
      prompt: "Between which whole numbers is $\\sqrt{3}$?",
      changed: "A small number.",
      answer: "1 and 2",
      vary: (r) => {
        const n = r.pick([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15]);
        const k = Math.floor(Math.sqrt(n));
        return {
          prompt: `Between which whole numbers is $\\sqrt{${n}}$?`,
          answer: `${k} and ${k + 1}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\sqrt{\\square}$ is between 5 and 6. Give a whole number for the box.",
      answer: "Any from 26 to 35",
      vary: (r) => {
        const k = r.int(2, 12);
        return {
          prompt: `$\\sqrt{\\square}$ is between ${k} and ${k + 1}. Give a whole number for the box.`,
          answer: `Any from ${k * k + 1} to ${(k + 1) ** 2 - 1}`,
        };
      },
    },
    {
      prompt: "Which is bigger: $\\sqrt{50}$ or 7?",
      answer: "$\\sqrt{50}$, as $7^2 = 49$",
      vary: (r) => {
        const k = r.int(3, 12);
        const n = k * k + r.pick([-2, -1, 1, 2]);
        const answer = n > k * k ? `$\\sqrt{${n}}$` : `${k}`;
        return {
          prompt: `Which is bigger: $\\sqrt{${n}}$ or ${k}?`,
          answer: `${answer}, as $${k}^2 = ${k * k}$`,
        };
      },
    },
    {
      prompt: "$\\sqrt{\\square} = 12$. What is in the box?",
      answer: "$144$",
      vary: (r) => {
        const k = r.int(4, 20);
        return { prompt: `$\\sqrt{\\square} = ${k}$. What is in the box?`, answer: `$${k * k}$` };
      },
    },
    {
      prompt: "Is $\\sqrt{45}$ nearer 6 or 7?",
      answer: "7: 45 is nearer 49 than 36",
      vary: (r) => {
        const k = r.int(3, 11);
        const n = r.int(k * k + 1, (k + 1) ** 2 - 1);
        const low = n - k * k;
        const high = (k + 1) ** 2 - n;
        if (low === high) reject();
        const near = low < high ? k : k + 1;
        const other = low < high ? (k + 1) ** 2 : k * k;
        return {
          prompt: `Is $\\sqrt{${n}}$ nearer ${k} or ${k + 1}?`,
          answer: `${near}: ${n} is nearer ${near * near} than ${other}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A square field has an area of 70 m². Roughly how long is a side?",
      steps: [
        { step: "The squares either side", result: "64 and 81" },
        { step: "Between their roots", result: "8 and 9" },
        { step: "Nearer which? Estimate", result: "nearer 64: about 8.4" },
      ],
      answer: "About 8.4 m.",
    },
    {
      problem: "A square photo has an area of 150 cm². About how wide is it?",
      steps: [
        { step: "The squares either side", result: "144 and 169" },
        { step: "Between their roots", result: "12 and 13" },
        { step: "Nearer which? Estimate", result: "nearer 144: about 12.2" },
      ],
      answer: "About 12.2 cm.",
    },
  ],
  exit: [
    { prompt: "Between which two whole numbers is $\\sqrt{40}$?", answer: "6 and 7" },
    { prompt: "$\\sqrt{\\square} = 15$. What is in the box?", answer: "$225$" },
    {
      prompt: "A square rug has an area of 10 m². About how wide is it?",
      answer: "A little over 3 m: about 3.2 m",
    },
  ],
};

export const y7PowersPlans: TeachPlan[] = [squares, cubes, higher, exact];

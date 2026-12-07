// Teacher plans for Year 8, Standard form: writing big and small numbers, comparing them, and
// numbers that never run out. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, dec, fr, range, DIGITS, draw } from "./vary.ts";

const write: TeachPlan = {
  lesson: "y8-standard-form/write",
  preflight: [
    {
      prompt: "Work out $10^3$.",
      answer: "$1000$",
      reteach: "Three 10s multiplied: $10 \\times 10 \\times 10$, a 1 and three zeros.",
    },
    {
      prompt: "Work out $4.6 \\times 100$.",
      answer: "$460$",
      reteach: "Times 100 moves every digit two places left: 4.6 becomes 460.",
    },
    {
      prompt: "Work out $3.7 \\times 10\\,000$.",
      answer: "$37\\,000$",
      reteach: "$10\\,000$ is four zeros, so the digits move four places: 37 000.",
    },
  ],
  problem: {
    title: "The Sun",
    context:
      "The Sun is 150 000 000 km from Earth. Scientists write numbers this big in standard form.",
    find: "150 000 000 in standard form.",
    steps: [
      { step: "Put the point after the first digit: A", result: "$A = 1.5$" },
      { step: "Count the places the digits move", result: "1.5 → 150 000 000 is 8 places" },
      { step: "Big number: a positive power", result: "$1.5 \\times 10^8$" },
    ],
    answer: "$1.5 \\times 10^8$ km",
  },
  nonExample: {
    text: "$45 \\times 10^3$",
    why: "It's the right value, but A must be from 1 up to 10. In standard form it's $4.5 \\times 10^4$.",
  },
  hinge: {
    prompt: "Write 0.0076 in standard form.",
    options: [
      { text: "$7.6 \\times 10^3$", means: "Forgot a small number has a negative power." },
      { text: "$76 \\times 10^{-4}$", means: "A is more than 10." },
      { text: "$7.6 \\times 10^{-3}$", correct: true, means: "7.6 shrinks 3 places." },
      { text: "$7.6 \\times 10^{-4}$", means: "Counted the zeros, not the places moved." },
    ],
  },
  faded: [
    {
      problem: "Write 4 600 000 in standard form.",
      steps: [
        { step: "A", result: "$4.6$" },
        { step: "Places moved", result: "6" },
        { step: "Write it", result: "$4.6 \\times 10^6$" },
      ],
      answer: "$4.6 \\times 10^6$",
    },
    {
      problem: "Write 52 000 in standard form.",
      steps: [
        { step: "A", result: "$5.2$" },
        { step: "Places moved", result: "4" },
        { step: "Write it", result: "$5.2 \\times 10^4$" },
      ],
      answer: "$5.2 \\times 10^4$",
    },
    {
      problem: "Write 0.00031 in standard form.",
      steps: [
        { step: "A", result: "$3.1$" },
        { step: "Places moved", result: "4, and the number is small" },
        { step: "Write it", result: "$3.1 \\times 10^{-4}$" },
      ],
      answer: "$3.1 \\times 10^{-4}$",
    },
  ],
  youDo: {
    problem: "Write 37 000 in standard form.",
    steps: [
      { step: "Put the point after the first digit: A", result: "$A = 3.7$" },
      { step: "Count the places the digits move", result: "4" },
      { step: "Big number: a positive power", result: "$3.7 \\times 10^4$" },
    ],
    answer: "$3.7 \\times 10^4$",
  },
  change: [
    {
      prompt: "Write 45 000 in standard form.",
      answer: "$4.5 \\times 10^4$",
      vary: (r) => {
        const a = r.pick(range(11, 99).filter((x) => x % 10));
        const p = r.int(3, 4);
        return {
          prompt: `Write ${tn(a * 10 ** (p - 1))} in standard form.`,
          answer: `$${ln(dec(a, 1))} \\times 10^{${p}}$`,
        };
      },
    },
    {
      prompt: "Write 450 000 in standard form.",
      changed: "10 times bigger.",
      answer: "$4.5 \\times 10^5$",
      vary: (r) => {
        const a = r.pick(range(11, 99).filter((x) => x % 10));
        const p = r.int(5, 7);
        return {
          prompt: `Write ${tn(a * 10 ** (p - 1))} in standard form.`,
          answer: `$${ln(dec(a, 1))} \\times 10^{${p}}$`,
        };
      },
    },
    {
      prompt: "Write 4.5 in standard form.",
      changed: "No zeros at all.",
      answer: "$4.5 \\times 10^0$",
      vary: (r) => {
        const a = r.pick(range(11, 99).filter((x) => x % 10));
        return {
          prompt: `Write ${tn(dec(a, 1))} in standard form.`,
          answer: `$${ln(dec(a, 1))} \\times 10^{0}$`,
        };
      },
    },
    {
      prompt: "Write 0.45 in standard form.",
      changed: "Less than 1.",
      answer: "$4.5 \\times 10^{-1}$",
      vary: (r) => {
        const a = r.pick(range(11, 99).filter((x) => x % 10));
        return {
          prompt: `Write ${tn(dec(a, 2))} in standard form.`,
          answer: `$${ln(dec(a, 1))} \\times 10^{-1}$`,
        };
      },
    },
    {
      prompt: "Write 0.00045 in standard form.",
      changed: "Much smaller.",
      answer: "$4.5 \\times 10^{-4}$",
      vary: (r) => {
        const a = r.pick(range(11, 99).filter((x) => x % 10));
        const p = r.int(3, 5);
        return {
          prompt: `Write ${tn(dec(a, p + 1))} in standard form.`,
          answer: `$${ln(dec(a, 1))} \\times 10^{-${p}}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Write $6 \\times 10^5$ as an ordinary number.",
      answer: "600 000",
      vary: (r) => {
        const d = r.pick(DIGITS);
        const p = r.int(3, 7);
        return {
          prompt: `Write $${d} \\times 10^{${p}}$ as an ordinary number.`,
          answer: tn(d * 10 ** p),
        };
      },
    },
    {
      prompt: "Write $2.3 \\times 10^{-2}$ as an ordinary number.",
      answer: "0.023",
      vary: (r) => {
        const a = r.pick(range(11, 99).filter((x) => x % 10));
        const p = r.int(1, 4);
        return {
          prompt: `Write $${ln(dec(a, 1))} \\times 10^{-${p}}$ as an ordinary number.`,
          answer: tn(dec(a, p + 1)),
        };
      },
    },
    {
      prompt: "$8.1 \\times 10^{\\square } = 8100$. What is the power?",
      answer: "3",
      vary: (r) => {
        const a = r.pick(range(11, 99).filter((x) => x % 10));
        const p = r.int(2, 5);
        return {
          prompt: `$${ln(dec(a, 1))} \\times 10^{\\square } = ${ln(a * 10 ** (p - 1))}$. What is the power?`,
          answer: `${p}`,
        };
      },
    },
    {
      prompt: "$\\square  \\times 10^4 = 12\\,000$. What is A?",
      answer: "1.2",
      vary: (r) => {
        const a = r.pick(range(11, 99).filter((x) => x % 10));
        const p = r.int(3, 6);
        return {
          prompt: `$\\square  \\times 10^{${p}} = ${ln(a * 10 ** (p - 1))}$. What is A?`,
          answer: tn(dec(a, 1)),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A human hair is 0.00008 m wide. Write it in standard form.",
      steps: [
        { step: "A", result: "8" },
        { step: "Places moved, small number", result: "$8 \\times 10^{-5}$" },
      ],
      answer: "$8 \\times 10^{-5}$ m",
    },
    {
      problem: "About 67 000 000 people live in the UK. Write it in standard form.",
      steps: [
        { step: "A", result: "6.7" },
        { step: "Places moved", result: "$6.7 \\times 10^7$" },
      ],
      answer: "$6.7 \\times 10^7$",
    },
  ],
  exit: [
    { prompt: "Write 6 200 000 in standard form.", answer: "$6.2 \\times 10^6$" },
    { prompt: "Write $4 \\times 10^{-3}$ as an ordinary number.", answer: "0.004" },
    {
      prompt: "A virus is 0.00000012 m across. Write it in standard form.",
      answer: "$1.2 \\times 10^{-7}$ m",
    },
  ],
};

const compare: TeachPlan = {
  lesson: "y8-standard-form/compare",
  preflight: [
    {
      prompt: "Which is bigger: $10^4$ or $10^3$?",
      answer: "$10^4$",
      reteach: "$10^4$ is 10 000 and $10^3$ is 1000.",
    },
    {
      prompt: "Which is bigger: 3.2 or 3.15?",
      answer: "$3.2$",
      reteach: "Write 3.20 and 3.15: compare tenths, 2 beats 1.",
    },
    {
      prompt: "Which is bigger: −3 or −7?",
      answer: "$-3$",
      reteach: "On a number line, −3 is to the right of −7.",
    },
  ],
  problem: {
    title: "Earth and Mars",
    context:
      "Earth's mass is $6.0 \\times 10^{24}$ kg. Mars's is $6.4 \\times 10^{23}$ kg. Sam says Mars is heavier: 6.4 beats 6.0.",
    find: "Which planet is heavier.",
    steps: [
      { step: "Compare the powers first", result: "24 beats 23" },
      { step: "The bigger power is the bigger number", result: "$6.0 \\times 10^{24}$" },
    ],
    answer: "Earth: its power is bigger. Sam compared the wrong parts.",
  },
  nonExample: {
    text: "$45 \\times 10^3$ and $5 \\times 10^4$",
    why: "45 isn't from 1 to 10, so the first isn't in standard form. Rewrite it first: $4.5 \\times 10^4$.",
  },
  hinge: {
    prompt: "Which is bigger: $6 \\times 10^{-4}$ or $6 \\times 10^{-7}$?",
    options: [
      { text: "$6 \\times 10^{-7}$", means: "Thinks 7 is bigger, ignoring the minus." },
      { text: "They're equal", means: "Looked only at the 6s." },
      { text: "$6 \\times 10^{-4}$", correct: true, means: "−4 is bigger than −7." },
    ],
  },
  faded: [
    {
      problem: "Which is bigger: $3 \\times 10^5$ or $9 \\times 10^4$?",
      steps: [
        { step: "Compare the powers", result: "5 beats 4" },
        { step: "So the bigger is", result: "$3 \\times 10^5$" },
      ],
      answer: "$3 \\times 10^5$",
    },
    {
      problem: "Which is bigger: $7.1 \\times 10^5$ or $7.09 \\times 10^5$?",
      steps: [
        { step: "Compare the powers", result: "the same" },
        { step: "Compare the numbers in front", result: "$7.1 \\times 10^5$" },
      ],
      answer: "$7.1 \\times 10^5$",
    },
    {
      problem: "Order $3.4 \\times 10^5$, $8 \\times 10^4$ and $2.9 \\times 10^5$, smallest first.",
      steps: [
        { step: "Smallest power", result: "$8 \\times 10^4$" },
        {
          step: "Same power: compare 3.4 and 2.9",
          result: "$2.9 \\times 10^5$, then $3.4 \\times 10^5$",
        },
      ],
      answer: "$8 \\times 10^4$, $2.9 \\times 10^5$, $3.4 \\times 10^5$",
    },
  ],
  youDo: {
    problem: "Which is bigger: $9 \\times 10^{-4}$ or $4 \\times 10^{-3}$?",
    steps: [
      { step: "Compare the powers", result: "−3 is bigger than −4" },
      { step: "So the bigger is", result: "$4 \\times 10^{-3}$" },
      { step: "Check as ordinary numbers", result: "0.004 beats 0.0009" },
    ],
    answer: "$4 \\times 10^{-3}$",
  },
  change: [
    {
      prompt: "Bigger: $8 \\times 10^2$ or $2 \\times 10^3$?",
      answer: "$2 \\times 10^3$",
      vary: (r) => {
        const [b, a] = draw(r, DIGITS, 2, (x, y) => x < y);
        const p = r.int(2, 6);
        return {
          prompt: `Bigger: $${a} \\times 10^{${p}}$ or $${b} \\times 10^{${p + 1}}$?`,
          answer: `$${b} \\times 10^{${p + 1}}$`,
        };
      },
    },
    {
      prompt: "Bigger: $8 \\times 10^3$ or $2 \\times 10^3$?",
      changed: "Same power.",
      answer: "$8 \\times 10^3$",
      vary: (r) => {
        const [b, a] = draw(r, DIGITS, 2, (x, y) => x < y);
        const p = r.int(2, 7);
        return {
          prompt: `Bigger: $${a} \\times 10^{${p}}$ or $${b} \\times 10^{${p}}$?`,
          answer: `$${a} \\times 10^{${p}}$`,
        };
      },
    },
    {
      prompt: "Bigger: $8 \\times 10^{-3}$ or $2 \\times 10^{-2}$?",
      changed: "Negative powers.",
      answer: "$2 \\times 10^{-2}$",
      vary: (r) => {
        const [b, a] = draw(r, DIGITS, 2, (x, y) => x < y);
        const p = r.int(2, 6);
        return {
          prompt: `Bigger: $${a} \\times 10^{-${p}}$ or $${b} \\times 10^{-${p - 1}}$?`,
          answer: `$${b} \\times 10^{-${p - 1}}$`,
        };
      },
    },
    {
      prompt: "Bigger: $1 \\times 10^0$ or $9 \\times 10^{-1}$?",
      changed: "A power of 0.",
      answer: "$1 \\times 10^0$",
      vary: (r) => {
        const [a, b] = draw(r, DIGITS, 2, (x, y) => x < y);
        const p = r.int(-3, 3);
        return {
          prompt: `Bigger: $${a} \\times 10^{${p}}$ or $${b} \\times 10^{${p - 1}}$?`,
          answer: `$${a} \\times 10^{${p}}$`,
        };
      },
    },
    {
      prompt: "Bigger: $25 \\times 10^3$ or $3 \\times 10^4$?",
      changed: "One isn't in standard form.",
      answer: "$3 \\times 10^4$",
      vary: (r) => {
        const a = r.pick(range(11, 89).filter((x) => x % 10));
        const b = r.int(Math.floor(a / 10) + 1, 9);
        const p = r.int(2, 6);
        return {
          prompt: `Bigger: $${a} \\times 10^{${p}}$ or $${b} \\times 10^{${p + 1}}$?`,
          answer: `$${b} \\times 10^{${p + 1}}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square  \\times 10^5$ is bigger than $4 \\times 10^5$. Give a value for □.",
      answer: "Any from 4 up to 10, such as 5",
      vary: (r) => {
        const d = r.int(2, 8);
        const p = r.int(2, 8);
        return {
          prompt: `$\\square  \\times 10^{${p}}$ is bigger than $${d} \\times 10^{${p}}$. Give a value for □.`,
          answer: `Any from ${d} up to 10, such as ${d + 1}`,
        };
      },
    },
    {
      prompt: "$3 \\times 10^{\\square }$ is smaller than $3 \\times 10^{-2}$. Give a power.",
      answer: "Such as −3",
      vary: (r) => {
        const d = r.pick(DIGITS);
        const p = r.int(-5, 4);
        return {
          prompt: `$${d} \\times 10^{\\square }$ is smaller than $${d} \\times 10^{${p}}$. Give a power.`,
          answer: `Such as ${tn(p - 1)}`,
        };
      },
    },
    {
      prompt: "Write a number in standard form between $10^3$ and $10^4$.",
      answer: "Such as $5 \\times 10^3$",
      vary: (r) => {
        const p = r.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
        const d = r.int(2, 9);
        return {
          prompt: `Write a number in standard form between $10^{${p}}$ and $10^{${p + 1}}$.`,
          answer: `Such as $${d} \\times 10^{${p}}$`,
        };
      },
    },
    {
      prompt: "How many times bigger is $10^6$ than $10^4$?",
      answer: "100",
      vary: (r) => {
        const [b, a] = draw(r, range(1, 9), 2, (x, y) => x < y && y - x <= 5);
        return {
          prompt: `How many times bigger is $10^{${a}}$ than $10^{${b}}$?`,
          answer: tn(10 ** (a - b)),
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A red blood cell is $8 \\times 10^{-6}$ m across. A bacterium is $2 \\times 10^{-6}$ m. Which is bigger?",
      steps: [
        { step: "Compare the powers", result: "the same" },
        { step: "Compare the numbers in front", result: "8 beats 2" },
      ],
      answer: "The red blood cell",
    },
    {
      problem:
        "Jupiter is $7.8 \\times 10^8$ km from the Sun. Saturn is $1.4 \\times 10^9$ km. Which is further?",
      steps: [
        { step: "Compare the powers", result: "9 beats 8" },
        { step: "So the further is", result: "Saturn" },
      ],
      answer: "Saturn",
    },
  ],
  exit: [
    {
      prompt: "Which is bigger: $5 \\times 10^3$ or $2 \\times 10^4$?",
      answer: "$2 \\times 10^4$",
    },
    {
      prompt: "Which is bigger: $3 \\times 10^{-2}$ or $3 \\times 10^{-5}$?",
      answer: "$3 \\times 10^{-2}$",
    },
    {
      prompt:
        "A grain of sand is $6 \\times 10^{-4}$ m; a dust speck $5 \\times 10^{-5}$ m. Which is bigger?",
      answer: "The grain of sand",
    },
  ],
};

const forEver: TeachPlan = {
  lesson: "y8-standard-form/for-ever",
  preflight: [
    {
      prompt: "Work out $999 + 1$.",
      answer: "$1000$",
      reteach: "Adding 1 always gives the next whole number: there's always one more.",
    },
    {
      prompt: "What number is halfway between 3 and 4?",
      answer: "$3.5$",
      reteach: "Add them and halve: $7 \\div 2 = 3.5$.",
    },
    {
      prompt: "Write 2.7 with two decimal places.",
      answer: "$2.70$",
      reteach: "A zero on the end doesn't change it: 2.7 = 2.70.",
    },
  ],
  problem: {
    title: "Mia and Theo",
    context:
      "A googol is 1 followed by 100 zeros. Mia says nothing is bigger. Theo says a googol + 1 is.",
    find: "Who is right.",
    steps: [
      { step: "Take any whole number", result: "a googol, $10^{100}$" },
      { step: "Add 1", result: "$10^{100} + 1$" },
      { step: "That's bigger, and we can always do it again", result: "no biggest number" },
    ],
    answer: "Theo: there is no biggest number.",
  },
  nonExample: {
    text: "Find a whole number between 4 and 5.",
    why: "There isn't one: whole numbers have gaps. Decimals and fractions don't.",
  },
  hinge: {
    prompt: "How many numbers are there between 0.35 and 0.36?",
    options: [
      { text: "None", means: "Thinks the hundredths are next to each other with nothing between." },
      { text: "9", means: "Counted only 0.351 to 0.359." },
      { text: "Infinitely many", correct: true, means: "Add a decimal place, again and again." },
    ],
  },
  faded: [
    {
      problem: "Find a number between 2.71 and 2.72.",
      steps: [
        { step: "Same number of decimal places", result: "2.710 and 2.720" },
        { step: "A number between", result: "2.715" },
      ],
      answer: "2.715",
    },
    {
      problem: "Find a number between 0.4 and 0.41.",
      steps: [
        { step: "Same number of decimal places", result: "0.400 and 0.410" },
        { step: "A number between", result: "0.405" },
      ],
      answer: "0.405",
    },
    {
      problem: "Find a number between 0.999 and 1.",
      steps: [
        { step: "Same number of decimal places", result: "0.9990 and 1.0000" },
        { step: "A number between", result: "0.9995" },
      ],
      answer: "0.9995",
    },
  ],
  youDo: {
    problem: "Find a number between 2.3 and 2.31.",
    steps: [
      { step: "Write both with two decimal places", result: "2.30 and 2.31" },
      { step: "Add a digit to fit one between", result: "2.300 and 2.310" },
      { step: "A number between", result: "2.305" },
    ],
    answer: "2.305, and many more",
  },
  change: [
    {
      prompt: "A number between 3 and 4?",
      answer: "Such as 3.5",
      vary: (r) => {
        const n = r.int(1, 30);
        return { prompt: `A number between ${n} and ${n + 1}?`, answer: `Such as ${n}.5` };
      },
    },
    {
      prompt: "A number between 3.5 and 3.6?",
      changed: "A tenth apart.",
      answer: "Such as 3.55",
      vary: (r) => {
        const n = r.int(1, 20);
        const d = r.int(1, 8);
        return {
          prompt: `A number between ${n}.${d} and ${n}.${d + 1}?`,
          answer: `Such as ${n}.${d}5`,
        };
      },
    },
    {
      prompt: "A number between 3.55 and 3.56?",
      changed: "A hundredth apart.",
      answer: "Such as 3.555",
      vary: (r) => {
        const n = r.int(1, 20);
        const [d, e] = [r.int(1, 9), r.int(1, 8)];
        return {
          prompt: `A number between ${n}.${d}${e} and ${n}.${d}${e + 1}?`,
          answer: `Such as ${n}.${d}${e}5`,
        };
      },
    },
    {
      prompt: "A number between −1 and −1.1?",
      changed: "Below zero.",
      answer: "Such as −1.05",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `A number between −${n} and −${n}.1?`, answer: `Such as −${n}.05` };
      },
    },
    {
      prompt: "A fraction between $\\frac13$ and $\\frac23$?",
      changed: "Fractions.",
      answer: "Such as $\\frac12$",
      vary: (r) => {
        const n = r.int(3, 9);
        const a = r.int(1, n - 2);
        return {
          prompt: `A fraction between $${fr(a, n)}$ and $${fr(a + 1, n)}$?`,
          answer: `Such as $${fr(2 * a + 1, 2 * n)}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "What is the biggest whole number?", answer: "There isn't one" },
    { prompt: "What is the smallest positive number?", answer: "There isn't one: halve it again" },
    { prompt: "Is a googol + 1 bigger than a googol?", answer: "Yes" },
    {
      prompt: "How many fractions are between 0 and 1?",
      answer: "Infinitely many",
      vary: (r) => {
        const n = r.int(1, 20);
        return {
          prompt: `How many fractions are between ${n} and ${n + 1}?`,
          answer: "Infinitely many",
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Two runners finish in 10.47 s and 10.48 s. Could a third finish between them?",
      steps: [
        { step: "Add a decimal place", result: "10.470 and 10.480" },
        { step: "A time between", result: "10.475 s" },
      ],
      answer: "Yes, such as 10.475 s",
    },
    {
      problem: "A ruler shows 4.5 cm and 4.6 cm. Can a length be between the marks?",
      steps: [
        { step: "Add a decimal place", result: "4.50 and 4.60" },
        { step: "A length between", result: "4.55 cm" },
      ],
      answer: "Yes: infinitely many",
    },
  ],
  exit: [
    { prompt: "How many whole numbers are there?", answer: "Infinitely many" },
    { prompt: "Give a number between 4.8 and 4.9.", answer: "Such as 4.85" },
    {
      prompt: "Two jumps are 5.62 m and 5.63 m. Give a length between them.",
      answer: "Such as 5.625 m",
    },
  ],
};

export const y8StandardFormPlans: TeachPlan[] = [write, compare, forEver];

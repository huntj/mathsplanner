// Teacher plans for Year 9, Standard form and indices: multiplying and adding in standard form,
// multiplying and dividing powers, a power of a power, and the laws together. See teach-plan.ts
// for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range, reject, draw, VARS, sform, pow } from "./vary.ts";

const multiplyStandardForm: TeachPlan = {
  lesson: "y9-indices/multiply-standard-form",
  preflight: [
    {
      prompt: "What is $10 \\times 1000$?",
      answer: "$10\\,000$",
      reteach: "Count the zeros: one and three make four zeros.",
    },
    {
      prompt: "Write 4000 in standard form.",
      answer: "$4 \\times 10^3$",
      reteach: "A from 1 to 10 is 4; the digits move 3 places.",
    },
    {
      prompt: "Simplify $10^3 \\times 10^6$.",
      answer: "$10^9$",
      reteach: "Multiplying powers of 10: add the powers, 3 + 6.",
    },
  ],
  problem: {
    title: "A light year",
    context:
      "Light travels $3 \\times 10^8$ m every second. A year is about $3.2 \\times 10^7$ seconds.",
    find: "How far light goes in a year.",
    steps: [
      { step: "Multiply the numbers", result: "$3 \\times 3.2 = 9.6$" },
      { step: "Add the powers", result: "$10^{8 + 7} = 10^{15}$" },
      { step: "Is the number from 1 to 10?", result: "yes: $9.6 \\times 10^{15}$" },
    ],
    answer: "$9.6 \\times 10^{15}$ m",
  },
  nonExample: {
    text: "$(3 \\times 10^8) + (3.2 \\times 10^7)$",
    why: "That's adding: the powers must match first. Adding powers is only for multiplying.",
  },
  hinge: {
    prompt: "$(5 \\times 10^4) \\times (6 \\times 10^2)$ in standard form is…",
    options: [
      { text: "$30 \\times 10^6$", means: "Not adjusted: 30 isn't from 1 to 10." },
      { text: "$3 \\times 10^5$", means: "Adjusted the wrong way." },
      { text: "$3 \\times 10^7$", correct: true, means: "$30 = 3 \\times 10$: one more 10." },
      { text: "$30 \\times 10^8$", means: "Multiplied the powers." },
    ],
  },
  faded: [
    {
      problem: "Work out $(2 \\times 10^3) \\times (3 \\times 10^4)$.",
      steps: [
        { step: "Numbers and powers", result: "6 and $10^7$" },
        { step: "Check", result: "$6 \\times 10^7$" },
      ],
      answer: "$6 \\times 10^7$",
    },
    {
      problem: "Work out $(8 \\times 10^7) \\div (4 \\times 10^2)$.",
      steps: [
        { step: "Divide the numbers; take away the powers", result: "2 and $10^5$" },
        { step: "Check", result: "$2 \\times 10^5$" },
      ],
      answer: "$2 \\times 10^5$",
    },
    {
      problem: "Work out $(4 \\times 10^3) \\times (5 \\times 10^6)$.",
      steps: [
        { step: "Multiply the numbers", result: "20" },
        { step: "Add the powers", result: "$10^9$" },
        { step: "Adjust: 20 is $2 \\times 10$", result: "$2 \\times 10^{10}$" },
      ],
      answer: "$2 \\times 10^{10}$",
    },
  ],
  youDo: {
    problem: "Work out $(6 \\times 10^5) \\times (4 \\times 10^3)$.",
    steps: [
      { step: "Multiply the numbers", result: "24" },
      { step: "Add the powers", result: "$10^8$" },
      { step: "Adjust to 1 to 10", result: "$2.4 \\times 10^9$" },
    ],
    answer: "$2.4 \\times 10^9$",
  },
  change: [
    {
      prompt: "$(2 \\times 10^3) \\times (3 \\times 10^4)$",
      answer: "$6 \\times 10^7$",
      vary: (r) => {
        const [a, b] = [r.pick([1.5, 2, 2.5, 3, 4]), r.pick([2, 3, 4])];
        if (a * b >= 10) reject();
        const [p, q] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$(${ln(a)} \\times 10^{${p}}) \\times (${b} \\times 10^{${q}})$`,
          answer: `$${sform(a * b, p + q)}$`,
        };
      },
    },
    {
      prompt: "$(2 \\times 10^3) \\times (3 \\times 10^{-4})$",
      changed: "A negative power.",
      answer: "$6 \\times 10^{-1}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 4), r.int(2, 4)];
        if (a * b >= 10) reject();
        const [p, q] = [r.int(2, 9), r.int(-9, -2)];
        if (p + q === 0) reject();
        return {
          prompt: `$(${a} \\times 10^{${p}}) \\times (${b} \\times 10^{${q}})$`,
          answer: `$${sform(a * b, p + q)}$`,
        };
      },
    },
    {
      prompt: "$(2 \\times 10^3) \\times (6 \\times 10^4)$",
      changed: "The numbers make 12.",
      answer: "$1.2 \\times 10^8$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        if (a * b < 10) reject();
        const [p, q] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$(${a} \\times 10^{${p}}) \\times (${b} \\times 10^{${q}})$`,
          answer: `$${sform(a * b, p + q)}$`,
        };
      },
    },
    {
      prompt: "$(6 \\times 10^7) \\div (3 \\times 10^4)$",
      changed: "Dividing.",
      answer: "$2 \\times 10^3$",
      vary: (r) => {
        const [b, c] = [r.int(2, 4), r.int(2, 4)];
        if (b * c >= 10) reject();
        const q = r.int(2, 7);
        const p = r.int(q + 1, 12);
        return {
          prompt: `$(${b * c} \\times 10^{${p}}) \\div (${b} \\times 10^{${q}})$`,
          answer: `$${sform(c, p - q)}$`,
        };
      },
    },
    {
      prompt: "$(3 \\times 10^7) \\div (6 \\times 10^4)$",
      changed: "The number is less than 1.",
      answer: "$5 \\times 10^2$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && (x * 1000) % y === 0);
        const q = r.int(2, 7);
        const p = r.int(q + 2, 12);
        return {
          prompt: `$(${a} \\times 10^{${p}}) \\div (${b} \\times 10^{${q}})$`,
          answer: `$${sform(a / b, p - q)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$(2 \\times 10^5) \\times (\\square \\times 10^3) = 8 \\times 10^8$. Find □.",
      answer: "4",
      vary: (r) => {
        const [a, b] = [r.int(2, 4), r.int(2, 4)];
        if (a * b >= 10) reject();
        const [p, q] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$(${a} \\times 10^{${p}}) \\times (\\square \\times 10^{${q}}) = ${a * b} \\times 10^{${p + q}}$. Find □.`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt:
        "$(3 \\times 10^{\\square}) \\times (2 \\times 10^4) = 6 \\times 10^9$. Find the power.",
      answer: "5",
      vary: (r) => {
        const [a, b] = [r.int(2, 4), r.int(2, 4)];
        if (a * b >= 10) reject();
        const [p, q] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$(${a} \\times 10^{\\square}) \\times (${b} \\times 10^{${q}}) = ${a * b} \\times 10^{${p + q}}$. Find the power.`,
          answer: `${p}`,
        };
      },
    },
    {
      prompt: "What times $4 \\times 10^2$ gives $8 \\times 10^6$?",
      answer: "$2 \\times 10^4$",
      vary: (r) => {
        const [a, b] = [r.int(2, 4), r.int(2, 4)];
        if (a * b >= 10) reject();
        const [p, q] = [r.int(2, 6), r.int(2, 6)];
        return {
          prompt: `What times $${b} \\times 10^{${q}}$ gives $${a * b} \\times 10^{${p + q}}$?`,
          answer: `$${a} \\times 10^{${p}}$`,
        };
      },
    },
    {
      prompt: "Is $(5 \\times 10^3)^2$ equal to $2.5 \\times 10^7$?",
      answer: "Yes",
      vary: (r) => {
        const [a, p] = [r.int(2, 9), r.int(2, 6)];
        const right = sform(a * a, 2 * p);
        const wrong = sform(a * a, 2 * p + r.pick([-1, 1]));
        const yes = r.bool();
        return {
          prompt: `Is $(${a} \\times 10^{${p}})^2$ equal to $${yes ? right : wrong}$?`,
          answer: yes ? "Yes" : `No: it's $${right}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A hard drive holds $5 \\times 10^{11}$ bytes. A photo is $4 \\times 10^6$ bytes. How many photos fit?",
      steps: [
        { step: "Divide", result: "$1.25 \\times 10^5$" },
        { step: "As a number", result: "125 000" },
      ],
      answer: "$1.25 \\times 10^5$ photos",
    },
    {
      problem:
        "A cell is $2 \\times 10^{-5}$ m wide. How wide are $3 \\times 10^4$ cells in a row?",
      steps: [
        { step: "Multiply the numbers", result: "6" },
        { step: "Add the powers", result: "$10^{-1}$: 0.6 m" },
      ],
      answer: "$6 \\times 10^{-1}$ m",
    },
  ],
  exit: [
    { prompt: "$(3 \\times 10^5) \\times (2 \\times 10^4)$", answer: "$6 \\times 10^9$" },
    {
      prompt:
        "$(4 \\times 10^{\\square}) \\times (2 \\times 10^3) = 8 \\times 10^7$. Find the power.",
      answer: "4",
    },
    {
      prompt:
        "Earth is $1.5 \\times 10^8$ km from the Sun. A probe goes $5 \\times 10^5$ km a day. How many days?",
      answer: "300",
    },
  ],
};

const addStandardForm: TeachPlan = {
  lesson: "y9-indices/add-standard-form",
  preflight: [
    {
      prompt: "Write $3.5 \\times 10^4$ as an ordinary number.",
      answer: "35 000",
      reteach: "Move the digits 4 places: 35 000.",
    },
    {
      prompt: "Write $3 \\times 10^4$ with $10^5$.",
      answer: "$0.3 \\times 10^5$",
      reteach: "One more power of 10, so the number is 10 times smaller.",
    },
    {
      prompt: "Work out $6.2 + 0.3$.",
      answer: "$6.5$",
      reteach: "Line up the points: 2 tenths and 3 tenths make 5.",
    },
  ],
  problem: {
    title: "A growing world",
    context:
      "The world has about $8.1 \\times 10^9$ people. In a year, it grows by about $7 \\times 10^7$.",
    find: "How many people there will be.",
    steps: [
      {
        step: "Rewrite the smaller one with the bigger power",
        result: "$7 \\times 10^7 = 0.07 \\times 10^9$",
      },
      { step: "Add the numbers in front", result: "$8.1 + 0.07 = 8.17$" },
      { step: "Check it's in standard form", result: "$8.17 \\times 10^9$" },
    ],
    answer: "$8.17 \\times 10^9$ people",
  },
  nonExample: {
    text: "$(8.1 \\times 10^9) \\times (7 \\times 10^7)$",
    why: "That's multiplying: multiply the numbers and add the powers. No matching needed.",
  },
  hinge: {
    prompt: "$(8 \\times 10^6) - (5 \\times 10^5)$ is…",
    options: [
      { text: "$3 \\times 10^6$", means: "Matched the power but took away the old 5." },
      { text: "$3 \\times 10^1$", means: "Took away the powers too." },
      { text: "$7.5 \\times 10^6$", correct: true, means: "$8 - 0.5 = 7.5$." },
    ],
  },
  faded: [
    {
      problem: "$(6.2 \\times 10^5) + (3 \\times 10^4)$",
      steps: [
        { step: "Match the powers", result: "$0.3 \\times 10^5$" },
        { step: "Add", result: "$6.5 \\times 10^5$" },
      ],
      answer: "$6.5 \\times 10^5$",
    },
    {
      problem: "$(9 \\times 10^3) - (4 \\times 10^2)$",
      steps: [
        { step: "Match the powers", result: "$0.4 \\times 10^3$" },
        { step: "Take away", result: "$8.6 \\times 10^3$" },
      ],
      answer: "$8.6 \\times 10^3$",
    },
    {
      problem: "$(7 \\times 10^4) + (5 \\times 10^4)$",
      steps: [
        { step: "Powers already match", result: "add the numbers" },
        { step: "Add", result: "$12 \\times 10^4$" },
        { step: "Adjust", result: "$1.2 \\times 10^5$" },
      ],
      answer: "$1.2 \\times 10^5$",
    },
  ],
  youDo: {
    problem: "$(5 \\times 10^5) + (3 \\times 10^4)$",
    steps: [
      { step: "Rewrite the smaller one with the bigger power", result: "$0.3 \\times 10^5$" },
      { step: "Add the numbers in front", result: "5.3" },
      { step: "Check it's in standard form", result: "$5.3 \\times 10^5$" },
    ],
    answer: "$5.3 \\times 10^5$",
  },
  change: [
    {
      prompt: "$(4 \\times 10^5) + (3 \\times 10^5)$",
      answer: "$7 \\times 10^5$",
      vary: (r) => {
        const [a, b] = [r.int(1, 8), r.int(1, 8)];
        if (a + b >= 10) reject();
        const p = r.int(2, 9);
        return {
          prompt: `$(${a} \\times 10^{${p}}) + (${b} \\times 10^{${p}})$`,
          answer: `$${sform(a + b, p)}$`,
        };
      },
    },
    {
      prompt: "$(4 \\times 10^5) + (3 \\times 10^4)$",
      changed: "A smaller second power.",
      answer: "$4.3 \\times 10^5$",
      vary: (r) => {
        const [a, b, p] = [r.int(1, 9), r.int(1, 9), r.int(3, 9)];
        return {
          prompt: `$(${a} \\times 10^{${p}}) + (${b} \\times 10^{${p - 1}})$`,
          answer: `$${sform(a * 10 + b, p - 1)}$`,
        };
      },
    },
    {
      prompt: "$(4 \\times 10^5) + (3 \\times 10^3)$",
      changed: "Smaller again.",
      answer: "$4.03 \\times 10^5$",
      vary: (r) => {
        const [a, b, p] = [r.int(1, 9), r.int(1, 9), r.int(3, 9)];
        return {
          prompt: `$(${a} \\times 10^{${p}}) + (${b} \\times 10^{${p - 2}})$`,
          answer: `$${sform(a * 100 + b, p - 2)}$`,
        };
      },
    },
    {
      prompt: "$(4 \\times 10^5) - (3 \\times 10^4)$",
      changed: "Take away.",
      answer: "$3.7 \\times 10^5$",
      vary: (r) => {
        const [a, b, p] = [r.int(2, 9), r.int(1, 9), r.int(3, 9)];
        return {
          prompt: `$(${a} \\times 10^{${p}}) - (${b} \\times 10^{${p - 1}})$`,
          answer: `$${sform(a * 10 - b, p - 1)}$`,
        };
      },
    },
    {
      prompt: "$(8 \\times 10^5) + (3 \\times 10^5)$",
      changed: "The total passes 10.",
      answer: "$1.1 \\times 10^6$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        if (a + b < 10) reject();
        const p = r.int(2, 9);
        return {
          prompt: `$(${a} \\times 10^{${p}}) + (${b} \\times 10^{${p}})$`,
          answer: `$${sform(a + b, p)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$(4 \\times 10^5) + \\square = 4.3 \\times 10^5$. What is □?",
      answer: "$3 \\times 10^4$",
      vary: (r) => {
        const [a, b, p] = [r.int(1, 9), r.int(1, 9), r.int(3, 9)];
        return {
          prompt: `$(${a} \\times 10^{${p}}) + \\square = ${sform(a * 10 + b, p - 1)}$. What is □?`,
          answer: `$${b} \\times 10^{${p - 1}}$`,
        };
      },
    },
    {
      prompt: "$\\square - (2 \\times 10^3) = 5 \\times 10^3$. What is □?",
      answer: "$7 \\times 10^3$",
      vary: (r) => {
        const [a, b] = [r.int(1, 8), r.int(1, 8)];
        if (a + b >= 10) reject();
        const p = r.int(2, 9);
        return {
          prompt: `$\\square - (${a} \\times 10^{${p}}) = ${b} \\times 10^{${p}}$. What is □?`,
          answer: `$${a + b} \\times 10^{${p}}$`,
        };
      },
    },
    {
      prompt: "Why can't you add the powers when adding?",
      answer: "Adding powers multiplies; here we add amounts",
    },
    {
      prompt: "Write $(2 \\times 10^4) + (3 \\times 10^2)$ as an ordinary number.",
      answer: "20 300",
      vary: (r) => {
        const [a, b, p] = [r.int(1, 9), r.int(1, 9), r.int(3, 6)];
        const q = r.int(1, p - 1);
        return {
          prompt: `Write $(${a} \\times 10^{${p}}) + (${b} \\times 10^{${q}})$ as an ordinary number.`,
          answer: tn(a * 10 ** p + b * 10 ** q),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A country has $6.7 \\times 10^7$ people; $4 \\times 10^5$ move in. How many now?",
      steps: [
        { step: "Match", result: "$0.04 \\times 10^7$" },
        { step: "Add", result: "$6.74 \\times 10^7$" },
      ],
      answer: "$6.74 \\times 10^7$",
    },
    {
      problem: "A tank holds $5 \\times 10^4$ litres; $6 \\times 10^3$ leak out. How much is left?",
      steps: [
        { step: "Match", result: "$0.6 \\times 10^4$" },
        { step: "Take away", result: "$4.4 \\times 10^4$" },
      ],
      answer: "$4.4 \\times 10^4$ litres",
    },
  ],
  exit: [
    { prompt: "$(3 \\times 10^4) + (5 \\times 10^4)$", answer: "$8 \\times 10^4$" },
    {
      prompt: "$(9 \\times 10^3) - \\square = 8.6 \\times 10^3$. What is □?",
      answer: "$4 \\times 10^2$",
    },
    {
      prompt:
        "A stadium had $5.2 \\times 10^4$ fans; $3 \\times 10^3$ left early. How many stayed?",
      answer: "$4.9 \\times 10^4$",
    },
  ],
};

const multiplyPowers: TeachPlan = {
  lesson: "y9-indices/multiply-powers",
  preflight: [
    {
      prompt: "What is $2^3$?",
      answer: "8",
      reteach: "Three 2s multiplied: $2 \\times 2 \\times 2$.",
    },
    {
      prompt: "Write $5 \\times 5 \\times 5 \\times 5$ as a power.",
      answer: "$5^4$",
      reteach: "Four 5s multiplied: the power counts them.",
    },
    {
      prompt: "Write $x^3$ in full.",
      answer: "$x \\times x \\times x$",
      reteach: "The power counts how many x's are multiplied.",
    },
  ],
  problem: {
    title: "How big is a megabyte?",
    context: "A kilobyte is $2^{10}$ bytes. A megabyte is $2^{10}$ kilobytes.",
    find: "How many bytes are in a megabyte.",
    steps: [
      { step: "Check the bases are the same", result: "both 2" },
      { step: "Multiplying: add the powers", result: "$2^{10} \\times 2^{10} = 2^{20}$" },
    ],
    answer: "$2^{20}$ bytes (1 048 576)",
  },
  nonExample: {
    text: "$3^5 \\times 2^2$",
    why: "The bases differ, so the powers can't be added: it isn't one power.",
  },
  hinge: {
    prompt: "$3^5 \\times 3^2$ is…",
    options: [
      { text: "$9^7$", means: "Multiplied the bases too." },
      { text: "$3^{10}$", means: "Multiplied the powers." },
      { text: "$3^7$", correct: true, means: "Same base: add the powers." },
    ],
  },
  faded: [
    {
      problem: "Simplify $7^4 \\times 7^5$.",
      steps: [
        { step: "Same base", result: "7" },
        { step: "Add the powers", result: "$7^9$" },
      ],
      answer: "$7^9$",
    },
    {
      problem: "Simplify $\\frac{x^{10}}{x^4}$.",
      steps: [
        { step: "Same base", result: "x" },
        { step: "Take away the powers", result: "$x^6$" },
      ],
      answer: "$x^6$",
    },
    {
      problem: "Simplify $\\frac{x^5 \\times x^4}{x^3}$.",
      steps: [
        { step: "Multiply on top", result: "$x^9$" },
        { step: "Divide", result: "$x^{9 - 3}$" },
        { step: "Simplify", result: "$x^6$" },
      ],
      answer: "$x^6$",
    },
  ],
  youDo: {
    problem: "Simplify $\\frac{a^3 \\times a^6}{a^5}$.",
    steps: [
      { step: "Check the bases are the same", result: "all a" },
      { step: "Multiplying: add the powers", result: "$a^9$" },
      { step: "Dividing: take them away", result: "$a^4$" },
    ],
    answer: "$a^4$",
  },
  change: [
    {
      prompt: "$3^5 \\times 3^2$",
      answer: "$3^7$",
      vary: (r) => {
        const [b, m, n] = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
        return { prompt: `$${b}^{${m}} \\times ${b}^{${n}}$`, answer: `$${b}^{${m + n}}$` };
      },
    },
    {
      prompt: "$3^5 \\div 3^2$",
      changed: "Divide.",
      answer: "$3^3$",
      vary: (r) => {
        const [b, n] = [r.int(2, 9), r.int(2, 8)];
        const m = r.int(n + 2, 12);
        return { prompt: `$${b}^{${m}} \\div ${b}^{${n}}$`, answer: `$${b}^{${m - n}}$` };
      },
    },
    {
      prompt: "$3^5 \\times 3^{-2}$",
      changed: "A negative power.",
      answer: "$3^3$",
      vary: (r) => {
        const [b, n] = [r.int(2, 9), r.int(2, 8)];
        const m = r.int(n + 2, 12);
        return { prompt: `$${b}^{${m}} \\times ${b}^{-${n}}$`, answer: `$${b}^{${m - n}}$` };
      },
    },
    {
      prompt: "$3^5 \\div 3^5$",
      changed: "The same power.",
      answer: "$3^0 = 1$",
      vary: (r) => {
        const [b, m] = [r.int(2, 9), r.int(2, 12)];
        return { prompt: `$${b}^{${m}} \\div ${b}^{${m}}$`, answer: `$${b}^0 = 1$` };
      },
    },
    {
      prompt: "$3^5 \\times 2^2$",
      changed: "A different base.",
      answer: "It can't be one power",
      vary: (r) => {
        const [b, c] = draw(r, [2, 3, 5, 6, 7, 10], 2);
        const [m, n] = draw(r, range(2, 9), 2);
        return { prompt: `$${b}^{${m}} \\times ${c}^{${n}}$`, answer: "It can't be one power" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$5^{\\square} \\times 5^3 = 5^{10}$. Find □.",
      answer: "7",
      vary: (r) => {
        const [b, m, n] = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$${b}^{\\square} \\times ${b}^{${n}} = ${b}^{${m + n}}$. Find □.`,
          answer: `${m}`,
        };
      },
    },
    {
      prompt: "$\\frac{x^{\\square}}{x^2} = x^5$. Find □.",
      answer: "7",
      vary: (r) => {
        const [v, m, n] = [r.pick(VARS), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$\\frac{${v}^{\\square}}{${v}^{${n}}} = ${v}^{${m}}$. Find □.`,
          answer: `${m + n}`,
        };
      },
    },
    {
      prompt: "$2^4 \\times 2^n = 2^{12}$. Find n.",
      answer: "8",
      vary: (r) => {
        const [b, m, n] = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$${b}^{${m}} \\times ${b}^n = ${b}^{${m + n}}$. Find n.`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "Is $2^3 \\times 2^3 = 4^6$?",
      answer: "No: it's $2^6$",
      vary: (r) => {
        const [b, m, n] = [r.int(2, 6), r.int(2, 6), r.int(2, 6)];
        return {
          prompt: `Is $${b}^{${m}} \\times ${b}^{${n}} = ${b * b}^{${m + n}}$?`,
          answer: `No: it's $${b}^{${m + n}}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A gigabyte is $2^{30}$ bytes; a megabyte is $2^{20}$. How many megabytes in a gigabyte?",
      steps: [
        { step: "Divide: take away", result: "$2^{30 - 20} = 2^{10}$" },
        { step: "As a number", result: "1024" },
      ],
      answer: "$2^{10} = 1024$",
    },
    {
      problem: "Bacteria double each hour, from $2^5$. How many after another 4 hours?",
      steps: [
        { step: "Four more doublings", result: "$2^5 \\times 2^4$" },
        { step: "Add the powers", result: "$2^9 = 512$" },
      ],
      answer: "$2^9 = 512$",
    },
  ],
  exit: [
    { prompt: "$7^4 \\times 7^5$", answer: "$7^9$" },
    { prompt: "$\\frac{x^{\\square}}{x^4} = x^6$. Find □.", answer: "10" },
    {
      prompt:
        "A terabyte is $2^{40}$ bytes; a gigabyte $2^{30}$. How many gigabytes in a terabyte?",
      answer: "$2^{10} = 1024$",
    },
  ],
};

const powerOfAPower: TeachPlan = {
  lesson: "y9-indices/power-of-a-power",
  preflight: [
    {
      prompt: "$2^4 \\times 2^3$",
      answer: "$2^7$",
      reteach: "Multiplying the same base: add the powers.",
    },
    {
      prompt: "A square has sides of 6 cm. Its area?",
      answer: "36 cm²",
      reteach: "Side times side: $6^2 = 6 \\times 6$.",
    },
    { prompt: "What is $3^2$?", answer: "9", reteach: "3 times itself: $3 \\times 3$." },
  ],
  problem: {
    title: "Pixels in a photo",
    context:
      "A square photo is $2^5$ pixels wide and $2^5$ pixels tall, so it has $(2^5)^2$ pixels.",
    find: "That number as one power of 2.",
    steps: [
      { step: "Write it out", result: "$2^5 \\times 2^5$" },
      { step: "Multiply the powers", result: "$2^{5 \\times 2} = 2^{10}$" },
    ],
    answer: "$2^{10}$ (1024 pixels)",
  },
  nonExample: {
    text: "$2^5 \\times 2^2$",
    why: "Two powers multiplied: add them, $2^7$. Multiply the powers only for a power of a power.",
  },
  hinge: {
    prompt: "$(4y^3)^2$ is…",
    options: [
      { text: "$4y^6$", means: "Didn't square the 4." },
      { text: "$16y^6$", correct: true, means: "$4^2 = 16$ and $y^{3 \\times 2}$." },
      { text: "$8y^5$", means: "Doubled the 4 and added the powers." },
      { text: "$16y^5$", means: "Added the powers." },
    ],
  },
  faded: [
    {
      problem: "Simplify $(x^4)^3$.",
      steps: [
        { step: "Multiply the powers", result: "$4 \\times 3 = 12$" },
        { step: "So", result: "$x^{12}$" },
      ],
      answer: "$x^{12}$",
    },
    {
      problem: "Simplify $(3a^2)^2$.",
      steps: [
        { step: "The number, squared", result: "9" },
        { step: "The letter's powers multiplied", result: "$9a^4$" },
      ],
      answer: "$9a^4$",
    },
    {
      problem: "Simplify $(3y^4)^2$.",
      steps: [
        { step: "Write it out", result: "$3y^4 \\times 3y^4$" },
        { step: "Numbers", result: "$3 \\times 3 = 9$" },
        { step: "Letters", result: "$y^8$" },
      ],
      answer: "$9y^8$",
    },
  ],
  youDo: {
    problem: "Simplify $(2x^5)^3$.",
    steps: [
      { step: "Multiply the powers of each letter", result: "$x^{15}$" },
      { step: "Raise the number to the power too", result: "$2^3 = 8$" },
      { step: "Together", result: "$8x^{15}$" },
    ],
    answer: "$8x^{15}$",
  },
  change: [
    {
      prompt: "$(4y^3)^2$",
      answer: "$16y^6$",
      vary: (r) => {
        const [k, p, v] = [r.int(2, 9), r.int(2, 6), r.pick(VARS)];
        return { prompt: `$(${k}${v}^{${p}})^2$`, answer: `$${k * k}${v}^{${2 * p}}$` };
      },
    },
    {
      prompt: "$(4y^3)^3$",
      changed: "Cubed.",
      answer: "$64y^9$",
      vary: (r) => {
        const [k, p, v] = [r.int(2, 5), r.int(2, 5), r.pick(VARS)];
        return { prompt: `$(${k}${v}^{${p}})^3$`, answer: `$${k ** 3}${v}^{${3 * p}}$` };
      },
    },
    {
      prompt: "$(4y)^2$",
      changed: "No power on y.",
      answer: "$16y^2$",
      vary: (r) => {
        const [k, n, v] = [r.int(2, 9), r.pick([2, 3]), r.pick(VARS)];
        if (n === 3 && k > 5) reject();
        return { prompt: `$(${k}${v})^${n}$`, answer: `$${k ** n}${v}^${n}$` };
      },
    },
    {
      prompt: "$4(y^3)^2$",
      changed: "The 4 is outside.",
      answer: "$4y^6$",
      vary: (r) => {
        const [k, p, n, v] = [r.int(2, 9), r.int(2, 6), r.int(2, 4), r.pick(VARS)];
        return { prompt: `$${k}(${v}^{${p}})^${n}$`, answer: `$${k}${v}^{${p * n}}$` };
      },
    },
    {
      prompt: "$(y^3)^0$",
      changed: "Power 0.",
      answer: "1",
      vary: (r) => {
        const [p, v] = [r.int(2, 9), r.pick(VARS)];
        return { prompt: `$(${v}^{${p}})^0$`, answer: "1" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$(2^3)^2 = 2^n$. Find n.",
      answer: "6",
      vary: (r) => {
        const [b, p, q] = [r.int(2, 9), r.int(2, 6), r.int(2, 6)];
        return { prompt: `$(${b}^{${p}})^{${q}} = ${b}^n$. Find n.`, answer: `${p * q}` };
      },
    },
    {
      prompt: "$(x^{\\square})^4 = x^{20}$. Find □.",
      answer: "5",
      vary: (r) => {
        const [v, p, q] = [r.pick(VARS), r.int(2, 9), r.int(2, 6)];
        return { prompt: `$(${v}^{\\square})^{${q}} = ${v}^{${p * q}}$. Find □.`, answer: `${p}` };
      },
    },
    {
      prompt: "$(\\square y^2)^2 = 25y^4$. Find □.",
      answer: "5",
      vary: (r) => {
        const [k, p, v] = [r.int(2, 12), r.int(2, 6), r.pick(VARS)];
        return {
          prompt: `$(\\square ${v}^{${p}})^2 = ${k * k}${v}^{${2 * p}}$. Find □.`,
          answer: `${k}`,
        };
      },
    },
    {
      prompt: "Write $8^2$ as a power of 2.",
      answer: "$2^6$",
      vary: (r) => {
        const [b, e] = r.pick([
          [2, 2],
          [2, 3],
          [2, 4],
          [3, 2],
          [3, 3],
          [5, 2],
          [10, 2],
        ] as const);
        const n = r.int(2, 5);
        return {
          prompt: `Write $${b ** e}^{${n}}$ as a power of ${b}.`,
          answer: `$${b}^{${e * n}}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A cube has edges of $x^2$ cm. Its volume?",
      steps: [
        { step: "Cube the edge", result: "$(x^2)^3$" },
        { step: "Multiply the powers", result: "$x^6$" },
      ],
      answer: "$x^6$ cm³",
    },
    {
      problem: "A square field has sides of $3k^2$ m. Its area?",
      steps: [
        { step: "Square the side", result: "$(3k^2)^2$" },
        { step: "Number and letter", result: "$9k^4$" },
      ],
      answer: "$9k^4$ m²",
    },
  ],
  exit: [
    { prompt: "$(x^4)^3$", answer: "$x^{12}$" },
    { prompt: "$(\\square a^3)^2 = 49a^6$. Find □.", answer: "7" },
    { prompt: "A cube has edges of $2y$ cm. Its volume?", answer: "$8y^3$ cm³" },
  ],
};

const simplify: TeachPlan = {
  lesson: "y9-indices/simplify",
  preflight: [
    {
      prompt: "$a^3 \\times a^4$",
      answer: "$a^7$",
      reteach: "Same base, multiplying: add the powers.",
    },
    {
      prompt: "What is $6 \\times 4 \\div 3$?",
      answer: "8",
      reteach: "Left to right: 24, then 8.",
    },
    {
      prompt: "$x^8 \\div x^3$",
      answer: "$x^5$",
      reteach: "Same base, dividing: take away the powers.",
    },
  ],
  problem: {
    title: "Designer tiles",
    context: "A designer's tile is $3x^2$ cm by $4x^5$ cm.",
    find: "Its area.",
    steps: [
      { step: "Multiply the numbers", result: "$3 \\times 4 = 12$" },
      { step: "Each letter by its law: add to multiply", result: "$x^{2 + 5} = x^7$" },
      { step: "Number first, then the letters", result: "$12x^7$" },
    ],
    answer: "$12x^7$ cm²",
  },
  nonExample: {
    text: "$3x^2 + 4x^5$",
    why: "That's adding unlike terms: it can't be simplified. The laws are for multiplying and dividing.",
  },
  hinge: {
    prompt: "$4x^3 \\times 3x^2$ is…",
    options: [
      { text: "$12x^6$", means: "Multiplied the powers." },
      { text: "$7x^5$", means: "Added the numbers." },
      { text: "$12x^5$", correct: true, means: "Multiply 4 and 3; add 3 and 2." },
    ],
  },
  faded: [
    {
      problem: "Simplify $4a^3 \\times 5a^2$.",
      steps: [
        { step: "Numbers, then letters", result: "20 and $a^5$" },
        { step: "Together", result: "$20a^5$" },
      ],
      answer: "$20a^5$",
    },
    {
      problem: "Simplify $\\frac{15x^9}{5x^3}$.",
      steps: [
        { step: "Numbers, then letters", result: "3 and $x^6$" },
        { step: "Together", result: "$3x^6$" },
      ],
      answer: "$3x^6$",
    },
    {
      problem: "Simplify $\\frac{6a^5 \\times 2a^3}{4a^2}$.",
      steps: [
        { step: "Numbers", result: "$\\frac{12}{4} = 3$" },
        { step: "Letters", result: "$a^{5 + 3 - 2} = a^6$" },
        { step: "Together", result: "$3a^6$" },
      ],
      answer: "$3a^6$",
    },
  ],
  youDo: {
    problem: "Simplify $(2x^3)^2 \\times x$.",
    steps: [
      { step: "Multiply or divide the numbers", result: "$2^2 = 4$" },
      { step: "Each letter by its law", result: "$x^6 \\times x = x^7$" },
      { step: "Number first, then the letters", result: "$4x^7$" },
    ],
    answer: "$4x^7$",
  },
  change: [
    {
      prompt: "$4x^3 \\times 3x^2$",
      answer: "$12x^5$",
      vary: (r) => {
        const [a, b, m, n, v] = [r.int(2, 9), r.int(2, 9), r.int(2, 6), r.int(1, 6), r.pick(VARS)];
        return {
          prompt: `$${a}${pow(v, m)} \\times ${b}${pow(v, n)}$`,
          answer: `$${a * b}${pow(v, m + n)}$`,
        };
      },
    },
    {
      prompt: "$\\frac{12x^3}{3x^2}$",
      changed: "Divide.",
      answer: "$4x$",
      vary: (r) => {
        const [b, k, n, v] = [r.int(2, 6), r.int(2, 9), r.int(1, 5), r.pick(VARS)];
        const m = r.int(n + 1, 9);
        return {
          prompt: `$\\frac{${b * k}${pow(v, m)}}{${b}${pow(v, n)}}$`,
          answer: `$${k}${pow(v, m - n)}$`,
        };
      },
    },
    {
      prompt: "$4x^3 \\times 3y^2$",
      changed: "Different letters.",
      answer: "$12x^3y^2$",
      vary: (r) => {
        const [u, w] = r.pick([
          ["a", "b"],
          ["m", "n"],
          ["p", "q"],
          ["x", "y"],
        ] as const);
        const [a, b, m, n] = [r.int(2, 9), r.int(2, 9), r.int(1, 6), r.int(1, 6)];
        return {
          prompt: `$${a}${pow(u, m)} \\times ${b}${pow(w, n)}$`,
          answer: `$${a * b}${pow(u, m)}${pow(w, n)}$`,
        };
      },
    },
    {
      prompt: "$(4x^3)^2$",
      changed: "A power of a power.",
      answer: "$16x^6$",
      vary: (r) => {
        const [k, p, v] = [r.int(2, 9), r.int(2, 6), r.pick(VARS)];
        return { prompt: `$(${k}${v}^{${p}})^2$`, answer: `$${k * k}${v}^{${2 * p}}$` };
      },
    },
    {
      prompt: "$4x^3 \\times 3x^2y$",
      changed: "A second letter on one term.",
      answer: "$12x^5y$",
      vary: (r) => {
        const [a, b, m, n] = [r.int(2, 9), r.int(2, 9), r.int(1, 6), r.int(1, 6)];
        return {
          prompt: `$${a}${pow("x", m)} \\times ${b}${pow("x", n)}y$`,
          answer: `$${a * b}${pow("x", m + n)}y$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square x^2 \\times 3x^4 = 15x^6$. Find □.",
      answer: "5",
      vary: (r) => {
        const [a, b, m, n] = [r.int(2, 9), r.int(2, 9), r.int(1, 6), r.int(1, 6)];
        return {
          prompt: `$\\square ${pow("x", m)} \\times ${b}${pow("x", n)} = ${a * b}${pow("x", m + n)}$. Find □.`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "$\\frac{20x^{\\square}}{4x^2} = 5x^3$. Find □.",
      answer: "5",
      vary: (r) => {
        const [b, k, n, d] = [r.int(2, 6), r.int(2, 9), r.int(1, 5), r.int(2, 6)];
        return {
          prompt: `$\\frac{${b * k}x^{\\square}}{${b}${pow("x", n)}} = ${k}${pow("x", d)}$. Find □.`,
          answer: `${n + d}`,
        };
      },
    },
    {
      prompt: "A rectangle's area is $12x^7$; one side is $2x^3$. The other?",
      answer: "$6x^4$",
      vary: (r) => {
        const [b, k, n, d] = [r.int(2, 6), r.int(2, 9), r.int(1, 5), r.int(1, 6)];
        return {
          prompt: `A rectangle's area is $${b * k}${pow("x", n + d)}$; one side is $${b}${pow("x", n)}$. The other?`,
          answer: `$${k}${pow("x", d)}$`,
        };
      },
    },
    {
      prompt: "$2x^a \\times 3x^b = 6x^8$. Give a and b.",
      answer: "Any pair adding to 8, such as 3 and 5",
      vary: (r) => {
        const [c, d, s] = [r.int(2, 5), r.int(2, 5), r.int(4, 12)];
        const k = r.int(1, s - 1);
        return {
          prompt: `$${c}x^a \\times ${d}x^b = ${c * d}x^{${s}}$. Give a and b.`,
          answer: `Any pair adding to ${s}, such as ${k} and ${s - k}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A box is $2x$ by $3x^2$ by $x^4$ cm. Its volume?",
      steps: [
        { step: "Numbers", result: "6" },
        { step: "Letters", result: "$x^{1 + 2 + 4} = x^7$" },
      ],
      answer: "$6x^7$ cm³",
    },
    {
      problem: "A rug's area is $18y^6$ m². It is $3y^2$ m wide. How long?",
      steps: [
        { step: "Divide the numbers", result: "6" },
        { step: "Take away the powers", result: "$y^4$" },
      ],
      answer: "$6y^4$ m",
    },
  ],
  exit: [
    { prompt: "$4a^3 \\times 5a^2$", answer: "$20a^5$" },
    { prompt: "$\\frac{\\square x^8}{2x^3} = 7x^5$. Find □.", answer: "14" },
    { prompt: "A tile is $5x^3$ by $2x^4$ cm. Its area?", answer: "$10x^7$ cm²" },
  ],
};

export const y9IndicesPlans: TeachPlan[] = [
  multiplyStandardForm,
  addStandardForm,
  multiplyPowers,
  powerOfAPower,
  simplify,
];

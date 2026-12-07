// Teacher plans for GCSE Foundation, Expressions 1: notation, the words of algebra, like terms,
// expanding and factorising. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { hcfOf, range, reject, draw, poly, pow } from "./vary.ts";

const notation: TeachPlan = {
  lesson: "gf-expressions-1/notation",
  preflight: [
    {
      prompt: "$3n$ means…",
      answer: "3 times $n$",
      reteach: "A number next to a letter means multiply.",
    },
    {
      prompt: "If $n = 4$, what is $3n$?",
      answer: "12",
      reteach: "Swap the letter for its value: $3 \\times 4$.",
    },
    {
      prompt: "How many pounds is 5p?",
      answer: "£0.05",
      reteach: "100p make £1, so 5p is five hundredths of a pound.",
    },
  ],
  problem: {
    title: "The phone bill",
    context: "A phone costs £12 a month, plus 5p a text.",
    find: "The cost in pounds of m months and t texts.",
    steps: [
      { step: "Each month", result: "$12 \\times m = 12m$" },
      { step: "Each text, in pounds", result: "$0.05 \\times t = 0.05t$" },
      { step: "Add them", result: "$12m + 0.05t$" },
    ],
    answer: "£$(12m + 0.05t)$",
  },
  nonExample: {
    text: "$12 + m + 5 + t$",
    why: "That adds the months and texts. Each month costs £12, so it's 12 times m.",
  },
  hinge: {
    prompt: "“Double x, then add 5, then square it” is…",
    options: [
      { text: "$2x + 5^2$", means: "Squared only the 5." },
      { text: "$(2x + 5)^2$", correct: true, means: "The whole thing is squared." },
      { text: "$2x^2 + 5$", means: "Squared before doubling." },
    ],
  },
  faded: [
    {
      problem: "Write “multiply x by 4, then subtract 3, then divide by 2”.",
      steps: [
        { step: "First two steps", result: "$4x - 3$" },
        { step: "Divide it all by 2", result: "$\\frac{4x - 3}{2}$" },
      ],
      answer: "$\\frac{4x - 3}{2}$",
    },
    {
      problem: "Write $m \\times m \\times 2$ in shorthand.",
      steps: [
        { step: "$m \\times m$", result: "$m^2$" },
        { step: "Number first", result: "$2m^2$" },
      ],
      answer: "$2m^2$",
    },
    {
      problem: "Write “add 3 to y, then multiply by 5”.",
      steps: [
        { step: "First", result: "$y + 3$" },
        { step: "All of it times 5", result: "bracket it" },
        { step: "Number first", result: "$5(y + 3)$" },
      ],
      answer: "$5(y + 3)$",
    },
  ],
  youDo: {
    problem: "Write “subtract 2 from n, then halve, then add 1”.",
    steps: [
      { step: "Write each step in order", result: "$n - 2$" },
      { step: "Halve the whole thing", result: "$\\frac{n - 2}{2}$" },
      { step: "Then add 1", result: "$\\frac{n - 2}{2} + 1$" },
    ],
    answer: "$\\frac{n - 2}{2} + 1$",
  },
  change: [
    {
      prompt: "“Double x, add 5, then square”",
      answer: "$(2x + 5)^2$",
      vary: (r) => {
        const [[w, k], c, v, add] = [
          r.pick([
            ["Double", 2],
            ["Treble", 3],
          ] as const),
          r.int(1, 9),
          r.pick(["x", "n", "y", "a"]),
          r.bool(),
        ];
        return {
          prompt: `“${w} ${v}, ${add ? "add" : "subtract"} ${c}, then square”`,
          answer: `$(${k}${v} ${add ? "+" : "-"} ${c})^2$`,
        };
      },
    },
    {
      prompt: "“Square x, double, then add 5”",
      changed: "Square first.",
      answer: "$2x^2 + 5$",
      vary: (r) => {
        const [[w, k], c, v, add] = [
          r.pick([
            ["double", 2],
            ["treble", 3],
            ["times by 4", 4],
          ] as const),
          r.int(1, 9),
          r.pick(["x", "n", "y", "a"]),
          r.bool(),
        ];
        return {
          prompt: `“Square ${v}, ${w}, then ${add ? "add" : "subtract"} ${c}”`,
          answer: `$${k}${v}^2 ${add ? "+" : "-"} ${c}$`,
        };
      },
    },
    {
      prompt: "“Double x, square, then add 5”",
      changed: "Square the double.",
      answer: "$(2x)^2 + 5$",
      vary: (r) => {
        const [[w, k], c, v, add] = [
          r.pick([
            ["Double", 2],
            ["Treble", 3],
          ] as const),
          r.int(1, 9),
          r.pick(["x", "n", "y", "a"]),
          r.bool(),
        ];
        return {
          prompt: `“${w} ${v}, square, then ${add ? "add" : "subtract"} ${c}”`,
          answer: `$(${k}${v})^2 ${add ? "+" : "-"} ${c}$`,
        };
      },
    },
    {
      prompt: "“Square x, add 5, then double”",
      changed: "Double last.",
      answer: "$2(x^2 + 5)$",
      vary: (r) => {
        const [[w, k], c, v, add] = [
          r.pick([
            ["double", 2],
            ["treble", 3],
          ] as const),
          r.int(1, 9),
          r.pick(["x", "n", "y", "a"]),
          r.bool(),
        ];
        return {
          prompt: `“Square ${v}, ${add ? "add" : "subtract"} ${c}, then ${w}”`,
          answer: `$${k}(${v}^2 ${add ? "+" : "-"} ${c})$`,
        };
      },
    },
    {
      prompt: "“Square x, add 5, then halve”",
      changed: "Halve.",
      answer: "$\\frac{x^2 + 5}{2}$",
      vary: (r) => {
        const [k, c, v, add] = [r.int(2, 5), r.int(1, 9), r.pick(["x", "n", "y", "a"]), r.bool()];
        const w = k === 2 ? "halve" : `divide by ${k}`;
        return {
          prompt: `“Square ${v}, ${add ? "add" : "subtract"} ${c}, then ${w}”`,
          answer: `$\\frac{${v}^2 ${add ? "+" : "-"} ${c}}{${k}}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$4ab$ means…",
      answer: "$4 \\times a \\times b$",
      vary: (r) => {
        const [k, [a, b]] = [
          r.int(2, 9),
          draw(r, ["a", "b", "c", "m", "n", "p", "x", "y"], 2, (s, t) => s < t),
        ];
        return { prompt: `$${k}${a}${b}$ means…`, answer: `$${k} \\times ${a} \\times ${b}$` };
      },
    },
    {
      prompt: "Say $\\frac{n + 6}{3}$ in words.",
      answer: "Add 6 to n, then divide by 3",
      vary: (r) => {
        const [c, k, v, add] = [r.int(1, 12), r.int(2, 9), r.pick(["n", "x", "y", "a"]), r.bool()];
        return {
          prompt: `Say $\\frac{${v} ${add ? "+" : "-"} ${c}}{${k}}$ in words.`,
          answer: add
            ? `Add ${c} to ${v}, then divide by ${k}`
            : `Subtract ${c} from ${v}, then divide by ${k}`,
        };
      },
    },
    {
      prompt: "$y \\div 4$ in shorthand?",
      answer: "$\\frac{y}{4}$",
      vary: (r) => {
        const [k, v] = [r.int(2, 12), r.pick(["y", "x", "n", "a", "m"])];
        return { prompt: `$${v} \\div ${k}$ in shorthand?`, answer: `$\\frac{${v}}{${k}}$` };
      },
    },
    {
      prompt: "Is $3n^2$ the same as $(3n)^2$?",
      answer: "No: $(3n)^2 = 9n^2$",
      vary: (r) => {
        const [k, v] = [r.int(2, 9), r.pick(["n", "x", "y", "a"])];
        return {
          prompt: `Is $${k}${v}^2$ the same as $(${k}${v})^2$?`,
          answer: `No: $(${k}${v})^2 = ${k * k}${v}^2$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "Cinema tickets cost £8 each and popcorn £3 a tub. Write the cost of a tickets and p tubs.",
      steps: [
        { step: "Tickets", result: "$8a$" },
        { step: "Add popcorn", result: "$8a + 3p$" },
      ],
      answer: "£$(8a + 3p)$",
    },
    {
      problem: "A pizza is cut into n equal slices and 3 friends share it. Slices each?",
      steps: [
        { step: "Share: divide", result: "$n \\div 3$" },
        { step: "Shorthand", result: "$\\frac{n}{3}$" },
      ],
      answer: "$\\frac{n}{3}$",
    },
  ],
  exit: [
    { prompt: "$4ab$ means…", answer: "$4 \\times a \\times b$" },
    { prompt: "“Subtract 2 from n, then halve”", answer: "$\\frac{n - 2}{2}$" },
    { prompt: "A taxi charges £3 plus £2 a mile. Cost for m miles?", answer: "£$(3 + 2m)$" },
  ],
};

const vocabulary: TeachPlan = {
  lesson: "gf-expressions-1/vocabulary",
  preflight: [
    {
      prompt: "Which has an equals sign: $3x + 2$ or $3x + 2 = 11$?",
      answer: "$3x + 2 = 11$",
      reteach: "Look for the = sign: only one of them has it.",
    },
    {
      prompt: "How many terms in $3x + 2$?",
      answer: "2",
      reteach: "Terms are split by + and − signs: $3x$ and 2.",
    },
    {
      prompt: "Expand $2(x + 1)$.",
      answer: "$2x + 2$",
      reteach: "Times each term inside by 2: $2x$ and 2.",
    },
  ],
  problem: {
    title: "The coder's notes",
    context: "A coder's notes say $3x + 2$, $3x + 2 = 11$, $A = lw$ and $2(x + 1) \\equiv 2x + 2$.",
    find: "Which is an expression, an equation, a formula and an identity.",
    steps: [
      { step: "No equals sign: an expression", result: "$3x + 2$" },
      { step: "True for one value: an equation", result: "$3x + 2 = 11$" },
      { step: "Links quantities: a formula", result: "$A = lw$" },
      { step: "True for every value, with ≡: an identity", result: "$2(x + 1) \\equiv 2x + 2$" },
    ],
    answer: "E, Q, F, I",
  },
  nonExample: {
    text: "$7 + 5 = 12$",
    why: "No letters at all: just a number fact, not algebra.",
  },
  hinge: {
    prompt: "How many terms in $5a^2 - 2ab + 3$?",
    options: [
      { text: "4", means: "Split $2ab$ into two terms." },
      { text: "3", correct: true, means: "$2ab$ is one term." },
      { text: "2", means: "Didn't count the number 3." },
    ],
  },
  faded: [
    {
      problem: "Is $5(y - 1) = 5y - 5$ an equation or an identity?",
      steps: [
        { step: "Try two values", result: "both true" },
        { step: "Expand the left", result: "always $5y - 5$: an identity" },
      ],
      answer: "An identity",
    },
    {
      problem: "Is $2x + 1 = 9$ an equation or an identity?",
      steps: [
        { step: "Try $x = 4$", result: "$9 = 9$ ✓" },
        { step: "Try $x = 0$", result: "$1 \\ne 9$: an equation" },
      ],
      answer: "An equation",
    },
    {
      problem: "Name $P = 2l + 2w$.",
      steps: [
        { step: "An equals sign?", result: "yes" },
        { step: "What does it link?", result: "perimeter, length and width" },
        { step: "So", result: "a formula" },
      ],
      answer: "A formula",
    },
  ],
  youDo: {
    problem: "Name $4(n + 3) \\equiv 4n + 12$, and count the terms on the right.",
    steps: [
      { step: "Equals sign or ≡?", result: "≡" },
      { step: "True for every value", result: "an identity" },
      { step: "Terms of $4n + 12$", result: "2" },
    ],
    answer: "An identity; 2 terms",
  },
  change: [
    {
      prompt: "Terms in $5a^2 - 2ab + 3$?",
      answer: "3",
      vary: (r) => {
        const n = r.int(2, 5);
        const parts = r
          .sample(["a^2", "ab", "a", "b", "b^2"], n - 1)
          .map((v, i) => [r.int(2, 9) * (i === 0 || r.bool() ? 1 : -1), v] as const);
        return { prompt: `Terms in $${poly(...parts, [r.int(1, 9), ""])}$?`, answer: `${n}` };
      },
    },
    {
      prompt: "In $5a^2 \\times 2ab$?",
      changed: "Times, not minus.",
      answer: "1",
      vary: (r) => {
        const [k, m] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `In $${k}a^2 \\times ${m}ab$?`, answer: "1" };
      },
    },
    {
      prompt: "In $5a^2 - 2ab + 3 - b$?",
      changed: "One more.",
      answer: "4",
      vary: (r) => {
        const n = r.int(1, 3);
        const parts = r
          .sample(["a^2", "ab", "b^2"], n)
          .map((v, i) => [r.int(2, 9) * (i === 0 || r.bool() ? 1 : -1), v] as const);
        return { prompt: `In $${poly(...parts, [r.int(1, 9), ""])} - b$?`, answer: `${n + 2}` };
      },
    },
    {
      prompt: "In $5(a + 2)$?",
      changed: "A bracket.",
      answer: "1",
      vary: (r) => {
        const [k, c, v] = [r.int(2, 9), r.int(1, 9), r.pick(["a", "x", "n", "y"])];
        return { prompt: `In $${k}(${v} + ${c})$?`, answer: "1" };
      },
    },
    {
      prompt: "In $5a + 10$?",
      changed: "Expanded.",
      answer: "2",
      vary: (r) => {
        const [k, c, v] = [r.int(2, 9), r.int(1, 9), r.pick(["a", "x", "n", "y"])];
        return { prompt: `In $${k}${v} + ${k * c}$?`, answer: "2" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$4y - 1$ is…",
      answer: "An expression",
      vary: (r) => {
        const [k, c, s, v] = [r.int(2, 9), r.int(1, 9), r.int(1, 9), r.pick(["y", "x", "n", "a"])];
        const [shown, kind] = r.pick([
          [`${k}${v} - ${c}`, "An expression"],
          [`${k}${v} - ${c} = ${k * s - c}`, "An equation"],
          [`${k}(${v} - ${c}) \\equiv ${k}${v} - ${k * c}`, "An identity"],
        ] as const);
        return { prompt: `$${shown}$ is…`, answer: kind };
      },
    },
    {
      prompt: "Write an identity using $3(x + 2)$.",
      answer: "$3(x + 2) \\equiv 3x + 6$",
      vary: (r) => {
        const [k, c, v] = [r.int(2, 9), r.int(1, 9), r.pick(["x", "n", "y", "a"])];
        return {
          prompt: `Write an identity using $${k}(${v} + ${c})$.`,
          answer: `$${k}(${v} + ${c}) \\equiv ${k}${v} + ${k * c}$`,
        };
      },
    },
    {
      prompt: "Write an equation with solution $x = 5$.",
      answer: "Such as $x + 1 = 6$",
      vary: (r) => {
        const [s, c, v] = [r.int(2, 20), r.int(1, 9), r.pick(["x", "n", "y", "a"])];
        return {
          prompt: `Write an equation with solution $${v} = ${s}$.`,
          answer: `Such as $${v} + ${c} = ${s + c}$`,
        };
      },
    },
    {
      prompt: "$v = u + at$ is…",
      answer: "A formula",
      vary: (r) => {
        const f = r.pick([
          "v = u + at",
          "A = lw",
          "P = 2l + 2w",
          "C = 2\\pi r",
          "s = \\frac{d}{t}",
          "A = \\frac{1}{2}bh",
        ]);
        return { prompt: `$${f}$ is…`, answer: "A formula" };
      },
    },
  ],
  contexts: [
    {
      problem: "A plumber's charge is $C = 30 + 25h$. Formula or equation?",
      steps: [
        { step: "What does it link?", result: "cost and hours" },
        { step: "So", result: "a formula" },
      ],
      answer: "A formula",
    },
    {
      problem: "A bill comes to £105: $30 + 25h = 105$. What kind is it?",
      steps: [
        { step: "One letter, one value", result: "$h = 3$" },
        { step: "So", result: "an equation" },
      ],
      answer: "An equation",
    },
  ],
  exit: [
    { prompt: "$4y - 1$ is…", answer: "An expression" },
    { prompt: "$3(x + 2) \\equiv 3x + 6$ is…", answer: "An identity" },
    { prompt: "$A = \\pi r^2$ gives a circle's area. It is…", answer: "A formula" },
  ],
};

const likeTerms: TeachPlan = {
  lesson: "gf-expressions-1/like-terms",
  preflight: [
    {
      prompt: "Simplify $a + a + a$.",
      answer: "$3a$",
      reteach: "Three lots of a: count them, $3a$.",
    },
    {
      prompt: "Simplify $5b - 2b$.",
      answer: "$3b$",
      reteach: "5 lots of b take away 2 lots leaves 3 lots.",
    },
    {
      prompt: "Work out $-3 + 1$.",
      answer: "−2",
      reteach: "Start at −3 and go up 1 on a number line.",
    },
  ],
  problem: {
    title: "The fence",
    context: "A garden's sides are $2x + 3$, $x - 1$, $2x + 3$ and $x - 1$ metres.",
    find: "How much fence goes all the way round.",
    steps: [
      { step: "Find the like terms, each with its sign", result: "x terms; numbers" },
      { step: "Add their numbers", result: "$2x + x + 2x + x = 6x$; $3 - 1 + 3 - 1 = 4$" },
      { step: "Write them out", result: "$6x + 4$" },
    ],
    answer: "$6x + 4$ m",
  },
  nonExample: {
    text: "$6x + 4 = 10x$",
    why: "$6x$ and 4 are not like terms: they can't be added.",
  },
  hinge: {
    prompt: "Simplify $5p - 3q - 2p + q$.",
    options: [
      { text: "$3p - 4q$", means: "Lost the sign: $-3q + q$ is $-2q$." },
      { text: "$3p - 2q$", correct: true, means: "Each term with its sign." },
      { text: "$p$", means: "Added p and q terms together." },
    ],
  },
  faded: [
    {
      problem: "Simplify $4x^2 + 3x - x^2 + 5 - 7x$.",
      steps: [
        { step: "$x^2$ and x terms", result: "$3x^2$; $-4x$" },
        { step: "Highest power first", result: "$3x^2 - 4x + 5$" },
      ],
      answer: "$3x^2 - 4x + 5$",
    },
    {
      problem: "Simplify $3x + 4y - x - 6y$.",
      steps: [
        { step: "x terms", result: "$2x$" },
        { step: "y terms", result: "$-2y$" },
      ],
      answer: "$2x - 2y$",
    },
    {
      problem: "Simplify $2ab + 5a - ab + 3a$.",
      steps: [
        { step: "ab terms", result: "$ab$" },
        { step: "a terms", result: "$8a$" },
        { step: "Write it", result: "$ab + 8a$" },
      ],
      answer: "$ab + 8a$",
    },
  ],
  youDo: {
    problem: "A triangle's sides are $3a + 2$, $a - 4$ and $2a + 5$ cm. Its perimeter?",
    steps: [
      { step: "Find the like terms, each with its sign", result: "a terms; numbers" },
      { step: "Add their numbers", result: "$6a$; $2 - 4 + 5 = 3$" },
      { step: "Write them out", result: "$6a + 3$" },
    ],
    answer: "$6a + 3$ cm",
  },
  change: [
    {
      prompt: "$5p - 3q - 2p + q$",
      answer: "$3p - 2q$",
      vary: (r) => {
        const [[a, c], b, d] = [draw(r, range(2, 9), 2, (x, y) => x > y), r.int(2, 9), r.int(1, 9)];
        if (b === d) reject();
        return {
          prompt: `$${poly([a, "p"], [-b, "q"], [-c, "p"], [d, "q"])}$`,
          answer: `$${poly([a - c, "p"], [d - b, "q"])}$`,
        };
      },
    },
    {
      prompt: "$5p - 3q + 2p + q$",
      changed: "Plus 2p.",
      answer: "$7p - 2q$",
      vary: (r) => {
        const [a, b, c, d] = [r.int(2, 9), r.int(2, 9), r.int(2, 9), r.int(1, 9)];
        if (b === d) reject();
        return {
          prompt: `$${poly([a, "p"], [-b, "q"], [c, "p"], [d, "q"])}$`,
          answer: `$${poly([a + c, "p"], [d - b, "q"])}$`,
        };
      },
    },
    {
      prompt: "$5p + 3q - 2p - q$",
      changed: "Signs on q swap.",
      answer: "$3p + 2q$",
      vary: (r) => {
        const [[a, c], [b, d]] = [
          draw(r, range(2, 9), 2, (x, y) => x > y),
          draw(r, range(1, 9), 2, (x, y) => x > y),
        ];
        return {
          prompt: `$${poly([a, "p"], [b, "q"], [-c, "p"], [-d, "q"])}$`,
          answer: `$${poly([a - c, "p"], [b - d, "q"])}$`,
        };
      },
    },
    {
      prompt: "$5p - 3q - 2p - q$",
      changed: "Minus q.",
      answer: "$3p - 4q$",
      vary: (r) => {
        const [[a, c], b, d] = [draw(r, range(2, 9), 2, (x, y) => x > y), r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `$${poly([a, "p"], [-b, "q"], [-c, "p"], [-d, "q"])}$`,
          answer: `$${poly([a - c, "p"], [-b - d, "q"])}$`,
        };
      },
    },
    {
      prompt: "$5p^2 - 3p - 2p^2 + p$",
      changed: "Squares.",
      answer: "$3p^2 - 2p$",
      vary: (r) => {
        const [[a, c], b, d] = [draw(r, range(2, 9), 2, (x, y) => x > y), r.int(2, 9), r.int(1, 9)];
        if (b === d) reject();
        return {
          prompt: `$${poly([a, "p^2"], [-b, "p"], [-c, "p^2"], [d, "p"])}$`,
          answer: `$${poly([a - c, "p^2"], [d - b, "p"])}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$7a - 2a + a =$",
      answer: "$6a$",
      vary: (r) => {
        const [a, b, c, v] = [r.int(5, 12), r.int(1, 4), r.int(1, 4), r.pick(["a", "x", "n", "y"])];
        return {
          prompt: `$${poly([a, v], [-b, v], [c, v])} =$`,
          answer: `$${poly([a - b + c, v])}$`,
        };
      },
    },
    {
      prompt: "What do you add to $4m^2$ to get $3m^2$?",
      answer: "$-m^2$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        const v = r.pick(["m", "x", "n", "a"]);
        return {
          prompt: `What do you add to $${poly([a, `${v}^2`])}$ to get $${poly([b, `${v}^2`])}$?`,
          answer: `$${poly([b - a, `${v}^2`])}$`,
        };
      },
    },
    {
      prompt: "Are $3x^2$ and $3x$ like terms?",
      answer: "No: different powers",
      vary: (r) => {
        const [k, v, [p, q]] = [
          r.int(2, 9),
          r.pick(["x", "n", "y", "a"]),
          r.pick([
            [2, 1],
            [1, 2],
            [3, 2],
            [2, 3],
          ] as const),
        ];
        return {
          prompt: `Are $${k}${pow(v, p)}$ and $${k}${pow(v, q)}$ like terms?`,
          answer: "No: different powers",
        };
      },
    },
    {
      prompt: "Are $2ab$ and $5ba$ like terms?",
      answer: "Yes: $ba = ab$",
      vary: (r) => {
        const [[s, t], [a, b]] = [
          draw(r, range(2, 9), 2),
          draw(r, ["a", "b", "m", "n", "x", "y"], 2, (x, y) => x < y),
        ];
        return {
          prompt: `Are $${s}${a}${b}$ and $${t}${b}${a}$ like terms?`,
          answer: `Yes: $${b}${a} = ${a}${b}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "Pens cost x pence and rulers y pence. Ana buys 3 pens and 2 rulers; Ben buys 1 pen and 4 rulers. Total?",
      steps: [
        { step: "Pens", result: "$3x + x = 4x$" },
        { step: "Rulers", result: "$2y + 4y = 6y$" },
      ],
      answer: "$4x + 6y$ pence",
    },
    {
      problem: "A rectangle is $3n + 1$ long and $n - 2$ wide. Its perimeter?",
      steps: [
        { step: "Two of each side", result: "$6n + 2 + 2n - 4$" },
        { step: "Collect", result: "$8n - 2$" },
      ],
      answer: "$8n - 2$",
    },
  ],
  exit: [
    { prompt: "$7a - 2a + a$", answer: "$6a$" },
    { prompt: "$3x + 4y - x - 6y$", answer: "$2x - 2y$" },
    { prompt: "A square has sides $2x + 1$. Its perimeter?", answer: "$8x + 4$" },
  ],
};

const expand: TeachPlan = {
  lesson: "gf-expressions-1/expand",
  preflight: [
    {
      prompt: "Work out $6 \\times 4$.",
      answer: "24",
      reteach: "Six fours: 4, 8, 12, 16, 20, 24.",
    },
    {
      prompt: "Work out $-2 \\times -5$.",
      answer: "10",
      reteach: "Two negatives multiply to make a positive.",
    },
    {
      prompt: "Simplify $x \\times x$.",
      answer: "$x^2$",
      reteach: "A letter times itself is that letter squared.",
    },
  ],
  problem: {
    title: "Concert tickets",
    context: "Tickets cost £$(x + 4)$ each.",
    find: "What 6 tickets cost, without brackets.",
    steps: [
      { step: "Multiply 6 by each term inside", result: "$6 \\times x$; $6 \\times 4$" },
      { step: "Keep each sign with its term", result: "$6x + 24$" },
    ],
    answer: "£$(6x + 24)$",
  },
  nonExample: {
    text: "$6(x + 4) = 6x + 4$",
    why: "Only the x was multiplied. The 4 needs multiplying too.",
  },
  hinge: {
    prompt: "Simplify $10 - 2(x - 3)$.",
    options: [
      { text: "$4 - 2x$", means: "$-2 \\times -3$ is $+6$, not $-6$." },
      { text: "$16 - 2x$", correct: true, means: "$10 - 2x + 6$." },
      { text: "$8x - 24$", means: "Did $10 - 2$ first." },
    ],
  },
  faded: [
    {
      problem: "Expand $-2(a - 5)$.",
      steps: [
        { step: "Each term", result: "$-2 \\times a$; $-2 \\times -5$" },
        { step: "Signs", result: "$-2a + 10$" },
      ],
      answer: "$-2a + 10$",
    },
    {
      problem: "Expand $x(x - 7)$.",
      steps: [
        { step: "Each term", result: "$x \\times x$; $x \\times -7$" },
        { step: "Write it", result: "$x^2 - 7x$" },
      ],
      answer: "$x^2 - 7x$",
    },
    {
      problem: "Expand and simplify $3(x + 2) + 2(x - 1)$.",
      steps: [
        { step: "First bracket", result: "$3x + 6$" },
        { step: "Second bracket", result: "$2x - 2$" },
        { step: "Collect", result: "$5x + 4$" },
      ],
      answer: "$5x + 4$",
    },
  ],
  youDo: {
    problem: "Expand and simplify $4(2y - 3) - 3(y - 5)$.",
    steps: [
      { step: "Multiply the outside term by each term inside", result: "$8y - 12$; $-3y + 15$" },
      { step: "Keep each sign with its term", result: "$8y - 12 - 3y + 15$" },
      { step: "Collect like terms", result: "$5y + 3$" },
    ],
    answer: "$5y + 3$",
  },
  change: [
    {
      prompt: "$10 - 2(x - 3)$",
      answer: "$16 - 2x$",
      vary: (r) => {
        const [c, k, m] = [r.int(5, 20), r.int(2, 6), r.int(1, 9)];
        return { prompt: `$${c} - ${k}(x - ${m})$`, answer: `$${c + k * m} - ${k}x$` };
      },
    },
    {
      prompt: "$10 + 2(x - 3)$",
      changed: "Plus.",
      answer: "$2x + 4$",
      vary: (r) => {
        const [c, k, m] = [r.int(5, 20), r.int(2, 6), r.int(1, 9)];
        if (c === k * m) reject();
        return {
          prompt: `$${c} + ${k}(x - ${m})$`,
          answer: `$${poly([k, "x"], [c - k * m, ""])}$`,
        };
      },
    },
    {
      prompt: "$10 - 2(x + 3)$",
      changed: "Plus inside.",
      answer: "$4 - 2x$",
      vary: (r) => {
        const [c, k, m] = [r.int(5, 30), r.int(2, 6), r.int(1, 9)];
        if (c <= k * m) reject();
        return { prompt: `$${c} - ${k}(x + ${m})$`, answer: `$${c - k * m} - ${k}x$` };
      },
    },
    {
      prompt: "$10 - (x - 3)$",
      changed: "No 2.",
      answer: "$13 - x$",
      vary: (r) => {
        const [c, m, v] = [r.int(5, 20), r.int(1, 9), r.pick(["x", "y", "n", "a"])];
        return { prompt: `$${c} - (${v} - ${m})$`, answer: `$${c + m} - ${v}$` };
      },
    },
    {
      prompt: "$10x - 2(x - 3)$",
      changed: "10x.",
      answer: "$8x + 6$",
      vary: (r) => {
        const [c, k, m] = [r.int(3, 12), r.int(2, 6), r.int(1, 9)];
        if (c === k) reject();
        return {
          prompt: `$${c}x - ${k}(x - ${m})$`,
          answer: `$${poly([c - k, "x"], [k * m, ""])}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square(x + 3) = 5x + 15$. Find □.",
      answer: "5",
      vary: (r) => {
        const [k, m] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$\\square(x + ${m}) = ${k}x + ${k * m}$. Find □.`, answer: `${k}` };
      },
    },
    {
      prompt: "$4(x - \\square) = 4x - 8$. Find □.",
      answer: "2",
      vary: (r) => {
        const [k, m] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$${k}(x - \\square) = ${k}x - ${k * m}$. Find □.`, answer: `${m}` };
      },
    },
    {
      prompt: "$-3(y + 2) =$",
      answer: "$-3y - 6$",
      vary: (r) => {
        const [k, m, v] = [r.int(2, 9), r.int(1, 9), r.pick(["y", "x", "n", "a"])];
        return { prompt: `$-${k}(${v} + ${m}) =$`, answer: `$-${k}${v} - ${k * m}$` };
      },
    },
    {
      prompt: "Write a bracket that expands to $6m - 9$.",
      answer: "Such as $3(2m - 3)$",
      vary: (r) => {
        const [g, [a, b]] = [
          r.int(2, 6),
          draw(r, range(1, 7), 2, (x, y) => x !== y && hcfOf(x, y) === 1),
        ];
        return {
          prompt: `Write a bracket that expands to $${poly([g * a, "m"], [-g * b, ""])}$.`,
          answer: `Such as $${g}(${poly([a, "m"], [-b, ""])})$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A room is 3 m wide and $(x + 2)$ m long. Its area, without brackets?",
      steps: [
        { step: "Area", result: "$3(x + 2)$" },
        { step: "Expand", result: "$3x + 6$" },
      ],
      answer: "$3x + 6$ m²",
    },
    {
      problem: "5 bags each hold $(n - 2)$ sweets. How many sweets, without brackets?",
      steps: [
        { step: "Total", result: "$5(n - 2)$" },
        { step: "Expand", result: "$5n - 10$" },
      ],
      answer: "$5n - 10$",
    },
  ],
  exit: [
    { prompt: "$7(m - 2)$", answer: "$7m - 14$" },
    { prompt: "$-3(y + 2)$", answer: "$-3y - 6$" },
    {
      prompt: "A garden is $x$ m wide and $(x - 7)$ m long. Area without brackets?",
      answer: "$x^2 - 7x$ m²",
    },
  ],
};

const factorise: TeachPlan = {
  lesson: "gf-expressions-1/factorise",
  preflight: [
    {
      prompt: "The highest common factor of 12 and 20?",
      answer: "4",
      reteach: "List the factors of each: the biggest in both lists is 4.",
    },
    {
      prompt: "Expand $4(3x + 5)$.",
      answer: "$12x + 20$",
      reteach: "Times each term inside by 4.",
    },
    {
      prompt: "What is $9a^2 \\div 3a$?",
      answer: "$3a$",
      reteach: "Divide the numbers, then the letters: $9 \\div 3$ and $a^2 \\div a$.",
    },
  ],
  problem: {
    title: "The carpet",
    context: "A rectangle of carpet has an area of $12x + 20$ m². One side is 4 m.",
    find: "How long the other side is.",
    steps: [
      { step: "Find the HCF", result: "4" },
      { step: "Write it outside the bracket", result: "$4(\\ldots)$" },
      { step: "Inside: each term divided by it", result: "$4(3x + 5)$" },
      { step: "Expand to check", result: "$12x + 20$ ✓" },
    ],
    answer: "$3x + 5$ m",
  },
  nonExample: {
    text: "$12x + 7$",
    why: "12 and 7 share no factor but 1: it doesn't factorise.",
  },
  hinge: {
    prompt: "Factorise fully $5a^2 + 10a$.",
    options: [
      { text: "$5(a^2 + 2a)$", means: "Not fully: a is common too." },
      { text: "$5a(a + 2)$", correct: true, means: "The HCF is $5a$." },
      { text: "$a(5a + 10)$", means: "Missed the 5." },
    ],
  },
  faded: [
    {
      problem: "Factorise $6x + 15$.",
      steps: [
        { step: "HCF", result: "3" },
        { step: "Divide each term", result: "$3(2x + 5)$" },
      ],
      answer: "$3(2x + 5)$",
    },
    {
      problem: "Factorise fully $6a + 9a^2$.",
      steps: [
        { step: "HCF", result: "$3a$" },
        { step: "Divide each term", result: "$3a(2 + 3a)$" },
      ],
      answer: "$3a(2 + 3a)$",
    },
    {
      problem: "Factorise $5a + 5$.",
      steps: [
        { step: "HCF", result: "5" },
        { step: "$5 \\div 5$", result: "1, not 0" },
        { step: "Write it", result: "$5(a + 1)$" },
      ],
      answer: "$5(a + 1)$",
    },
  ],
  youDo: {
    problem: "Factorise fully $4t^2 + 10t$.",
    steps: [
      { step: "Find the HCF of the numbers and of the letters", result: "2; t: $2t$" },
      { step: "Inside: each term divided by it", result: "$2t$; $5$" },
      { step: "Write it, and expand to check", result: "$2t(2t + 5)$ ✓" },
    ],
    answer: "$2t(2t + 5)$",
  },
  change: [
    {
      prompt: "$5a + 5$",
      answer: "$5(a + 1)$",
      vary: (r) => {
        const [k, v] = [r.int(2, 12), r.pick(["a", "x", "n", "y"])];
        return { prompt: `$${k}${v} + ${k}$`, answer: `$${k}(${v} + 1)$` };
      },
    },
    {
      prompt: "$5a + 10$",
      changed: "10.",
      answer: "$5(a + 2)$",
      vary: (r) => {
        const [k, m, v] = [r.int(2, 9), r.int(2, 9), r.pick(["a", "x", "n", "y"])];
        return { prompt: `$${k}${v} + ${k * m}$`, answer: `$${k}(${v} + ${m})$` };
      },
    },
    {
      prompt: "$5a^2 + 10a$",
      changed: "Squared.",
      answer: "$5a(a + 2)$",
      vary: (r) => {
        const [k, m, v] = [r.int(2, 9), r.int(2, 9), r.pick(["a", "x", "n", "y"])];
        return { prompt: `$${k}${v}^2 + ${k * m}${v}$`, answer: `$${k}${v}(${v} + ${m})$` };
      },
    },
    {
      prompt: "$5a^2 + a$",
      changed: "Just a.",
      answer: "$a(5a + 1)$",
      vary: (r) => {
        const [k, v] = [r.int(2, 12), r.pick(["a", "x", "n", "y"])];
        return { prompt: `$${k}${v}^2 + ${v}$`, answer: `$${v}(${k}${v} + 1)$` };
      },
    },
    {
      prompt: "$5a^2 - 10a$",
      changed: "Minus.",
      answer: "$5a(a - 2)$",
      vary: (r) => {
        const [k, m, v] = [r.int(2, 9), r.int(2, 9), r.pick(["a", "x", "n", "y"])];
        return { prompt: `$${k}${v}^2 - ${k * m}${v}$`, answer: `$${k}${v}(${v} - ${m})$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$3(\\square + 4) = 6x + 12$. Find □.",
      answer: "$2x$",
      vary: (r) => {
        const [k, a, m] = [r.int(2, 6), r.int(2, 5), r.int(1, 9)];
        return {
          prompt: `$${k}(\\square + ${m}) = ${k * a}x + ${k * m}$. Find □.`,
          answer: `$${a}x$`,
        };
      },
    },
    {
      prompt: "$\\square(x - 5) = x^2 - 5x$. Find □.",
      answer: "x",
      vary: (r) => {
        const [m, v] = [r.int(2, 12), r.pick(["x", "a", "n", "y"])];
        return { prompt: `$\\square(${v} - ${m}) = ${v}^2 - ${m}${v}$. Find □.`, answer: v };
      },
    },
    {
      prompt: "Factorise fully $a^2 - 5a$.",
      answer: "$a(a - 5)$",
      vary: (r) => {
        const [m, v] = [r.int(2, 12), r.pick(["a", "x", "n", "y"])];
        return { prompt: `Factorise fully $${v}^2 - ${m}${v}$.`, answer: `$${v}(${v} - ${m})$` };
      },
    },
    {
      prompt: "Is $2(4x + 6)$ fully factorised?",
      answer: "No: $4(2x + 3)$",
      vary: (r) => {
        const [g, k, [a, b]] = [
          r.int(2, 5),
          r.int(2, 4),
          draw(r, range(1, 7), 2, (x, y) => x !== y && hcfOf(x, y) === 1),
        ];
        return {
          prompt: `Is $${g}(${k * a}x + ${k * b})$ fully factorised?`,
          answer: `No: $${g * k}(${poly([a, "x"], [b, ""])})$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A rectangle's area is $8x + 24$ cm². One side is 8 cm. The other?",
      steps: [
        { step: "Factorise", result: "$8(x + 3)$" },
        { step: "Other side", result: "$x + 3$" },
      ],
      answer: "$(x + 3)$ cm",
    },
    {
      problem: "6 friends share a bill of £$(18y + 30)$. How much each?",
      steps: [
        { step: "Factorise by 6", result: "$6(3y + 5)$" },
        { step: "Each", result: "$3y + 5$" },
      ],
      answer: "£$(3y + 5)$",
    },
  ],
  exit: [
    { prompt: "Factorise fully $6x + 15$.", answer: "$3(2x + 5)$" },
    { prompt: "Factorise fully $a^2 - 5a$.", answer: "$a(a - 5)$" },
    { prompt: "A field has area $x^2 + 4x$ m² and width x m. Its length?", answer: "$(x + 4)$ m" },
  ],
};

export const gfExpressions1Plans: TeachPlan[] = [
  notation,
  vocabulary,
  likeTerms,
  expand,
  factorise,
];

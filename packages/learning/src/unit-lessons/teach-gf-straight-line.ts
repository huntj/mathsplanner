// Teacher plans for GCSE Foundation, Straight-line graphs: function machines, plotting, parallel
// lines, finding equations, and what gradients and intercepts mean. Each opens with the pupil
// lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, range, reject, draw, poly } from "./vary.ts";
import type { Picture } from "./types.ts";

/** Straight lines y = mx + c on a graph. */
const plot = (
  lines: { m: number; c: number }[],
  range = { xMin: -3, xMax: 3, yMin: -6, yMax: 6 },
): Picture => ({ kind: "graph", range, lines });

const functions: TeachPlan = {
  lesson: "gf-straight-line/functions",
  preflight: [
    {
      prompt: "Work out $50 \\times 1.2$.",
      answer: "60",
      reteach: "$50 \\times 1 = 50$ and $50 \\times 0.2 = 10$: add them.",
    },
    {
      prompt: "Work out $42 \\div 1.2$.",
      answer: "35",
      reteach: "Times both by 10: $420 \\div 12 = 35$.",
    },
    {
      prompt: "What undoes − 2?",
      answer: "+ 2",
      reteach: "Inverse operations undo each other: add undoes take away.",
    },
  ],
  problem: {
    title: "The exchange booth",
    context:
      "A booth changes pounds to euros: it times by 1.2, then takes a €2 fee. Leah gets €40.",
    find: "How many pounds she changed.",
    steps: [
      { step: "Backwards: start from the output", result: "€40" },
      { step: "Undo the last step first", result: "$40 + 2 = 42$" },
      { step: "Then the first", result: "$42 \\div 1.2 = 35$" },
    ],
    answer: "£35",
  },
  nonExample: {
    text: "Leah changes £50. How many euros?",
    why: "That's forwards: × 1.2, then − 2, in order. No undoing.",
  },
  hinge: {
    prompt: "Rule: × 2, then − 6. The output is 10. The input is…",
    options: [
      { text: "11", means: "Undid × 2 first: the wrong order." },
      { text: "8", correct: true, means: "$10 + 6 = 16$, $16 \\div 2$." },
      { text: "2", means: "Undid − 6 by taking away." },
    ],
  },
  faded: [
    {
      problem: "$x \\to 2x + 7$. The output for 5?",
      steps: [
        { step: "× 2", result: "10" },
        { step: "+ 7", result: "17" },
      ],
      answer: "17",
    },
    {
      problem: "$x \\to 2x + 7$. The input for 21?",
      steps: [
        { step: "Undo + 7", result: "14" },
        { step: "Undo × 2", result: "7" },
      ],
      answer: "7",
    },
    {
      problem: "$x \\to \\frac{x}{4} - 1$. The input for 5?",
      steps: [
        { step: "Steps", result: "÷ 4, then − 1" },
        { step: "Undo − 1", result: "6" },
        { step: "Undo ÷ 4", result: "24" },
      ],
      answer: "24",
    },
  ],
  youDo: {
    problem: "Rule: + 3, then × 4. The output is 36. The input?",
    steps: [
      { step: "Backwards: start from the output", result: "36" },
      { step: "Undo the last step first", result: "$36 \\div 4 = 9$" },
      { step: "Then the first", result: "$9 - 3 = 6$" },
    ],
    answer: "6",
  },
  change: [
    {
      prompt: "× 3, then + 2. Input 5. Output?",
      answer: "17",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return { prompt: `× ${a}, then + ${b}. Input ${x}. Output?`, answer: `${a * x + b}` };
      },
    },
    {
      prompt: "× 3, then + 2. Output 17. Input?",
      changed: "Backwards.",
      answer: "5",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return { prompt: `× ${a}, then + ${b}. Output ${a * x + b}. Input?`, answer: `${x}` };
      },
    },
    {
      prompt: "+ 2, then × 3. Input 5. Output?",
      changed: "Order swapped.",
      answer: "21",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return { prompt: `+ ${b}, then × ${a}. Input ${x}. Output?`, answer: `${a * (x + b)}` };
      },
    },
    {
      prompt: "+ 2, then × 3. Output 18. Input?",
      changed: "Backwards.",
      answer: "4",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 12)];
        return { prompt: `+ ${b}, then × ${a}. Output ${a * (x + b)}. Input?`, answer: `${x}` };
      },
    },
    {
      prompt: "+ 2, then × 3. Output −3. Input?",
      changed: "A negative.",
      answer: "−3",
      vary: (r) => {
        const [a, b, k] = [r.int(2, 9), r.int(1, 9), r.int(1, 5)];
        const x = -(b + k);
        return { prompt: `+ ${b}, then × ${a}. Output ${tn(a * (x + b))}. Input?`, answer: tn(x) };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x \\to 3x - \\square$. Input 4 gives 5. Find □.",
      answer: "7",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 12), r.int(2, 9)];
        return {
          prompt: `$x \\to ${a}x - \\square$. Input ${x} gives ${tn(a * x - b)}. Find □.`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "$x \\to \\square x + 1$. Input 3 gives 13. Find □.",
      answer: "4",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 9)];
        return {
          prompt: `$x \\to \\square x + ${b}$. Input ${x} gives ${a * x + b}. Find □.`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "$x \\to \\frac{x}{4} - 1$. Output for 12?",
      answer: "2",
      vary: (r) => {
        const [a, b, q] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `$x \\to \\frac{x}{${a}} - ${b}$. Output for ${a * q}?`,
          answer: tn(q - b),
        };
      },
    },
    {
      prompt: "Write the rule “× 5, then − 2” as $x \\to$…",
      answer: "$x \\to 5x - 2$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `Write the rule “× ${a}, then − ${b}” as $x \\to$…`,
          answer: `$x \\to ${a}x - ${b}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A gym charges £20 to join plus £15 a month. Ana has paid £110. How many months?",
      steps: [
        { step: "Undo + 20", result: "90" },
        { step: "Undo × 15", result: "6" },
      ],
      answer: "6 months",
    },
    {
      problem: "°F = °C × 1.8, then + 32. It's 68 °F. In °C?",
      steps: [
        { step: "Undo + 32", result: "36" },
        { step: "Undo × 1.8", result: "20" },
      ],
      answer: "20 °C",
    },
  ],
  exit: [
    { prompt: "$x \\to 2x + 7$: output for 5", answer: "17" },
    { prompt: "$x \\to 2x + 7$: input for 21", answer: "7" },
    {
      prompt: "A hire shop charges £10 plus £4 an hour. A bill is £30. How many hours?",
      answer: "5",
    },
  ],
};

const plotLines: TeachPlan = {
  lesson: "gf-straight-line/plot",
  preflight: [
    {
      prompt: "$y = 2x - 1$. Find y when $x = 3$.",
      answer: "5",
      reteach: "Swap x for 3: $2 \\times 3 - 1$.",
    },
    {
      prompt: "$y = 2x - 1$. Find y when $x = -2$.",
      answer: "−5",
      reteach: "$2 \\times -2 = -4$, then take 1 more: −5.",
    },
    {
      prompt: "Which is first in $(3, 5)$: x or y?",
      answer: "x",
      reteach: "Along the corridor, then up the stairs: x first.",
    },
  ],
  problem: {
    title: "The robot's path",
    context: "A robot moves along the line $y = 2x - 1$. It is checked at $x = -2, -1, 0, 1, 2$.",
    find: "The value of y at each check.",
    steps: [
      { step: "Put each x into the equation", result: "$2(-2) - 1 = -5$, …" },
      { step: "Plot each point", result: "$(-2, -5)$, $(-1, -3)$, $(0, -1)$, $(1, 1)$, $(2, 3)$" },
      { step: "Rule a line through them", result: "a straight line" },
    ],
    answer: "−5, −3, −1, 1, 3",
  },
  nonExample: {
    text: "$y = x^2$",
    why: "The points make a curve, not a line: don't rule it.",
  },
  hinge: {
    prompt: "$y = 3x - 2$. When $x = -1$, y is…",
    options: [
      { text: "−1", means: "Did $-3 + 2$." },
      { text: "−5", correct: true, means: "$-3 - 2$." },
      { text: "1", means: "Did $3 - 2$, losing the sign." },
    ],
  },
  faded: [
    {
      problem: "Complete $y = 4 - x$ for $x = -1$ and $x = 3$.",
      steps: [
        { step: "$x = -1$", result: "$4 - (-1) = 5$" },
        { step: "$x = 3$", result: "1" },
      ],
      answer: "5 and 1",
    },
    {
      problem: "$y = 3x + 1$. Find y when $x = -2$.",
      steps: [
        { step: "Substitute", result: "$3(-2) + 1$" },
        { step: "Work out", result: "−5" },
      ],
      answer: "−5",
    },
    {
      problem: "Is $(-2, 1)$ on $y = 2x + 5$?",
      steps: [
        { step: "Put in $x = -2$", result: "$2(-2) + 5$" },
        { step: "y is", result: "1" },
        { step: "Compare", result: "matches: yes" },
      ],
      answer: "Yes",
    },
  ],
  youDo: {
    problem: "Complete a table for $y = 3x - 2$, from $x = -1$ to 2, and plot it.",
    picture: plot([{ m: 3, c: -2 }]),
    steps: [
      { step: "Put each x into the equation", result: "−5, −2, 1, 4" },
      { step: "Plot each point", result: "$(-1, -5)$, $(0, -2)$, $(1, 1)$, $(2, 4)$" },
      { step: "Rule a line through them", result: "a straight line" },
    ],
    answer: "−5, −2, 1, 4",
  },
  change: [
    {
      prompt: "$y = 3x - 2$: y at $x = 0$?",
      answer: "−2",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$y = ${m}x - ${c}$: y at $x = 0$?`, answer: tn(-c) };
      },
    },
    {
      prompt: "At $x = 2$?",
      changed: "Positive x.",
      answer: "4",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 5)];
        return { prompt: `$y = ${m}x - ${c}$: y at $x = ${x}$?`, answer: tn(m * x - c) };
      },
    },
    {
      prompt: "At $x = -1$?",
      changed: "Negative x.",
      answer: "−5",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 9), r.int(1, 9), r.int(-5, -1)];
        return { prompt: `$y = ${m}x - ${c}$: y at $x = ${x}$?`, answer: tn(m * x - c) };
      },
    },
    {
      prompt: "At $x = -2$?",
      changed: "More negative.",
      answer: "−8",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 9), r.int(1, 9), r.int(-5, -1)];
        return { prompt: `$y = ${m}x - ${c}$: y at $x = ${x}$?`, answer: tn(m * x - c) };
      },
    },
    {
      prompt: "$y = 2 - 3x$ at $x = -2$?",
      changed: "Minus 3x.",
      answer: "8",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 9), r.int(1, 9), r.int(-5, -1)];
        return { prompt: `$y = ${c} - ${m}x$ at $x = ${x}$?`, answer: tn(c - m * x) };
      },
    },
  ],
  unknown: [
    { prompt: "How many points fix a straight line?", answer: "2: a third checks" },
    {
      prompt: "$(3, \\square)$ is on $y = 2x - 1$. Find □.",
      answer: "5",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$(${x}, \\square)$ is on $y = ${m}x - ${c}$. Find □.`,
          answer: tn(m * x - c),
        };
      },
    },
    {
      prompt: "$(\\square, 7)$ is on $y = 2x - 1$. Find □.",
      answer: "4",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$(\\square, ${m * x - c})$ is on $y = ${m}x - ${c}$. Find □.`,
          answer: `${x}`,
        };
      },
    },
    {
      prompt: "Where does $y = 2x - 1$ cross the y-axis?",
      answer: "$(0, -1)$",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 12)];
        return {
          prompt: `Where does $y = ${m}x - ${c}$ cross the y-axis?`,
          answer: `$(0, -${c})$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A phone plan costs $C = 5m + 10$. Find C for 0, 1 and 2 months.",
      steps: [
        { step: "Substitute", result: "10, 15, 20" },
        { step: "Plot", result: "a straight line" },
      ],
      answer: "£10, £15, £20",
    },
    {
      problem: "A candle is $h = 20 - 2t$ cm tall after t hours. Its height at 0, 3 and 5 hours?",
      steps: [
        { step: "Substitute", result: "20, 14, 10" },
        { step: "Plot", result: "a line sloping down" },
      ],
      answer: "20, 14 and 10 cm",
    },
  ],
  exit: [
    { prompt: "$y = 3x + 1$: y when $x = -2$", answer: "−5" },
    { prompt: "Which is on $y = 2x + 5$: $(-2, 1)$ or $(1, 5)$?", answer: "$(-2, 1)$" },
    { prompt: "A taxi costs $C = 2m + 3$. Cost for 4 miles?", answer: "£11" },
  ],
};

const parallel: TeachPlan = {
  lesson: "gf-straight-line/parallel",
  preflight: [
    {
      prompt: "In $y = 5x - 2$, the gradient is…",
      answer: "5",
      reteach: "In $y = mx + c$, the number times x is the gradient.",
    },
    {
      prompt: "Parallel lines…",
      answer: "never meet",
      reteach: "Like railway tracks: same direction, always the same distance apart.",
    },
    {
      prompt: "Make y the subject of $2y = 6x$.",
      answer: "$y = 3x$",
      reteach: "Divide every term by 2.",
    },
  ],
  problem: {
    title: "Railway tracks",
    context: "Two straight rails never meet. One follows $y = 3x + 1$.",
    find: "Which could the other follow: $y = 3x - 4$, $y = 4x + 1$, $y = -3x + 1$?",
    picture: plot([
      { m: 3, c: 1 },
      { m: 3, c: -4 },
    ]),
    steps: [
      { step: "Write each as $y = mx + c$", result: "already" },
      { step: "Compare the gradients", result: "3, 4, −3" },
      { step: "Same m: parallel", result: "$y = 3x - 4$" },
    ],
    answer: "$y = 3x - 4$",
  },
  nonExample: {
    text: "$y = 3x + 1$ and $y = 4x + 1$",
    why: "Different gradients: they cross at $(0, 1)$. Same c doesn't mean parallel.",
  },
  hinge: {
    prompt: "Is $3y = 6x - 9$ parallel to $y = 6x$?",
    options: [
      { text: "Yes: both have $6x$", means: "Didn't make y the subject." },
      { text: "No: its gradient is 2", correct: true, means: "$y = 2x - 3$." },
      { text: "No: its gradient is −9", means: "Read c as the gradient." },
    ],
  },
  faded: [
    {
      problem: "A line parallel to $y = 4x - 1$ through $(0, 6)$.",
      steps: [
        { step: "Same gradient", result: "$m = 4$" },
        { step: "Through $(0, 6)$", result: "$y = 4x + 6$" },
      ],
      answer: "$y = 4x + 6$",
    },
    {
      problem: "The gradient of $2y = 8x + 6$.",
      steps: [
        { step: "÷ 2", result: "$y = 4x + 3$" },
        { step: "Gradient", result: "4" },
      ],
      answer: "4",
    },
    {
      problem: "Is $y - 6x = 4$ parallel to $y = 6x$?",
      steps: [
        { step: "Make y the subject", result: "$y = 6x + 4$" },
        { step: "Gradient", result: "6" },
        { step: "Compare", result: "same: yes" },
      ],
      answer: "Yes",
    },
  ],
  youDo: {
    problem: "Which is parallel to $y = 2x + 3$: $2y = 4x - 1$ or $y = 3x + 2$?",
    steps: [
      { step: "Write each as $y = mx + c$", result: "$y = 2x - \\frac12$; $y = 3x + 2$" },
      { step: "Compare the gradients", result: "2 and 3" },
      { step: "Same m: parallel", result: "$2y = 4x - 1$" },
    ],
    answer: "$2y = 4x - 1$",
  },
  change: [
    {
      prompt: "Gradient of $y = 6x - 4$?",
      answer: "6",
      vary: (r) => {
        const [m, c] = [r.int(2, 12), r.int(1, 12)];
        return { prompt: `Gradient of $y = ${m}x - ${c}$?`, answer: `${m}` };
      },
    },
    {
      prompt: "Of $2y = 6x - 4$?",
      changed: "2y.",
      answer: "3",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `Gradient of $2y = ${2 * m}x - ${c}$?`, answer: `${m}` };
      },
    },
    {
      prompt: "Of $3y = 6x - 4$?",
      changed: "3y.",
      answer: "2",
      vary: (r) => {
        const [m, c] = [r.int(2, 6), r.int(1, 12)];
        return { prompt: `Gradient of $3y = ${3 * m}x - ${c}$?`, answer: `${m}` };
      },
    },
    {
      prompt: "Of $y - 6x = 4$?",
      changed: "Rearranged.",
      answer: "6",
      vary: (r) => {
        const [m, c] = [r.int(2, 12), r.int(1, 12)];
        return { prompt: `Gradient of $y - ${m}x = ${c}$?`, answer: `${m}` };
      },
    },
    {
      prompt: "Of $y + 6x = 4$?",
      changed: "Plus 6x.",
      answer: "−6",
      vary: (r) => {
        const [m, c] = [r.int(2, 12), r.int(1, 12)];
        return { prompt: `Gradient of $y + ${m}x = ${c}$?`, answer: tn(-m) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Parallel to $y = 5x + 2$, through $(0, -7)$?",
      answer: "$y = 5x - 7$",
      vary: (r) => {
        const [m, b, c] = [r.int(2, 9), r.int(1, 9), r.int(-9, -1)];
        return {
          prompt: `Parallel to $y = ${m}x + ${b}$, through $(0, ${c})$?`,
          answer: `$y = ${m}x - ${-c}$`,
        };
      },
    },
    {
      prompt: "Parallel to $y = 2x$ through $(0, 5)$?",
      answer: "$y = 2x + 5$",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `Parallel to $y = ${m}x$ through $(0, ${c})$?`,
          answer: `$y = ${m}x + ${c}$`,
        };
      },
    },
    {
      prompt: "$y = \\square x + 1$ is parallel to $y = -2x$. Find □.",
      answer: "−2",
      vary: (r) => {
        const [m, b] = [r.int(2, 9) * (r.bool() ? 1 : -1), r.int(1, 9)];
        return {
          prompt: `$y = \\square x + ${b}$ is parallel to $y = ${m}x$. Find □.`,
          answer: tn(m),
        };
      },
    },
    {
      prompt: "Lines $y = 3x$ and $y = 3x + 2$: how far apart up the y-axis?",
      answer: "2",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 12)];
        return {
          prompt: `Lines $y = ${m}x$ and $y = ${m}x + ${c}$: how far apart up the y-axis?`,
          answer: `${c}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Two taxis charge $C = 2m + 3$ and $C = 2m + 5$. What's the same, and what differs?",
      steps: [
        { step: "Gradients", result: "both £2 a mile: parallel" },
        { step: "Intercepts", result: "£3 and £5 to start" },
      ],
      answer: "Same rate; different fixed charge",
    },
    {
      problem:
        "Two candles burn at the same rate. One is $h = 20 - 2t$. The other starts at 15 cm. Its line?",
      steps: [
        { step: "Same rate", result: "gradient −2" },
        { step: "Start", result: "$h = 15 - 2t$" },
      ],
      answer: "$h = 15 - 2t$",
    },
  ],
  exit: [
    { prompt: "Parallel to $y = 5x + 2$: $y = 5x - 7$ or $y = 2x + 5$?", answer: "$y = 5x - 7$" },
    { prompt: "Gradient of $2y = 8x + 6$", answer: "4" },
    {
      prompt: "A ramp follows $y = 0.5x$. A parallel ramp starts 2 m up. Its equation?",
      answer: "$y = 0.5x + 2$",
    },
  ],
};

const pointGradient: TeachPlan = {
  lesson: "gf-straight-line/point-gradient",
  preflight: [
    {
      prompt: "Solve $11 = 6 + c$.",
      answer: "5",
      reteach: "Take 6 from both sides: $c = 11 - 6$.",
    },
    {
      prompt: "In $y = 2x + c$, the gradient is…",
      answer: "2",
      reteach: "The number times x is the gradient.",
    },
    {
      prompt: "Work out $5 \\times -1$.",
      answer: "−5",
      reteach: "Different signs multiply to make a negative.",
    },
  ],
  problem: {
    title: "The ramp",
    context: "On a plan, a ramp has gradient 2 and goes through $(3, 11)$.",
    find: "Its equation.",
    steps: [
      { step: "Write $y = mx + c$ with the gradient in", result: "$y = 2x + c$" },
      { step: "Put in the point's x and y", result: "$11 = 2(3) + c$" },
      { step: "Solve for c", result: "$c = 5$: $y = 2x + 5$" },
    ],
    answer: "$y = 2x + 5$",
  },
  nonExample: {
    text: "Gradient 2 through $(0, 5)$.",
    why: "$(0, 5)$ is on the y-axis: c is 5 straight away. No solving.",
  },
  hinge: {
    prompt: "Gradient 5 through $(-1, 2)$. Then c is…",
    options: [
      { text: "−3", means: "Took 5 instead of adding." },
      { text: "7", correct: true, means: "$2 = -5 + c$." },
      { text: "−7", means: "Lost both signs." },
    ],
  },
  faded: [
    {
      problem: "Gradient 3 through $(1, 7)$.",
      steps: [
        { step: "Substitute", result: "$7 = 3 + c$" },
        { step: "Solve", result: "$c = 4$: $y = 3x + 4$" },
      ],
      answer: "$y = 3x + 4$",
    },
    {
      problem: "Gradient −2 through $(3, 0)$.",
      steps: [
        { step: "Substitute", result: "$0 = -6 + c$" },
        { step: "Solve", result: "$c = 6$: $y = -2x + 6$" },
      ],
      answer: "$y = -2x + 6$",
    },
    {
      problem: "Gradient 4 through $(-2, 1)$.",
      steps: [
        { step: "Write", result: "$y = 4x + c$" },
        { step: "Substitute", result: "$1 = -8 + c$" },
        { step: "Solve", result: "$c = 9$: $y = 4x + 9$" },
      ],
      answer: "$y = 4x + 9$",
    },
  ],
  youDo: {
    problem: "Gradient −3 through $(2, 1)$.",
    steps: [
      { step: "Write $y = mx + c$ with the gradient in", result: "$y = -3x + c$" },
      { step: "Put in the point's x and y", result: "$1 = -6 + c$" },
      { step: "Solve for c", result: "$c = 7$: $y = -3x + 7$" },
    ],
    answer: "$y = -3x + 7$",
  },
  change: [
    {
      prompt: "Gradient 4 through $(2, 1)$: c?",
      answer: "−7",
      vary: (r) => {
        const [m, x, y] = [r.int(2, 6), r.int(1, 5), r.int(-5, 9)];
        return { prompt: `Gradient ${m} through $(${x}, ${y})$: c?`, answer: tn(y - m * x) };
      },
    },
    {
      prompt: "Gradient 4 through $(-2, 1)$?",
      changed: "Negative x.",
      answer: "9",
      vary: (r) => {
        const [m, x, y] = [r.int(2, 6), r.int(-5, -1), r.int(-5, 9)];
        return { prompt: `Gradient ${m} through $(${x}, ${y})$: c?`, answer: tn(y - m * x) };
      },
    },
    {
      prompt: "Gradient −4 through $(-2, 1)$?",
      changed: "Negative gradient.",
      answer: "−7",
      vary: (r) => {
        const [m, x, y] = [r.int(-6, -2), r.int(-5, -1), r.int(-5, 9)];
        return { prompt: `Gradient ${tn(m)} through $(${x}, ${y})$: c?`, answer: tn(y - m * x) };
      },
    },
    {
      prompt: "Gradient −4 through $(2, 1)$?",
      changed: "Positive x.",
      answer: "9",
      vary: (r) => {
        const [m, x, y] = [r.int(-6, -2), r.int(1, 5), r.int(-5, 9)];
        return { prompt: `Gradient ${tn(m)} through $(${x}, ${y})$: c?`, answer: tn(y - m * x) };
      },
    },
    {
      prompt: "Gradient 0 through $(2, 1)$?",
      changed: "Flat.",
      answer: "1",
      vary: (r) => {
        const [x, y] = [r.int(-5, 9), r.int(-9, 9)];
        return { prompt: `Gradient 0 through $(${x}, ${y})$: c?`, answer: tn(y) };
      },
    },
  ],
  unknown: [
    { prompt: "The first step after writing $y = mx + c$?", answer: "Put in the point's x and y" },
    {
      prompt: "$y = 2x + c$ goes through $(4, 3)$. Find c.",
      answer: "−5",
      vary: (r) => {
        const [m, x, y] = [r.int(2, 6), r.int(1, 6), r.int(-5, 9)];
        return {
          prompt: `$y = ${m}x + c$ goes through $(${x}, ${y})$. Find c.`,
          answer: tn(y - m * x),
        };
      },
    },
    {
      prompt: "A line through $(0, -2)$ with gradient 6?",
      answer: "$y = 6x - 2$",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(-9, 9)];
        if (c === 0) reject();
        return {
          prompt: `A line through $(0, ${c})$ with gradient ${m}?`,
          answer: `$y = ${poly([m, "x"], [c, ""])}$`,
        };
      },
    },
    {
      prompt: "$y = mx + 1$ goes through $(2, 7)$. Find m.",
      answer: "3",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 6), r.int(1, 9), r.int(1, 5)];
        return {
          prompt: `$y = mx + ${c}$ goes through $(${x}, ${m * x + c})$. Find m.`,
          answer: `${m}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A taxi charges £2 a mile. A 4-mile ride costs £11. The line?",
      steps: [
        { step: "Substitute", result: "$11 = 2(4) + c$" },
        { step: "Solve", result: "$C = 2m + 3$" },
      ],
      answer: "$C = 2m + 3$",
    },
    {
      problem: "A plant grows 3 cm a week. After 2 weeks it's 10 cm. Its line?",
      steps: [
        { step: "Substitute", result: "$10 = 3(2) + c$" },
        { step: "Solve", result: "$h = 3w + 4$" },
      ],
      answer: "$h = 3w + 4$",
    },
  ],
  exit: [
    { prompt: "Gradient 3 through $(1, 7)$", answer: "$y = 3x + 4$" },
    { prompt: "Gradient −2 through $(3, 0)$", answer: "$y = -2x + 6$" },
    {
      prompt: "A tank fills 5 litres a minute. After 2 minutes it holds 16 litres. Its line?",
      answer: "$V = 5t + 6$",
    },
  ],
};

const twoPoints: TeachPlan = {
  lesson: "gf-straight-line/two-points",
  preflight: [
    {
      prompt: "Work out $\\frac{13 - 7}{5 - 2}$.",
      answer: "2",
      reteach: "Top first: 6. Bottom: 3. Then $6 \\div 3$.",
    },
    { prompt: "Solve $7 = 4 + c$.", answer: "3", reteach: "Take 4 from both sides: $c = 7 - 4$." },
    {
      prompt: "Work out $\\frac{0 - 6}{4 - 1}$.",
      answer: "−2",
      reteach: "$-6 \\div 3$: different signs give a negative.",
    },
  ],
  problem: {
    title: "Two readings",
    context:
      "A taxi meter reads £7 after 2 miles and £13 after 5 miles. The graph is a straight line.",
    find: "Its equation.",
    steps: [
      { step: "Gradient: change in y ÷ change in x", result: "$\\frac{13 - 7}{5 - 2} = 2$" },
      { step: "Put one point into $y = mx + c$", result: "$7 = 2(2) + c$" },
      { step: "Solve for c", result: "$c = 3$: $y = 2x + 3$" },
    ],
    answer: "$y = 2x + 3$",
  },
  nonExample: {
    text: "Through $(0, 5)$ and $(1, 8)$.",
    why: "$(0, 5)$ is on the y-axis: c is 5 at once. Only the gradient needs working.",
  },
  hinge: {
    prompt: "Points $(2, 3)$ and $(4, 11)$: m is 4. Then c is…",
    options: [
      { text: "11", means: "Added 8 instead of taking it away." },
      { text: "−5", correct: true, means: "$3 = 8 + c$." },
      { text: "3", means: "Used the y-value as c." },
    ],
  },
  faded: [
    {
      problem: "The gradient through $(1, 3)$ and $(3, 7)$.",
      steps: [
        { step: "Changes", result: "4 up, 2 across" },
        { step: "Divide", result: "2" },
      ],
      answer: "2",
    },
    {
      problem: "The line through $(1, 5)$ and $(2, 8)$.",
      steps: [
        { step: "Gradient", result: "3" },
        { step: "Solve $5 = 3 + c$", result: "$y = 3x + 2$" },
      ],
      answer: "$y = 3x + 2$",
    },
    {
      problem: "The line through $(1, 5)$ and $(2, 3)$.",
      steps: [
        { step: "Gradient", result: "$\\frac{3 - 5}{2 - 1} = -2$" },
        { step: "Substitute", result: "$5 = -2 + c$" },
        { step: "Solve", result: "$y = -2x + 7$" },
      ],
      answer: "$y = -2x + 7$",
    },
  ],
  youDo: {
    problem: "The line through $(2, 1)$ and $(5, 10)$.",
    steps: [
      { step: "Gradient: change in y ÷ change in x", result: "$\\frac{9}{3} = 3$" },
      { step: "Put one point into $y = mx + c$", result: "$1 = 6 + c$" },
      { step: "Solve for c", result: "$c = -5$: $y = 3x - 5$" },
    ],
    answer: "$y = 3x - 5$",
  },
  change: [
    {
      prompt: "$(1, 5)$ and $(2, 7)$",
      answer: "$y = 2x + 3$",
      vary: (r) => {
        const [m, c] = [r.int(2, 6), r.int(1, 9)];
        return { prompt: `$(1, ${m + c})$ and $(2, ${2 * m + c})$`, answer: `$y = ${m}x + ${c}$` };
      },
    },
    {
      prompt: "$(1, 5)$ and $(2, 8)$",
      changed: "8.",
      answer: "$y = 3x + 2$",
      vary: (r) => {
        const [m, c] = [r.int(2, 6), r.int(1, 9)];
        return { prompt: `$(1, ${m + c})$ and $(2, ${2 * m + c})$`, answer: `$y = ${m}x + ${c}$` };
      },
    },
    {
      prompt: "$(0, 5)$ and $(1, 8)$",
      changed: "On the axis.",
      answer: "$y = 3x + 5$",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$(0, ${c})$ and $(1, ${m + c})$`, answer: `$y = ${m}x + ${c}$` };
      },
    },
    {
      prompt: "$(1, 5)$ and $(2, 3)$",
      changed: "Going down.",
      answer: "$y = -2x + 7$",
      vary: (r) => {
        const [m, c] = [r.int(2, 4), r.int(9, 15)];
        return { prompt: `$(1, ${c - m})$ and $(2, ${c - 2 * m})$`, answer: `$y = -${m}x + ${c}$` };
      },
    },
    {
      prompt: "$(1, 5)$ and $(3, 5)$",
      changed: "Same y.",
      answer: "$y = 5$",
      vary: (r) => {
        const [[a, b], k] = [draw(r, range(-3, 6), 2, (p, q) => p < q), r.int(-9, 9)];
        return { prompt: `$(${a}, ${k})$ and $(${b}, ${k})$`, answer: `$y = ${k}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "The gradient through $(1, 6)$ and $(4, 0)$?",
      answer: "−2",
      vary: (r) => {
        const [m, x, d, y] = [r.int(-5, -1), r.int(0, 4), r.int(1, 4), r.int(0, 9)];
        return {
          prompt: `The gradient through $(${x}, ${y - m * d})$ and $(${x + d}, ${y})$?`,
          answer: tn(m),
        };
      },
    },
    {
      prompt: "A line with gradient 2 goes through $(1, 3)$ and $(4, \\square)$. Find □.",
      answer: "9",
      vary: (r) => {
        const [m, x, y, d] = [r.int(2, 5), r.int(0, 5), r.int(0, 9), r.int(2, 5)];
        return {
          prompt: `A line with gradient ${m} goes through $(${x}, ${y})$ and $(${x + d}, \\square)$. Find □.`,
          answer: `${y + m * d}`,
        };
      },
    },
    { prompt: "Does it matter which point you use for c?", answer: "No: both give the same" },
    {
      prompt: "Gradient through $(0, 0)$ and $(5, 15)$?",
      answer: "3",
      vary: (r) => {
        const [m, a] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `Gradient through $(0, 0)$ and $(${a}, ${m * a})$?`, answer: `${m}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A phone bill is £15 for 100 minutes and £25 for 300 minutes. The line?",
      steps: [
        { step: "Gradient", result: "$\\frac{10}{200} = 0.05$" },
        { step: "Solve $15 = 5 + c$", result: "$C = 0.05m + 10$" },
      ],
      answer: "$C = 0.05m + 10$",
    },
    {
      problem: "A spring is 12 cm with 2 kg and 18 cm with 5 kg. Its line?",
      steps: [
        { step: "Gradient", result: "2 cm per kg" },
        { step: "Solve $12 = 4 + c$", result: "$L = 2m + 8$" },
      ],
      answer: "$L = 2m + 8$",
    },
  ],
  exit: [
    { prompt: "Gradient through $(1, 3)$ and $(3, 7)$", answer: "2" },
    { prompt: "Line through $(0, 5)$ and $(1, 8)$", answer: "$y = 3x + 5$" },
    {
      prompt: "A plumber charges £50 for 1 hour and £80 for 2 hours. The line?",
      answer: "$C = 30h + 20$",
    },
  ],
};

const gradients: TeachPlan = {
  lesson: "gf-straight-line/gradients",
  preflight: [
    {
      prompt: "Work out $60 \\div 5$.",
      answer: "12",
      reteach: "How many 5s in 60? Count in fives: 12.",
    },
    {
      prompt: "A line slopes down left to right. Its gradient is…",
      answer: "negative",
      reteach: "Going down as you go right: a negative gradient.",
    },
    {
      prompt: "Work out $20 - 50$.",
      answer: "−30",
      reteach: "Start at 20, go down 50: past zero to −30.",
    },
  ],
  problem: {
    title: "Filling a bath",
    context: "A bath fills from 20 litres to 80 litres in 5 minutes, at a steady rate.",
    find: "The gradient of its graph, and what it means.",
    steps: [
      { step: "Pick two points on the line", result: "$(0, 20)$, $(5, 80)$" },
      { step: "Change in y ÷ change in x", result: "$\\frac{60}{5} = 12$" },
      { step: "Give it units", result: "12 litres per minute" },
    ],
    answer: "12: it fills at 12 litres a minute",
  },
  nonExample: {
    text: "A curve showing a car speeding up.",
    why: "A curve has no single gradient: the rate keeps changing.",
  },
  hinge: {
    prompt: "The gradient from $(0, 50)$ to $(10, 20)$ is…",
    options: [
      { text: "3", means: "Lost the sign: y went down." },
      { text: "−3", correct: true, means: "$-30 \\div 10$." },
      { text: "−0.33", means: "Divided across by up." },
    ],
  },
  faded: [
    {
      problem: "The gradient from $(0, 2)$ to $(4, 10)$.",
      steps: [
        { step: "Changes", result: "8 up; 4 across" },
        { step: "Divide", result: "2" },
      ],
      answer: "2",
    },
    {
      problem: "The gradient from $(0, 8)$ to $(2, 0)$.",
      steps: [
        { step: "Changes", result: "−8; 2" },
        { step: "Divide", result: "−4" },
      ],
      answer: "−4",
    },
    {
      problem: "Distance (km) against time (h) has gradient 40. What does it mean?",
      steps: [
        { step: "Units", result: "km per hour" },
        { step: "So", result: "a speed" },
        { step: "Say it", result: "40 km/h" },
      ],
      answer: "40 km per hour",
    },
  ],
  youDo: {
    problem: "A phone battery drops from 90% to 30% in 4 hours, steadily. Gradient and meaning?",
    steps: [
      { step: "Pick two points on the line", result: "$(0, 90)$, $(4, 30)$" },
      { step: "Change in y ÷ change in x", result: "$\\frac{-60}{4} = -15$" },
      { step: "Give it units", result: "−15% per hour" },
    ],
    answer: "−15: it loses 15% an hour",
  },
  change: [
    {
      prompt: "$(0, 50)$ to $(10, 90)$",
      answer: "4",
      vary: (r) => {
        const [b, m, a] = [10 * r.int(1, 9), r.int(2, 8), r.pick([5, 10, 20])];
        return { prompt: `$(0, ${b})$ to $(${a}, ${b + m * a})$`, answer: `${m}` };
      },
    },
    {
      prompt: "$(0, 50)$ to $(5, 90)$",
      changed: "Less across.",
      answer: "8",
      vary: (r) => {
        const [b, m, a] = [10 * r.int(1, 9), r.int(2, 8), r.pick([5, 10, 20])];
        return { prompt: `$(0, ${b})$ to $(${a}, ${b + m * a})$`, answer: `${m}` };
      },
    },
    {
      prompt: "$(0, 50)$ to $(20, 90)$",
      changed: "More across.",
      answer: "2",
      vary: (r) => {
        const [b, m, a] = [10 * r.int(1, 9), r.int(2, 8), r.pick([5, 10, 20])];
        return { prompt: `$(0, ${b})$ to $(${a}, ${b + m * a})$`, answer: `${m}` };
      },
    },
    {
      prompt: "$(0, 50)$ to $(10, 30)$",
      changed: "Going down.",
      answer: "−2",
      vary: (r) => {
        const [m, a] = [r.int(1, 4), r.pick([5, 10])];
        const b = 10 * r.int(5, 9);
        return { prompt: `$(0, ${b})$ to $(${a}, ${b - m * a})$`, answer: tn(-m) };
      },
    },
    {
      prompt: "$(0, 50)$ to $(10, 50)$",
      changed: "Flat.",
      answer: "0",
      vary: (r) => {
        const [b, a] = [10 * r.int(1, 9), r.pick([5, 10, 20])];
        return { prompt: `$(0, ${b})$ to $(${a}, ${b})$`, answer: "0" };
      },
    },
  ],
  unknown: [
    {
      prompt: "A cost graph (£ against kg) has gradient 3. It means…",
      answer: "£3 per kg",
      vary: (r) => {
        const [[unit, per], m] = [
          r.pick([
            ["kg", "kg"],
            ["hours", "hour"],
            ["miles", "mile"],
            ["litres", "litre"],
          ] as const),
          r.int(2, 9),
        ];
        return {
          prompt: `A cost graph (£ against ${unit}) has gradient ${m}. It means…`,
          answer: `£${m} per ${per}`,
        };
      },
    },
    {
      prompt: "Steeper line: gradient 2 or −5?",
      answer: "−5",
      vary: (r) => {
        const [[a, b], neg] = [draw(r, range(1, 9), 2, (p, q) => p < q), r.bool()];
        const steep = neg ? -b : b;
        const flat = neg ? a : -a;
        const [s, t] = r.bool() ? [flat, steep] : [steep, flat];
        return { prompt: `Steeper line: gradient ${tn(s)} or ${tn(t)}?`, answer: tn(steep) };
      },
    },
    {
      prompt: "From $(0, 10)$ with gradient 4, y at $x = 3$?",
      answer: "22",
      vary: (r) => {
        const [c, m, x] = [r.int(1, 20), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `From $(0, ${c})$ with gradient ${m}, y at $x = ${x}$?`,
          answer: `${c + m * x}`,
        };
      },
    },
    { prompt: "A flat line's gradient?", answer: "0" },
  ],
  contexts: [
    {
      problem: "A car's fuel drops 6 litres every 100 km. The gradient, in litres per km?",
      steps: [
        { step: "Change ÷ change", result: "$-6 \\div 100$" },
        { step: "So", result: "−0.06" },
      ],
      answer: "−0.06 litres per km",
    },
    {
      problem: "A plant is 4 cm, then 16 cm after 6 weeks. The gradient means?",
      steps: [
        { step: "Gradient", result: "$12 \\div 6 = 2$" },
        { step: "Units", result: "cm per week" },
      ],
      answer: "It grows 2 cm a week",
    },
  ],
  exit: [
    { prompt: "Gradient: $(0, 2)$ to $(4, 10)$", answer: "2" },
    { prompt: "Gradient: $(0, 8)$ to $(2, 0)$", answer: "−4" },
    {
      prompt: "Distance (km) against time (h) has gradient 60. It means…",
      answer: "60 km per hour",
    },
  ],
};

const intercepts: TeachPlan = {
  lesson: "gf-straight-line/intercepts",
  preflight: [
    {
      prompt: "Where does $y = 3x + 7$ cross the y-axis?",
      answer: "$(0, 7)$",
      reteach: "On the y-axis, $x = 0$: so $y = 7$.",
    },
    {
      prompt: "$y = 3x + 7$. Find y when $x = 0$.",
      answer: "7",
      reteach: "$3 \\times 0 = 0$, so only the 7 is left.",
    },
    { prompt: "Solve $4x = 8$.", answer: "2", reteach: "Divide both sides by 4." },
  ],
  problem: {
    title: "The plumber",
    context: "A plumber charges £50 for 1 hour and £80 for 2 hours. The graph is straight.",
    find: "What it costs before any work starts.",
    steps: [
      { step: "Gradient", result: "£30 per hour" },
      { step: "y-intercept: put $x = 0$", result: "$50 = 30(1) + c$, $c = 20$" },
      { step: "In real life, the y-intercept is the start", result: "£20 call-out" },
    ],
    answer: "£20: the call-out charge",
  },
  nonExample: {
    text: "Apples at £2 a kg: $C = 2k$.",
    why: "The line goes through $(0, 0)$: nothing to pay for 0 kg. No fixed charge.",
  },
  hinge: {
    prompt: "Where does $y = 4x - 8$ cross the x-axis?",
    options: [
      { text: "$x = -2$", means: "Took 8 instead of adding." },
      { text: "$x = 2$", correct: true, means: "$4x = 8$." },
      { text: "$y = -8$", means: "That's the y-intercept." },
    ],
  },
  faded: [
    {
      problem: "The y-intercept of $y = 5x - 3$.",
      steps: [
        { step: "Put $x = 0$", result: "$y = -3$" },
        { step: "Point", result: "$(0, -3)$" },
      ],
      answer: "$(0, -3)$",
    },
    {
      problem: "The x-intercept of $y = 2x - 10$.",
      steps: [
        { step: "Put $y = 0$", result: "$2x = 10$" },
        { step: "Solve", result: "$(5, 0)$" },
      ],
      answer: "$(5, 0)$",
    },
    {
      problem: "The x-intercept of $y = 10 - 5x$.",
      steps: [
        { step: "Put $y = 0$", result: "$0 = 10 - 5x$" },
        { step: "Add 5x", result: "$5x = 10$" },
        { step: "Solve", result: "$(2, 0)$" },
      ],
      answer: "$(2, 0)$",
    },
  ],
  youDo: {
    problem:
      "A candle is $h = 24 - 3t$ cm after t hours. Find both intercepts, and say what they mean.",
    steps: [
      { step: "y-intercept: put $t = 0$", result: "24: its height at the start" },
      { step: "x-intercept: put $h = 0$ and solve", result: "$3t = 24$, $t = 8$" },
      { step: "In real life", result: "it burns out after 8 hours" },
    ],
    answer: "24 cm at the start; gone after 8 hours",
  },
  change: [
    {
      prompt: "x-intercept of $y = 5x - 10$?",
      answer: "2",
      vary: (r) => {
        const [m, k] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `x-intercept of $y = ${m}x - ${m * k}$?`, answer: `${k}` };
      },
    },
    {
      prompt: "Of $y = 5x + 10$?",
      changed: "Plus.",
      answer: "−2",
      vary: (r) => {
        const [m, k] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `x-intercept of $y = ${m}x + ${m * k}$?`, answer: tn(-k) };
      },
    },
    {
      prompt: "Of $y = 10 - 5x$?",
      changed: "Minus 5x.",
      answer: "2",
      vary: (r) => {
        const [m, k] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `x-intercept of $y = ${m * k} - ${m}x$?`, answer: `${k}` };
      },
    },
    {
      prompt: "Of $y = 5x$?",
      changed: "No c.",
      answer: "0",
      vary: (r) => {
        const m = r.int(2, 12);
        return { prompt: `x-intercept of $y = ${m}x$?`, answer: "0" };
      },
    },
    {
      prompt: "Of $y = 5x - 12$?",
      changed: "12.",
      answer: "2.4",
      vary: (r) => {
        const [m, c] = [r.pick([2, 4, 5, 8, 10]), r.int(3, 30)];
        if (c % m === 0) reject();
        return { prompt: `x-intercept of $y = ${m}x - ${c}$?`, answer: tn(c / m) };
      },
    },
  ],
  unknown: [
    {
      prompt: "A taxi: $C = 2d + 3$. The 3 is…",
      answer: "The fixed charge",
      vary: (r) => {
        const [m, c] = [r.int(2, 5), r.int(2, 9)];
        if (m === c) reject();
        return { prompt: `A taxi: $C = ${m}d + ${c}$. The ${c} is…`, answer: "The fixed charge" };
      },
    },
    {
      prompt: "$y = 3x + c$ crosses the y-axis at $(0, -4)$. Find c.",
      answer: "−4",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(-9, 9)];
        return {
          prompt: `$y = ${m}x + c$ crosses the y-axis at $(0, ${c})$. Find c.`,
          answer: tn(c),
        };
      },
    },
    {
      prompt: "$y = 2x + c$ crosses the x-axis at $(3, 0)$. Find c.",
      answer: "−6",
      vary: (r) => {
        const [m, k] = [r.int(2, 6), r.int(1, 9)];
        return {
          prompt: `$y = ${m}x + c$ crosses the x-axis at $(${k}, 0)$. Find c.`,
          answer: tn(-m * k),
        };
      },
    },
    {
      prompt: "Which line passes through the origin: $y = 4x$ or $y = x + 4$?",
      answer: "$y = 4x$",
      vary: (r) => {
        const k = r.int(2, 12);
        const [a, b] = r.bool() ? [`y = ${k}x`, `y = x + ${k}`] : [`y = x + ${k}`, `y = ${k}x`];
        return {
          prompt: `Which line passes through the origin: $${a}$ or $${b}$?`,
          answer: `$y = ${k}x$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A gym costs $C = 25m + 40$. What is the 40?",
      steps: [
        { step: "Put $m = 0$", result: "£40" },
        { step: "So", result: "the joining fee" },
      ],
      answer: "The joining fee",
    },
    {
      problem: "A tank drains: $V = 200 - 25t$ litres. When is it empty?",
      steps: [
        { step: "Put $V = 0$", result: "$25t = 200$" },
        { step: "Solve", result: "8" },
      ],
      answer: "After 8 minutes",
    },
  ],
  exit: [
    { prompt: "y-intercept of $y = 5x - 3$", answer: "$(0, -3)$" },
    { prompt: "x-intercept of $y = 2x - 10$", answer: "$(5, 0)$" },
    {
      prompt: "A hire van costs $C = 0.5m + 30$. What does the 30 mean?",
      answer: "The fixed charge before any miles",
    },
  ],
};

export const gfStraightLinePlans: TeachPlan[] = [
  functions,
  plotLines,
  parallel,
  pointGradient,
  twoPoints,
  gradients,
  intercepts,
];

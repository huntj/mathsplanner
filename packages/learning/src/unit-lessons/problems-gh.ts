// GCSE Higher's real-world problems: each stepped lesson starts with one and asks it again just
// before the exit check. See `Problem` in stepped.ts. Where a lesson's own last question was an
// exam question, the problem gives it a real-world story with the same numbers. The circle
// theorems had no real-life question, so theirs are new, drawn from the numbers like the lessons'.
import { choose, typed } from "./build.ts";
import { circlePic } from "./circle-pictures.ts";
import type { Problem } from "./stepped.ts";
import type { Point } from "./types.ts";

const rad = (d: number) => (d * Math.PI) / 180;
const P = (x: number, y: number): Point => ({ x, y });

/** The pond paths: two tangents from the gate P, meeting at 50°, touch a circle of radius 2.4. */
const half = (180 - 50) / 2;
const gate = P(2.4 / Math.cos(rad(half)), 0);

export const ghProblems: Record<string, Problem> = {
  // Counting, surds and indices.
  "gh-surds/product-rule": {
    title: "The bike lock",
    text: [
      "A bike lock has 4 wheels, each with the digits 0 to 9. No digit can be used twice.",
      "How many codes are there?",
    ],
    back: { text: "A 4-wheel lock, digits 0–9, no repeats. How many codes?" },
  },
  "gh-surds/estimate": {
    title: "The square rug",
    text: [
      "A square rug has an area of 50 m². There's no calculator.",
      "About how long is each side?",
    ],
    back: { text: "A square rug is 50 m². Estimate its side, to 1 d.p." },
  },
  "gh-surds/fractional-indices": {
    title: "The cube tank",
    text: [
      "A cube-shaped tank holds 8 m³. The area of one face is $8^{2/3}$ m².",
      "What is that, exactly?",
    ],
    back: { text: "One face is $8^{2/3}$ m². Work out $8^{2/3}$." },
  },
  "gh-surds/simplify-surds": {
    title: "The exact diagonal",
    text: [
      "A square tile has sides of 5 cm. A builder needs the exact length of its diagonal.",
      "What is it, as a surd?",
    ],
    back: { text: "A square tile has side 5 cm. Its diagonal, as a surd?" },
  },
  "gh-surds/exact-surds": {
    title: "The label",
    text: ["A label is $(3 + \\sqrt2)$ cm by $(3 - \\sqrt2)$ cm.", "What is its exact area?"],
    back: { text: "A rectangle is $3 + \\sqrt2$ by $3 - \\sqrt2$. Its area?" },
  },
  "gh-surds/rationalise": {
    title: "The scale factor",
    text: [
      "A design program scales a logo by $\\frac{1}{3 + \\sqrt2}$. It can't take a surd on the bottom.",
      "How else can we write it?",
    ],
    back: { text: "Rationalise the scale factor $\\frac{1}{3 + \\sqrt2}$." },
  },

  // Algebra.
  "gh-expressions/identities": {
    title: "The square lawn",
    text: [
      "A garden's area is $x^2 + 6x + 11$ m². A designer wants it as a square plus a bit: $(x + a)^2 + b$.",
      "What are a and b?",
    ],
    back: { text: "$(x + a)^2 + b \\equiv x^2 + 6x + 11$. Find $a$ and $b$." },
  },
  "gh-expressions/proof": {
    title: "Square patios",
    text: [
      "Square patios 3 by 3 and 5 by 5 use 9 and 25 slabs: 16 more. Sizes 5 and 7 differ by 24.",
      "Is it always a multiple of 8?",
    ],
    back: { text: "Prove the difference of two consecutive odd squares is a multiple of 8." },
  },
  "gh-expressions/three-binomials": {
    title: "The box",
    text: [
      "A box is $(x + 1)$ cm by $(x + 2)$ cm by $(x + 3)$ cm.",
      "What is its volume, without brackets?",
    ],
    back: { text: "A cuboid is $x + 1$ by $x + 2$ by $x + 3$. The $x$ term:" },
  },
  "gh-expressions/factorise-ax2": {
    title: "The field",
    text: ["A rectangular field has an area of $2x^2 + 7x + 3$ m².", "How long are its sides?"],
    back: { text: "Factorise the field's area, $2x^2 + 7x + 3$." },
  },
  "gh-expressions/algebraic-fractions": {
    title: "Lawn and patio",
    text: [
      "A lawn is $x^2 - 9$ m². A patio is $x^2 + 5x + 6$ m².",
      "What fraction of the patio is the lawn, as simply as possible?",
    ],
    back: { text: "Simplify fully $\\frac{x^2 - 9}{x^2 + 5x + 6}$." },
  },
  "gh-expressions/surd-expressions": {
    title: "The tile",
    text: ["A square tile has sides of $(2 + \\sqrt3)$ cm.", "What is its exact area?"],
    back: { text: "Expand $(2 + \\sqrt3)^2$ as $a + b\\sqrt3$." },
  },

  // Transformations.
  "gh-transformations/negative-enlargement": {
    title: "The camera lens",
    text: [
      "A camera lens turns an image upside down through a point, and shrinks it.",
      "How do we describe that exactly?",
    ],
    back: { text: "Describe fully the single transformation mapping B to A." },
  },
  "gh-transformations/combined": {
    title: "Two flips",
    text: [
      "A flag is flipped in the x-axis, then in the y-axis.",
      "What single move does the same?",
    ],
    back: { text: "Describe fully the single transformation from A to C." },
  },
  "gh-transformations/area-volume-sf": {
    title: "Similar jugs",
    text: [
      "Two jugs are the same shape. The small one is 10 cm tall and holds 500 cm³. The large one is 20 cm tall.",
      "How much does it hold?",
    ],
    back: { text: "How much does the large jug hold?" },
  },

  // Fractions, decimals and bounds.
  "gh-fdp/recurring-to-fraction": {
    title: "The scales",
    text: [
      "Shop scales show 0.454545… kg of sweets.",
      "Is that exactly $\\frac{5}{11}$ kg? How can we prove it?",
    ],
    back: { text: "Prove $0.\\dot{4}\\dot{5} = \\frac{5}{11}$. The key line:" },
  },
  "gh-fdp/fraction-to-recurring": {
    title: "The pizza",
    text: ["A pizza is cut into 11 equal slices. You eat 3.", "What decimal of the pizza is that?"],
    back: { text: "Write $\\frac{3}{11}$ as a recurring decimal." },
  },
  "gh-fdp/bounds": {
    title: "The fastest possible",
    text: [
      "A runner covers 100 m, to the nearest metre, in 12.3 s, to 1 decimal place.",
      "What is the fastest she could have gone?",
    ],
    back: { text: "100 m (nearest m) in 12.3 s (1 d.p.). Upper bound of speed?" },
  },

  // Functions and quadratics.
  "gh-quadratics/functions": {
    title: "The taxi",
    text: [
      "A taxi costs $f(x) = 2x + 1$ pounds for x miles. You know the cost and want the miles.",
      "What function undoes it?",
    ],
    back: { text: "A taxi costs $f(x) = 2x + 1$ pounds. Find $f^{-1}(x)$." },
  },
  "gh-quadratics/perpendicular": {
    title: "At right angles",
    text: [
      "A road follows $y = 2x + 1$. A path meets it at right angles and passes through (2, 5).",
      "What is the path's equation?",
    ],
    back: { text: "A path meets $y = 2x + 1$ at right angles through (2, 5). Its equation?" },
  },
  "gh-quadratics/complete-square-solve": {
    title: "The drone",
    text: [
      "A drone's height is $x^2 + 6x + 4$ metres at time x. It is on the ground when that is 0.",
      "When, exactly?",
    ],
    back: { text: "Solve $x^2 + 6x + 4 = 0$ as $a \\pm \\sqrt b$." },
  },
  "gh-quadratics/formula": {
    title: "The slide",
    text: [
      "A curved slide follows $y = 2x^2 - 3x - 4$. It meets the ground where y = 0.",
      "Where, to 2 decimal places?",
    ],
    back: { text: "Solve $2x^2 - 3x - 4 = 0$ to 2 d.p." },
  },
  "gh-quadratics/rearrange-first": {
    title: "Two painters",
    text: [
      "Ali's part of a job takes $\\frac{3}{x}$ of a day, and Ben's $\\frac{2}{x + 1}$. Together they fill the day.",
      "What is x?",
    ],
    back: { text: "Solve $\\frac{3}{x} + \\frac{2}{x + 1} = 1$. The quadratic is" },
  },
  "gh-quadratics/turning-points": {
    title: "The skate ramp",
    text: ["A skate ramp follows $y = x^2 - 4x + 1$.", "Where is its lowest point?"],
    back: { text: "Write down the turning point of $y = x^2 - 4x + 1$." },
  },

  // Probability.
  "gh-probability/two-way": {
    title: "How pupils travel",
    text: [
      "A table shows how 150 pupils in Years 10 and 11 get to school. A Year 11 pupil is picked.",
      "What's the chance they walk?",
    ],
    back: { text: "A Year 11 pupil is chosen. Find the probability they walk." },
  },
  "gh-probability/trees": {
    title: "Rain and umbrellas",
    text: [
      "P(rain) is 0.4. If it rains, Mo takes an umbrella with probability 0.9. Mo has an umbrella.",
      "What's the chance it's raining?",
    ],
    back: { text: "Mo has an umbrella. Find the probability it is raining." },
  },
  "gh-probability/venn": {
    title: "Drama and music",
    text: [
      "A Venn diagram shows 50 pupils' clubs. A pupil from the music club is picked.",
      "What's the chance they do drama too?",
    ],
    back: { text: "A music club pupil is chosen. Find the probability they are also in drama." },
  },

  // Equations, inequalities and graphs.
  "gh-equations/from-graphs": {
    title: "Two savings pots",
    text: [
      "After x weeks, Ali has $2x - 1$ pounds and Ben has $5 - x$ pounds.",
      "When do they have the same?",
    ],
    back: { text: "Use the graph to solve $2x - 1 = 5 - x$." },
  },
  "gh-equations/linear-quadratic": {
    title: "The laser",
    text: [
      "A bowl's edge follows $y = x^2$. A laser beam follows $y = x + 2$.",
      "Where does the beam hit the bowl?",
    ],
    back: { text: "Solve $y = x^2$ and $y = x + 2$." },
  },
  "gh-equations/iteration": {
    title: "Closer and closer",
    text: [
      "An engineer needs x where $x^3 + 2x = 13$. No formula works, so she repeats a step to get closer.",
      "What is x, to 2 d.p.?",
    ],
    back: { text: "Iterate $x_{n+1} = \\sqrt[3]{13 - 2x_n}$. The root to 2 d.p.?" },
  },
  "gh-equations/regions": {
    title: "The field",
    text: [
      "A field R is where $y \\geq 1$, $x \\geq 1$ and $x + y \\leq 5$. A sheep stands at (2, 2).",
      "Is it in the field?",
    ],
    back: { text: "Is (2, 2) in R?" },
  },
  "gh-equations/quadratic-inequalities": {
    title: "Under the arch",
    text: [
      "A road runs under a bridge's arch where $x^2 - 9 < 0$.",
      "For which x is the road under the arch?",
    ],
    back: { text: "Solve $x^2 - 9 < 0$." },
  },
  "gh-equations/set-notation": {
    title: "Under the arch",
    text: [
      "The road is under the arch where $x^2 - 9 < 0$. The plan needs it in set notation.",
      "How do we write it?",
    ],
    back: { text: "Solve $x^2 - 9 < 0$. Give your answer in set notation." },
  },

  // Trigonometry.
  "gh-trigonometry/sine-rule": {
    title: "The sail",
    text: [
      "A triangular sail ABC has angles of 40° at A and 65° at B. Side AC is 8 cm on the plan.",
      "How long is BC?",
    ],
    back: { text: "Find BC to 3 significant figures." },
  },
  "gh-trigonometry/cosine-rule": {
    title: "The frame",
    text: [
      "A triangular frame has sides of 7 cm and 5 cm, with 60° between them.",
      "How long is the third side?",
    ],
    back: { text: "Find BC, to 3 s.f." },
  },
  "gh-trigonometry/any-triangle": {
    title: "The ship",
    text: [
      "A ship sails 12 km, turns through 90°, then sails 8 km.",
      "How far is it from where it started?",
    ],
    back: { text: "A ship sails 12 km, turns 90°, then 8 km. How far from the start?" },
  },
  "gh-trigonometry/trig-3d": {
    title: "The angle with the base",
    text: [
      "A box is 4 cm by 3 cm, and 12 cm tall. A straw runs corner to corner.",
      "What angle does it make with the base?",
    ],
    back: { text: "Find the angle between the diagonal and the base, to 1 d.p." },
  },
  "gh-trigonometry/pythagoras-3d": {
    title: "Will it fit?",
    text: ["A box is 4 cm by 3 cm by 12 cm.", "Will a 13.5 cm pencil fit inside?"],
    back: { text: "Will a 13.5 cm pencil fit?" },
  },
  "gh-trigonometry/area-sine": {
    title: "The garden plot",
    text: [
      "A triangular plot on a plan has sides 9 cm and 6 cm, with 50° between them. There's no height.",
      "What is its area?",
    ],
    back: { text: "A triangular plot of land. Find its area, to 3 s.f." },
  },

  // Sequences.
  "gh-sequences/geometric": {
    title: "Paper sizes",
    text: [
      "Paper sizes grow by $\\sqrt2$ each step: $\\sqrt2$, 2, $2\\sqrt2$, 4, …",
      "What are the next two?",
    ],
    back: { text: "$\\sqrt2, 2, 2\\sqrt2, 4, \\ldots$ Find the next two terms." },
  },
  "gh-sequences/quadratic-nth": {
    title: "Growing tiles",
    text: [
      "A tile pattern grows 4, 11, 22, 37, 56, … The gaps aren't the same.",
      "How many tiles in pattern 6?",
    ],
    back: { text: "Find the $n$th term. The 6th term?" },
  },
  "gh-sequences/iterative-processes": {
    title: "Saving and spending",
    text: [
      "Kai has £2000 earning 3% a year. After each year's interest, he takes out £100.",
      "How much is left after 3 years?",
    ],
    back: { text: "Find his balance after 3 years, to the nearest penny." },
  },

  // Graphs.
  "gh-graphs/exponential": {
    title: "Up or down?",
    text: [
      "A savings pot follows $y = 2^x$. A medicine in the blood follows $y = (\\frac12)^x$.",
      "Which goes down over time?",
    ],
    back: { text: "Which is decreasing?" },
  },
  "gh-graphs/trig-graphs": {
    title: "The big wheel",
    text: [
      "A big wheel's height follows a sine graph. At 30°, $\\sin 30° = 0.5$.",
      "At what other angle is the height the same?",
    ],
    back: { text: "$\\sin 30° = 0.5$. Another angle with the same sine?" },
  },
  "gh-graphs/transformations": {
    title: "The game curve",
    text: [
      "A game slides the curve $y = x^2$ to $y = (x - 2)^2$.",
      "Which way did it move, and how far?",
    ],
    back: { text: "From $y = x^2$ to $y = (x - 2)^2$: describe the move." },
  },
  "gh-graphs/exponential-context": {
    title: "Bacteria",
    text: [
      "A dish has 500 bacteria. They double every hour: $P = 500 \\times 2^t$.",
      "When do they first pass 10 000?",
    ],
    back: { text: "Bacteria: $P = 500 \\times 2^t$. When does it first pass 10 000?" },
  },
  "gh-graphs/gradients": {
    title: "How steep, right there?",
    text: [
      "A ball rolls $y = \\frac{x^2}{2}$ metres in x seconds. Its graph is a curve.",
      "How fast is it going at 2 seconds?",
    ],
    back: { text: "Estimate the curve's gradient where the tangent touches." },
  },
  "gh-graphs/areas": {
    title: "Distance from speed",
    text: [
      "A car speeds up from 0 to 20 m/s in 10 s, then holds 20 m/s for 20 s.",
      "How far does it go?",
    ],
    back: { text: "Find the area under the graph." },
  },
  "gh-graphs/velocity-time": {
    title: "What the graph tells you",
    text: [
      "A car's velocity–time graph rises for 10 s, then levels off.",
      "What is its acceleration at first? How far does it go?",
    ],
    back: { text: "The car's acceleration at first, and its total distance?" },
  },

  // Proportion.
  "gh-proportion/equations": {
    title: "Stopping distance",
    text: [
      "A car's braking distance is proportional to the square of its speed. At 20 mph it is 6 m.",
      "What is it at 50 mph?",
    ],
    back: { text: "Stopping distance $d = kv^2$. $d = 6$ m at 20 mph. $d$ at 50 mph?" },
  },
  "gh-proportion/graphs": {
    title: "More painters",
    text: [
      "The more painters help, the less time a wall takes. The graph of time against painters falls.",
      "What kind of proportion is it?",
    ],
    back: { text: "Which relationship does the falling curve show?" },
  },
  "gh-proportion/units": {
    title: "The carpet",
    text: [
      "A room is $x$ m by $2x$ m. The carpet shop prices by the cm².",
      "What is the area in cm²?",
    ],
    back: { text: "Write the area of $x$ m by $2x$ m in cm²." },
  },
  "gh-proportion/rates": {
    title: "Average and instant",
    text: [
      "A ball rolls down a ramp: $d = \\frac{t^2}{2}$ metres after t seconds.",
      "What is its average speed over 4 s? Its speed at 2 s?",
    ],
    back: { text: "Average speed over 4 s and speed at $t = 2$?" },
  },

  // Circles and vectors.
  "gh-circles/circle-equation": {
    title: "The pond",
    text: [
      "On a map grid, a round pond's edge is $x^2 + y^2 = 25$. A frog sits at (3, 4).",
      "Is it on the edge?",
    ],
    back: { text: "Is the marked point on it? Where does it cross the $y$-axis?" },
  },
  "gh-circles/tangent": {
    title: "The road by the pond",
    text: [
      "A straight road just touches the pond $x^2 + y^2 = 25$ at (3, 4).",
      "What is the road's equation?",
    ],
    back: { text: "Find the equation of the tangent at the marked point." },
  },
  "gh-circles/vector-proof": {
    title: "The tent frame",
    text: [
      "A tent's end is a triangle OAB. A bar joins the middles of OB and AB.",
      "Is the bar parallel to the ground, OA?",
    ],
    back: { text: "Prove MN is parallel to OA. The key line:" },
  },

  // Circle theorems: new questions, drawn from their numbers.
  "gh-circles/centre": {
    title: "The stage",
    text: [
      "In a round theatre, the stage runs from A to B. From the centre O, it spans 100°.",
      "What angle does it span from seat C, on the edge?",
    ],
    question: typed(
      "Real life",
      "The stage",
      "50",
      "Half the angle at the centre.",
      "$100 \\div 2 = 50°$. Every seat on that arc sees the stage at 50°.",
      {
        text: "What angle does the stage make at seat C?",
        unit: "°",
        wrong: [["200", "The angle at the centre is the bigger one: halve it."]],
        picture: circlePic({
          centre: true,
          on: { A: 220, B: 320, C: 90 },
          lines: ["OA", "OB", "CA", "CB"],
          angles: [
            ["AOB", "100°"],
            ["ACB", "?"],
          ],
        }),
      },
    ),
  },
  "gh-circles/semicircle": {
    title: "Finding a diameter",
    text: [
      "A carpenter puts the corner of a set square on the edge of a round table. Its sides cross the edge at A and B.",
      "What is AB?",
    ],
    question: choose(
      "Real life",
      "Finding a diameter",
      "A diameter",
      "The angle in a semicircle is 90°, so AB goes through the centre.",
      [
        ["A radius", "A radius goes from the centre to the edge. AB goes edge to edge."],
        [
          "A chord that misses the centre",
          "With a 90° corner at C, AB must go through the centre.",
        ],
      ],
      {
        text: "The set square's corner is at C. What is the dashed line AB?",
        picture: circlePic({
          on: { A: 200, B: 20, C: 110 },
          lines: ["CA", "CB"],
          dashed: ["AB"],
          angles: [["ACB", "90°"]],
        }),
      },
    ),
  },
  "gh-circles/same-segment": {
    title: "Two photographers",
    text: [
      "Two photographers stand at C and D on the edge of a round arena. Both aim at the goal AB. From C, it spans 35°.",
      "And from D?",
    ],
    question: typed(
      "Real life",
      "Two photographers",
      "35",
      "Both stand on AB, on the same side.",
      "35°: angles in the same segment are equal, wherever you stand on that arc.",
      {
        text: "What angle does the goal make at D?",
        unit: "°",
        wrong: [["70", "That's the angle at the centre. C and D are on the edge."]],
        picture: circlePic({
          on: { A: 235, B: 305, C: 120, D: 60 },
          lines: ["CA", "CB", "DA", "DB"],
          angles: [
            ["ACB", "35°"],
            ["ADB", "?"],
          ],
        }),
      },
    ),
  },
  "gh-circles/cyclic": {
    title: "The round lawn",
    text: [
      "Four lamp posts A, B, C and D stand on the edge of a round lawn, joined by paths. The path turns 70° at A.",
      "What angle at C?",
    ],
    question: typed(
      "Real life",
      "The round lawn",
      "110",
      "A and C are opposite corners.",
      "$180 - 70 = 110°$: opposite angles of a cyclic quadrilateral add up to 180°.",
      {
        text: "What angle do the paths make at C?",
        unit: "°",
        wrong: [["70", "Opposite angles add to 180°; they aren't equal."]],
        picture: circlePic({
          on: { A: 140, B: 250, C: 320, D: 30 },
          lines: ["AB", "BC", "CD", "DA"],
          angles: [
            ["DAB", "70°"],
            ["BCD", "?"],
          ],
        }),
      },
    ),
  },
  "gh-circles/tangents": {
    title: "The pond paths",
    text: [
      "Two straight paths from a gate P just touch a round pond at A and B. They meet at 50°. O is the pond's centre.",
      "What is angle AOB?",
    ],
    question: typed(
      "Real life",
      "The pond paths",
      "130",
      "Each path meets its radius at 90°.",
      "$360 - 90 - 90 - 50 = 130°$: a tangent meets a radius at 90°.",
      {
        text: "What is angle AOB, at the centre of the pond?",
        unit: "°",
        wrong: [["50", "That's the angle at the gate. Use the two right angles."]],
        picture: circlePic({
          r: 2.4,
          centre: true,
          on: { A: half, B: -half },
          off: { P: gate },
          lines: ["OA", "OB", "PA", "PB"],
          angles: [
            ["APB", "50°"],
            ["AOB", "?"],
          ],
        }),
      },
    ),
  },
  "gh-circles/alternate-segment": {
    title: "The roundabout",
    text: [
      "A straight road touches a roundabout at T. A path TA crosses it, at 50° to the road. A bench B is on the far edge.",
      "What is angle TBA?",
    ],
    question: typed(
      "Real life",
      "The roundabout",
      "50",
      "The other side of the chord TA.",
      "50°: the angle between a tangent and a chord equals the angle in the alternate segment.",
      {
        text: "What is angle TBA, at the bench?",
        unit: "°",
        wrong: [["130", "That's on the other side of the path. Look in the alternate segment."]],
        picture: circlePic({
          on: { T: 270, A: 10, B: 150 },
          lines: ["TA", "TB", "AB"],
          tangents: [{ at: "T", ends: ["R", "S"], len: 3 }],
          angles: [
            ["STA", "50°"],
            ["TBA", "?"],
          ],
        }),
      },
    ),
  },

  // Data.
  "gh-data/histograms": {
    title: "Homework times",
    text: [
      "A histogram shows pupils' homework times, in classes of different widths.",
      "About how many took over 20 minutes?",
    ],
    back: { text: "Homework times. Estimate how many took over twenty minutes." },
  },
  "gh-data/cumulative-frequency": {
    title: "Pupils' heights",
    text: [
      "A cumulative frequency graph shows the heights of 80 pupils.",
      "About how many are over 165 cm?",
    ],
    back: { text: "Pupils' heights. Estimate how many are over 165 cm." },
  },
  "gh-data/quartiles": {
    title: "The middle half",
    text: [
      "The same graph shows the heights of 80 pupils.",
      "What is the median height? How spread out is the middle half?",
    ],
    back: { text: "Estimate the median height and the IQR." },
  },
  "gh-data/box-plots": {
    title: "Two classes",
    text: [
      "Box plots show the test scores of classes 10A and 10B.",
      "Which class did better? Which was more consistent?",
    ],
    back: { text: "Two classes' test scores. Compare the two distributions." },
  },
};

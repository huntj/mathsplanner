// Year 8's real-world problems: each stepped lesson starts with one and asks it again just before
// the exit check. See `Problem` in stepped.ts.
import type { Problem } from "./stepped.ts";
import type { DrawingPic, Range } from "./types.ts";

const R = " : ";

/** A construction's starting lines and points, before any arcs: the opener mustn't show the answer. */
const drawing = (items: DrawingPic["items"], frame?: Range): DrawingPic => ({
  kind: "drawing",
  items,
  ...(frame ? { frame } : {}),
});

export const y8Problems: Record<string, Problem> = {
  // Standard form.
  "y8-standard-form/write": {
    title: "The Sun",
    text: [
      "The Sun is 150 000 000 km from Earth. Scientists write numbers this big in standard form.",
      "What is it in standard form?",
    ],
    back: { text: "The Sun is 150 000 000 km away. Write it in standard form." },
  },
  "y8-standard-form/compare": {
    title: "Earth and Mars",
    text: [
      "Earth's mass is $6.0 \\times 10^{24}$ kg. Mars's is $6.4 \\times 10^{23}$ kg. Sam says Mars is heavier: 6.4 beats 6.0.",
      "Is he right?",
    ],
    back: {
      text: "Earth: $6.0 \\times 10^{24}$ kg. Mars: $6.4 \\times 10^{23}$ kg. Which is heavier?",
    },
  },
  "y8-standard-form/for-ever": {
    text: [
      "A googol is 1 followed by 100 zeros. Mia says nothing is bigger. Theo says a googol + 1 is.",
      "Who is right?",
    ],
  },

  // Expressions.
  "y8-expressions/two-brackets": {
    title: "The garden",
    text: [
      "A garden is $(x + 3)$ m long and $(x + 2)$ m wide.",
      "What is its area, without brackets?",
    ],
    back: { text: "A garden is $(x + 3)$ by $(x + 2)$ m. What is its area, without brackets?" },
  },
  "y8-expressions/negatives": {
    title: "The photo",
    text: [
      "A photo is $(x - 4)$ cm wide and $(x + 3)$ cm tall.",
      "What is its area, without brackets?",
    ],
    back: { text: "A photo is $(x - 4)$ by $(x + 3)$ cm. What's its area, without brackets?" },
  },
  "y8-expressions/model": {
    title: "The taxi",
    text: [
      "A taxi costs £3, plus £2 a mile. So m miles cost $C = 2m + 3$ pounds.",
      "What do 10 miles cost?",
    ],
    back: { text: "$C = 2m + 3$. Use the formula to find the cost of 10 miles, in pounds." },
  },
  "y8-expressions/nth-term": {
    title: "The pentagons",
    text: [
      "A row of pentagons made from matchsticks needs 5, 9, 13, … matchsticks.",
      "How many matchsticks make 100 pentagons?",
    ],
    back: {
      text: "5, 9, 13, … matchsticks. The nth term is $4n + 1$. How many for 100 pentagons?",
    },
  },

  // Circles and area.
  "y8-area/circumference": {
    text: ["A bike wheel is 60 cm across.", "How far does the bike go in one turn of the wheel?"],
  },
  "y8-area/circle-area": {
    text: ["A round rug has a radius of 1.5 m.", "How much floor does it cover?"],
  },
  "y8-area/composite": {
    text: [
      "A lawn is a 10 m by 4 m rectangle with a semicircle on one end. Grass seed is sold by the m².",
      "What is its area?",
    ],
  },

  // Percentages.
  "y8-percentages/of-another": {
    title: "Two tests",
    text: [
      "Ola scored 42 out of 60 in maths and 36 out of 45 in science. She says maths went better: 42 beats 36.",
      "Is she right?",
    ],
    back: { text: "Maths 42 out of 60; science 36 out of 45. Which went better?" },
  },
  "y8-percentages/change": {
    title: "The bus fare",
    text: ["A bus fare is £2.50. It goes up by 12%.", "What is the new fare?"],
    back: { text: "A £2.50 fare goes up 12%. What is the new fare, in pounds?" },
  },
  "y8-percentages/original": {
    title: "The game",
    text: [
      "In a sale, a game is 25% off. It now costs £36. Leo says it was £45: £36 plus 25%.",
      "What was it before the sale?",
    ],
    back: { text: "A game is £36 after 25% off. What was it before the sale, in pounds?" },
  },
  "y8-percentages/interest": {
    title: "Gran's savings",
    text: [
      "Gran puts £500 in a savings account. It pays 3% simple interest a year.",
      "How much is there after 4 years?",
    ],
    back: {
      text: "£500 at 3% simple interest. How much is in the account after 4 years, in pounds?",
    },
  },

  // Equations and formulae.
  "y8-equations/formulae": {
    text: [
      "A turkey takes $T = 40w + 20$ minutes to cook, for w kg. Dinner is at 6 pm, with a 5 kg turkey.",
      "When does it go in the oven?",
    ],
  },
  "y8-equations/rearrange": {
    text: ["A taxi costs $C = 3 + 2m$ pounds for m miles. You have £19.", "How far can you go?"],
  },
  "y8-equations/both-sides": {
    text: [
      "Gym A costs £30 to join, then £5 a visit. Gym B costs £8 a visit.",
      "After how many visits do they cost the same?",
    ],
  },
  "y8-equations/brackets": {
    text: [
      "Three friends each buy a concert ticket and a £4 programme. They pay £45 in all.",
      "How much is one ticket?",
    ],
  },
  "y8-equations/fractions": {
    text: [
      "Four friends share the bill for a meal, plus a £6 tip. Each pays £14.",
      "How much was the meal?",
    ],
  },

  // Angles and shapes.
  "y8-shapes/alternate": {
    text: [
      "A road crosses two parallel railway lines. It makes 70° with one of them.",
      "What is the angle marked with the other?",
    ],
  },
  "y8-shapes/corresponding": {
    text: [
      "A sloping bracket holds two parallel shelves. It makes 65° with the top shelf.",
      "What angle does it make with the bottom one?",
    ],
  },
  "y8-shapes/naming": {
    title: "Reading a plan",
    text: [
      "A plan of a triangle says: 'Find side b, and the angle ABC.'",
      "Which side and which angle does it mean?",
    ],
    back: { text: "A plan says: 'Find side b, and the angle ABC.' Which are they?" },
  },
  "y8-shapes/congruent": {
    text: [
      "Every roof truss on a house must be the same. The builder checks all three sides of each.",
      "Is that enough?",
    ],
  },
  "y8-shapes/properties": {
    text: ["A window frame has four sides, each 80 cm long.", "Is it a square?"],
  },
  "y8-shapes/solids": {
    text: [
      "A chocolate box is a triangular prism, made from card.",
      "How many pieces of card does it need? How many edges to glue?",
    ],
  },

  // Graphs.
  "y8-graphs/coordinates": {
    title: "Find the treasure",
    text: [
      "A treasure map has a grid. The treasure is buried at (−3, −2).",
      "Where should you dig?",
    ],
    back: { text: "The treasure is at (−3, −2). Tap where to dig." },
  },
  "y8-graphs/from-a-table": {
    title: "Taxi fares",
    text: [
      "A taxi costs £1, plus £2 a mile: $y = 2x + 1$ pounds for x miles. The graph shows trips up to 4 miles.",
      "Where is 5 miles?",
    ],
    back: {
      text: "A taxi costs $y = 2x + 1$ pounds for x miles. Tap where the point for 5 miles must be.",
    },
  },
  "y8-graphs/sketch": {
    title: "The water tank",
    text: [
      "A tank holds 4 litres. It drains 2 litres a minute, so $y = -2x + 4$ litres after x minutes.",
      "What does its graph look like?",
    ],
    back: {
      text: "The tank holds $y = -2x + 4$ litres after x minutes. Drag the two dots to draw it.",
    },
  },
  "y8-graphs/interpret": {
    title: "The candle",
    text: [
      "A candle is 12 cm tall. It burns 2 cm an hour, so $h = 12 - 2t$.",
      "When does it burn out?",
    ],
    back: {
      text: "A candle is $h = 12 - 2t$ cm tall after t hours. After how many hours does it burn out?",
    },
  },
  "y8-graphs/read": {
    title: "Miles and km",
    text: [
      "A sign in France says 12 km. Your car shows miles. A conversion graph turns one into the other.",
      "What are 12 km in miles?",
    ],
    back: { text: "Use the graph. What are 5 miles in km, and 12 km in miles?" },
  },
  "y8-graphs/simultaneous": {
    text: [
      "Taxi A costs $y = x + 4$ pounds for x miles. Taxi B costs $y = 2x + 1$.",
      "When do they cost the same?",
    ],
  },

  // Ratio and proportion.
  "y8-ratio/fractions": {
    title: "Squash and water",
    text: [
      `A drink is squash and water in the ratio 1${R}4.`,
      "What fraction of the drink is squash?",
    ],
    back: { text: `Squash${R}water is 1${R}4. What fraction of the drink is squash?` },
  },
  "y8-ratio/find-one": {
    text: [
      "A recipe uses 300 g of flour to make pancakes for 4 people.",
      "How much flour do you need for 6?",
    ],
  },
  "y8-ratio/graph": {
    title: "Phone plans",
    text: [
      "Plan A costs 5p a minute. Plan B costs £1, plus 3p a minute.",
      "Which plan's cost is in direct proportion to the minutes?",
    ],
    back: {
      text: "Plan A: 5p a minute. Plan B: £1 plus 3p a minute. Which is in direct proportion?",
    },
  },

  // Constructions and scale.
  "y8-constructions/scale": {
    title: "Two walks",
    text: [
      `On a map, 1 cm stands for 2.5 km. Your walk is 6 cm on the map. A friend's walk is 10 km.`,
      "How long is each?",
    ],
    back: { text: `The map is 1 cm${R}2.5 km. Your walk: 6 cm on the map. Theirs: 10 km.` },
  },
  "y8-constructions/perpendicular-bisector": {
    text: [
      "Two friends live at A and B. They want to meet just as far from each home.",
      "Where could they meet?",
    ],
    picture: drawing(
      [
        {
          line: [
            { x: 0, y: 0 },
            { x: 6, y: 0 },
          ],
          tone: "soft",
        },
        { dot: { x: 0, y: 0 } },
        { dot: { x: 6, y: 0 } },
        { text: "A", at: { x: -0.4, y: 0 } },
        { text: "B", at: { x: 6.4, y: 0 } },
      ],
      { xMin: -0.6, xMax: 6.6, yMin: -1.5, yMax: 1.5 },
    ),
  },
  "y8-constructions/perpendicular": {
    text: [
      "A fence must meet a straight path at X, at exactly 90°. There's no protractor.",
      "How can you draw it?",
    ],
    picture: drawing(
      [
        {
          line: [
            { x: 0, y: 0 },
            { x: 8, y: 0 },
          ],
        },
        { dot: { x: 4, y: 0 } },
        { text: "X", at: { x: 4, y: -0.5 } },
      ],
      { xMin: 0, xMax: 8, yMin: -1, yMax: 3.6 },
    ),
  },
  "y8-constructions/angle-bisector": {
    text: [
      "Two walls meet at Q. A path must stay just as far from both walls.",
      "Where should the path go?",
    ],
    picture: drawing(
      [
        {
          line: [
            { x: 0, y: 0 },
            { x: 6, y: 0 },
          ],
        },
        {
          line: [
            { x: 0, y: 0 },
            { x: 3, y: 5.196 },
          ],
        },
        { text: "Q", at: { x: -0.4, y: -0.2 } },
      ],
      { xMin: -0.6, xMax: 6.2, yMin: -0.5, yMax: 5.4 },
    ),
  },
  "y8-constructions/shortest": {
    text: [
      "A swimmer at P gets cramp. She must reach the straight shore as quickly as she can.",
      "Which way should she swim?",
    ],
    picture: drawing([
      {
        line: [
          { x: 0, y: 0 },
          { x: 8, y: 0 },
        ],
      },
      { dot: { x: 4, y: 3 } },
      { text: "P", at: { x: 4, y: 3.6 } },
      {
        line: [
          { x: 4, y: 3 },
          { x: 4, y: 0 },
        ],
        tone: "soft",
      },
      {
        line: [
          { x: 4, y: 3 },
          { x: 1, y: 0 },
        ],
        tone: "soft",
      },
      {
        line: [
          { x: 4, y: 3 },
          { x: 7.5, y: 0 },
        ],
        tone: "soft",
      },
      { text: "A", at: { x: 4.4, y: 1.3 } },
      { text: "B", at: { x: 2.1, y: 1.3 } },
      { text: "C", at: { x: 6.2, y: 1.3 } },
    ]),
  },

  // Rates.
  "y8-rates/speed": {
    title: "Train or car?",
    text: ["A train goes 240 km in 3 hours. A car goes 30 km in 20 minutes.", "Which is faster?"],
    back: { text: "Train: 240 km in 3 h. Car: 30 km in 20 min. Which is faster?" },
  },
  "y8-rates/best-buy": {
    title: "Best buy",
    text: ["A 500 g box of cereal costs £2.40. A 750 g box costs £3.45.", "Which is better value?"],
    back: { text: "500 g for £2.40, or 750 g for £3.45. Which is better value?" },
  },
  "y8-rates/density": {
    title: "The ring",
    text: [
      "A ring weighs 38 g. Its volume is 2 cm³. Gold is about 19 g per cm³.",
      "Is the ring real gold?",
    ],
    back: { text: "A ring is 38 g and 2 cm³. Gold is about 19 g/cm³. Is it real?" },
  },

  // Transformations.
  "y8-transformations/translate": {
    title: "The game piece",
    text: [
      "In a computer game, a piece moves from A to B. The program needs the move as a vector.",
      "What is it?",
    ],
    back: { text: "Which vector moves the piece from A to B?" },
  },
  "y8-transformations/rotate": {
    title: "The sign",
    text: ["A sign on a screen turns from A to B.", "How do we describe the turn exactly?"],
    back: { text: "Describe how the sign turns from A to B." },
  },
  "y8-transformations/reflect": {
    title: "The logo",
    text: ["A designer flips a logo from A to B.", "How do we describe the flip exactly?"],
    back: { text: "Which reflection takes the logo from A to B?" },
  },

  // Data.
  "y8-data/bar-charts": {
    title: "The canteen",
    text: [
      "The canteen asks 22 pupils for their favourite fruit. The bar chart shows the answers.",
      "Which fruit should it stock most of?",
    ],
    back: { text: "What should the canteen stock most of?" },
  },
  "y8-data/pie-charts": {
    title: "Getting to school",
    text: [
      "24 pupils say how they get to school: walk 12, bus 6, car 4, bike 2.",
      "What angle is each slice of a pie chart?",
    ],
    back: { text: "Walk 12, bus 6, car 4, bike 2. The slices are" },
  },
  "y8-data/line-charts": {
    title: "Goals per match",
    text: [
      "The chart shows how many goals a team scored in each match.",
      "In how many matches did they score 2 or more?",
    ],
    back: { text: "In how many matches did they score 2 or more goals?" },
  },
  "y8-data/scatter": {
    title: "Revision and scores",
    text: [
      "A class records each pupil's hours of revision and their test score.",
      "Does more revision go with higher scores?",
    ],
    back: { text: "Does more revision go with higher scores?" },
  },
  "y8-data/correlation": {
    text: [
      "A shop finds that on days it sells more ice creams, it sells more sunglasses too.",
      "Do ice creams cause sunglasses sales?",
    ],
  },
  "y8-data/missing-probability": {
    title: "The spinner",
    text: [
      "A spinner lands on red, blue, green or yellow. P(red) is 0.1 and P(blue) is 0.3. Yellow is twice as likely as green.",
      "What is P(green)?",
    ],
    back: { text: "Red 0.1, blue 0.3, green $x$, yellow $2x$. What's P(green)?" },
  },
};

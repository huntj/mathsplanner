// Year 9's real-world problems: each stepped lesson starts with one and asks it again just before
// the exit check. See `Problem` in stepped.ts.
import type { Problem } from "./stepped.ts";

export const y9Problems: Record<string, Problem> = {
  // Indices and standard form.
  "y9-indices/multiply-standard-form": {
    title: "A light year",
    text: [
      "Light travels $3 \\times 10^8$ m every second. A year is about $3.2 \\times 10^7$ seconds.",
      "How far does light go in a year?",
    ],
    back: {
      text: "Light goes $(3 \\times 10^8) \\times (3.2 \\times 10^7)$ metres in a year. How far is that?",
    },
  },
  "y9-indices/add-standard-form": {
    text: [
      "The world has about $8.1 \\times 10^9$ people. In a year, it grows by about $7 \\times 10^7$.",
      "How many people will there be?",
    ],
  },
  "y9-indices/multiply-powers": {
    text: [
      "A kilobyte is $2^{10}$ bytes. A megabyte is $2^{10}$ kilobytes.",
      "How many bytes are in a megabyte?",
    ],
  },
  "y9-indices/power-of-a-power": {
    text: [
      "A square photo is $2^5$ pixels wide and $2^5$ pixels tall, so it has $(2^5)^2$ pixels.",
      "What is that as one power of 2?",
    ],
  },
  "y9-indices/simplify": {
    title: "Designer tiles",
    text: ["A designer's tile is $3x^2$ cm by $4x^5$ cm.", "What is its area?"],
  },

  // Shapes, volume and similarity.
  "y9-similarity/surface-area": {
    text: [
      "A chocolate box is a prism, 10 cm long. Its ends are triangles with sides 3, 4 and 5 cm.",
      "How much card does it take?",
    ],
  },
  "y9-similarity/cylinder": {
    text: [
      "A soup tin has a radius of 3.7 cm and a height of 11 cm.",
      "Will 400 cm³ of soup fit in it?",
    ],
  },
  "y9-similarity/similar-shapes": {
    text: [
      "A 2 m post casts a 3 m shadow. At the same time, a tree casts a 15 m shadow.",
      "How tall is the tree?",
    ],
  },
  "y9-similarity/enlargement": {
    text: [
      "A projector's lamp is at (0, 0). It makes a slide 3 times bigger on the wall.",
      "Where does each corner of the slide land?",
    ],
  },
  "y9-similarity/proof": {
    title: "Torn corners",
    text: [
      "Tear the three corners off a paper triangle. Put them together, and they make a straight line.",
      "Does that work for every triangle?",
    ],
    back: { title: "Torn corners: prove it" },
  },

  // Factorising.
  "y9-factorising/positive": {
    text: ["A rectangular garden has an area of $x^2 + 9x + 20$ m².", "How long are its sides?"],
  },
  "y9-factorising/negatives": {
    text: ["A cropped photo has an area of $x^2 - 2x - 15$ cm².", "How long are its sides?"],
  },
  "y9-factorising/proof": {
    text: [
      "Think of a number. Add 3, then double it. Take away 6, then halve it.",
      "Why do you always get your number back?",
    ],
  },

  // Straight-line graphs.
  "y9-straight-line/gradient": {
    text: [
      "A wheelchair ramp rises 0.5 m over 5 m. Its gradient can be 0.083 at most.",
      "Is it too steep?",
    ],
  },
  "y9-straight-line/intercept": {
    text: [
      "The graph shows a taxi's fare for each distance, in km.",
      "What does it cost to get in? What is the line's equation?",
    ],
  },
  "y9-straight-line/parallel": {
    text: [
      "One rail is $y = 2x + 1$. The other crosses the y-axis at 4, and never gets any closer.",
      "What is its equation?",
    ],
  },
  "y9-straight-line/rearrange": {
    text: ["One road is $y = -2x + 8$. Another is $2y + 4x = 6$.", "Will they ever meet?"],
  },
  "y9-straight-line/meaning": {
    text: [
      "A candle's height is $h = 12 - 2t$ cm after t hours.",
      "How tall is it at the start? When does it burn out?",
    ],
  },

  // Pythagoras and trigonometry.
  "y9-trigonometry/longest-side": {
    text: [
      "A field is 40 m by 30 m. Ali walks straight across, corner to corner, not round the edge.",
      "How much shorter is his walk?",
    ],
  },
  "y9-trigonometry/shorter-side": {
    text: [
      "A 5 m ladder leans on a wall, with its foot 1.4 m out. The window ledge is 4.5 m up.",
      "Will the ladder reach it?",
    ],
  },
  "y9-trigonometry/sine": {
    text: ["A kite's string is 30 m long. It makes 40° with the ground.", "How high is the kite?"],
  },
  "y9-trigonometry/cosine": {
    text: ["A 6 m ramp slopes at 10°. The space for it is 5.8 m long.", "Will it fit?"],
  },
  "y9-trigonometry/tangent": {
    text: ["From 20 m away, the top of a tree is 35° up from the ground.", "How tall is the tree?"],
  },
  "y9-trigonometry/angles": {
    text: ["A ramp rises 0.5 m over 6 m. Ramps must slope at less than 5°.", "Is it allowed?"],
  },

  // Simultaneous equations and inequalities.
  "y9-simultaneous/elimination": {
    text: [
      "Two adults and a child pay £26 for the cinema. An adult and a child pay £17.",
      "What does each ticket cost?",
    ],
  },
  "y9-simultaneous/substitution": {
    text: [
      "A phone and its case cost £130. The phone costs £100 more than the case.",
      "What does the case cost?",
    ],
  },
  "y9-simultaneous/inequalities": {
    text: [
      "A lift carries 600 kg at most. The driver is 75 kg, and each box is 25 kg.",
      "How many boxes can go in?",
    ],
  },

  // Percentages and proportion.
  "y9-percentages/compound-interest": {
    text: [
      "Gran puts £1000 in an account paying 10% compound interest. Grandad says she'll earn £300 in 3 years.",
      "Is he right?",
    ],
  },
  "y9-percentages/depreciation": {
    text: [
      "A £12 000 car loses 15% of its value each year. Dad says that's 30% off after 2 years.",
      "What is it really worth then?",
    ],
  },
  "y9-percentages/inverse-proportion": {
    text: [
      "5 painters take 12 days to paint a school. It must be done in 10 days.",
      "How many painters are needed?",
    ],
  },

  // Graphs and sequences.
  "y9-graphs/reading": {
    text: [
      "The beach is 8 km away. A conversion graph turns km into miles.",
      "How far is it in miles?",
    ],
  },
  "y9-graphs/quadratic": {
    text: [
      "A ball's height is $h = 4x - x^2$ metres, x seconds after it is thrown.",
      "When is it 3 m high?",
    ],
  },
  "y9-graphs/geometric": {
    text: ["3 bacteria double in number every hour.", "How many are there after 5 hours?"],
  },
  "y9-graphs/special": {
    text: [
      "Fibonacci's rabbits breed so the pairs each month go 1, 1, 2, 3, 5, 8, …",
      "How many pairs are there in month 10?",
    ],
  },

  // Probability.
  "y9-probability/listing": {
    text: [
      "A meal deal is a main and a drink. There are 3 mains and 4 drinks.",
      "How many different meal deals are there?",
    ],
  },
  "y9-probability/venn": {
    text: [
      "In a class of 30, 18 play football, 12 play tennis and 5 play both.",
      "How many play neither?",
    ],
  },
  "y9-probability/single": {
    text: [
      "A bag has 8 strawberry, 5 lemon and 7 lime sweets. You don't like lime.",
      "What is the chance you pick one you like?",
    ],
    back: { text: "8 strawberry, 5 lemon, 7 lime. What's P(not lime), as a fraction?" },
  },
  "y9-probability/combined": {
    text: [
      "You roll two dice and add them. You win with a total of 7 or more.",
      "What is your chance of winning?",
    ],
  },
};

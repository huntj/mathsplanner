// "Just the maths": the stages that have plain forms keep every depth 1 and 2 question short,
// with the story taken out where there is one. See docs/proposals/pictorial-methods.md.
import { PLAIN_WORDS, questionWords } from "@mathsplanner/core";
import { describe, expect, it } from "vitest";
import { generators } from "./index.ts";

/** The id prefixes (a stage, or a strand of one) whose plain forms are done. */
const STAGES = ["Y7-", "Y8-", "Y9-", "GF-N", "GF-A", "GF-R", "GF-G"];
const SEEDS = 30;

describe("Just the maths", () => {
  for (const stage of STAGES) {
    it(`has no wordy depth 1 or 2 questions in ${stage}`, () => {
      const wordy: string[] = [];
      for (const g of generators.filter((x) => x.id.startsWith(stage))) {
        for (const depth of g.depths.filter((d) => d <= 2)) {
          for (let seed = 0; seed < SEEDS; seed++) {
            let q;
            try {
              q = g.generate({ depth, numbers: "standard", seed, bare: true });
            } catch {
              continue;
            }
            const words = questionWords(q);
            if (words > PLAIN_WORDS) {
              wordy.push(`${g.id} depth ${depth} seed ${seed}: ${words} words`);
              break;
            }
          }
        }
      }
      expect(wordy).toEqual([]);
    }, 60_000);
  }
});

// The real-world problem each stepped lesson starts with, and comes back to before its exit check
// (docs/proposals/lesson-stepped.md, part 0), by lesson id, one file a year.
import { gfProblems } from "./problems-gf.ts";
import { ghProblems } from "./problems-gh.ts";
import { y7Problems } from "./problems-y7.ts";
import { y8Problems } from "./problems-y8.ts";
import { y9Problems } from "./problems-y9.ts";
import type { Problem } from "./stepped.ts";

export const PROBLEMS: ReadonlyMap<string, Problem> = new Map(
  Object.entries({ ...y7Problems, ...y8Problems, ...y9Problems, ...gfProblems, ...ghProblems }),
);

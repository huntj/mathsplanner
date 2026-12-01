// The real-world problem each stepped lesson starts with, and comes back to before its exit check
// (docs/proposals/lesson-stepped.md, part 1), by lesson id. A year's lessons move to starting
// with a problem as its file is written.
import { y7Problems } from "./problems-y7.ts";
import type { Problem } from "./stepped.ts";

export const PROBLEMS: ReadonlyMap<string, Problem> = new Map(Object.entries({ ...y7Problems }));

// A year's home: a card for each strand of maths with how far the pupil has got and what is next.
// The strand worked on most recently comes first, with Dot beside it. The year review sits below,
// opening once every unit is finished.
import type { CourseSection } from "@mathsplanner/core";
import {
  skillText,
  strandsOf,
  yearReviewId,
  type Progress,
  type ReviewState,
  type Strand,
} from "@mathsplanner/learning";
import { CheckIcon, Dot, FamilyIcon, ReviewIcon, StarIcon } from "@mathsplanner/lesson-player";
import { pathFor } from "./path.ts";
import type { Selection } from "./PathView.tsx";

interface StrandCard {
  strand: Strand;
  done: number;
  total: number;
  /** The next skill to work on, unless the strand is finished. */
  next?: string;
  /** The last day a skill in the strand was practised, as YYYY-MM-DD. */
  last: string;
}

/** Each strand's card, most recently practised first, then in the strands' own order. */
export function strandCards(section: CourseSection, progress: Progress, today: string) {
  const cards = strandsOf(section).map((strand): StrandCard => {
    const nodes = pathFor(strand.section, progress, today).flatMap((u) => u.nodes);
    const next = nodes.find((n) => n.state === "current")?.skill;
    const last = nodes.reduce((l, n) => {
      const day = progress.skills[n.skill]?.last ?? "";
      return day > l ? day : l;
    }, "");
    return {
      strand,
      done: nodes.filter((n) => n.level >= n.info.pathLevels).length,
      total: nodes.length,
      ...(next ? { next } : {}),
      last,
    };
  });
  return cards
    .map((c, i) => ({ c, i }))
    .sort((a, b) => b.c.last.localeCompare(a.c.last) || a.i - b.i)
    .map(({ c }) => c);
}

export function StrandsView({
  section,
  progress,
  today,
  onOpen,
  onSelect,
}: {
  section: CourseSection;
  progress: Progress;
  today: string;
  onOpen: (strand: Strand) => void;
  onSelect: (selection: Selection) => void;
}) {
  const cards = strandCards(section, progress, today);
  const started = cards.some((c) => c.last !== "");
  const yearState: ReviewState = pathFor(section, progress, today).some(
    (u) => u.review === "locked",
  )
    ? "locked"
    : yearReviewId(section) in progress.reviews
      ? "done"
      : "open";
  // Dot waits by the first card that still has something to do.
  const waiting = cards.find((c) => c.next)?.strand.id;

  return (
    <div className="strands">
      <h1 className="strands-title">Choose a strand</h1>
      <ul className="strand-cards">
        {cards.map(({ strand, done, total, next }) => (
          <li key={strand.id}>
            <button
              type="button"
              className={`strand-card fam-${strand.id}${strand.id === waiting ? " strand-waiting" : ""}`}
              onClick={() => onOpen(strand)}
            >
              {strand.id === waiting && (
                <span className="strand-dot" aria-hidden="true">
                  <Dot size={40} family={strand.id} />
                  <span className="bubble">{started ? "Keep going" : "Start here"}</span>
                </span>
              )}
              <span className="strand-icon" aria-hidden="true">
                {next ? <FamilyIcon family={strand.id} size={28} /> : <StarIcon size={28} />}
              </span>
              <span className="strand-name">{strand.name}</span>
              <span className="strand-bar" aria-hidden="true">
                <span style={{ width: `${(100 * done) / total}%` }} />
              </span>
              <span className="strand-meta">
                <span className="strand-next">
                  {next ? `Up next: ${skillText(next)}` : "Finished"}
                </span>
                <span className="strand-count">
                  {done}/{total}
                  <span className="visually-hidden"> skills finished</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={`year-review-card review-${yearState}`}
        onClick={() => onSelect({ kind: "year", section, state: yearState })}
      >
        <span className="year-review-icon" aria-hidden="true">
          {yearState === "done" ? <CheckIcon size={24} /> : <ReviewIcon size={24} />}
        </span>
        <span>
          <span className="strand-name">{section.name} review</span>
          <span className="strand-next">
            {yearState === "locked"
              ? "Opens when you have finished every unit."
              : yearState === "done"
                ? "Done. Do it again any time."
                : "Ready: twelve questions from the whole year."}
          </span>
        </span>
      </button>
    </div>
  );
}

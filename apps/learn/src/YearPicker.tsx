// Choosing a year in two taps: first the phase (Primary, Secondary or A level), then a year in it,
// grouped by key stage. Used on the first visit and from the year chip at the top of the app.
import type { Stage } from "@mathsplanner/core";
import { useState } from "react";
import { PHASES, phaseOf, phaseReady, sectionFor, type Phase } from "@mathsplanner/learning";
import { Dot } from "@mathsplanner/lesson-player";

const PHASE_MARKS: Record<Phase, string> = {
  primary: "1+1",
  secondary: "x²",
  "a-level": "∫",
};

export function YearPicker({
  teacher,
  current,
  onPick,
  onBack,
}: {
  teacher: boolean;
  /** The year chosen before, whose phase opens first when changing year. */
  current?: Stage | undefined;
  onPick: (stage: Stage) => void;
  onBack: () => void;
}) {
  const [phase, setPhase] = useState<Phase | undefined>(current && phaseOf(current));
  const info = PHASES.find((p) => p.id === phase);

  if (!info) {
    return (
      <section className="welcome-step" aria-labelledby="phase">
        <Dot size={84} />
        <h1 id="phase">
          {teacher ? "What would you like to look through?" : "What are you learning?"}
        </h1>
        {teacher && (
          <p className="lead">
            Teacher mode opens every skill and review, and lets you try any level. You can switch it
            off on the You page.
          </p>
        )}
        <div className="phases">
          {PHASES.map((p) => {
            const ready = phaseReady(p);
            return (
              <button
                key={p.id}
                type="button"
                className={`phase-choice phase-${p.id}`}
                disabled={!ready}
                onClick={() => setPhase(p.id)}
              >
                <span className="phase-mark" aria-hidden="true">
                  {PHASE_MARKS[p.id]}
                </span>
                <span className="phase-words">
                  <span className="phase-name">{p.name}</span>
                  <span className="phase-years">{p.years}</span>
                </span>
                {!ready && <span className="soon-chip">Coming soon</span>}
              </button>
            );
          })}
        </div>
        <div className="welcome-actions">
          <button type="button" className="button link" onClick={onBack}>
            Back
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="welcome-step" aria-labelledby="year">
      <Dot size={84} />
      <h1 id="year">{teacher ? "Which year would you like?" : "Which year are you in?"}</h1>
      {info.groups.map((g) => (
        <div key={g.name} className="year-group" role="group" aria-label={g.name}>
          <p className="eyebrow">{g.name}</p>
          <div className="year-choices">
            {g.years.map((y) => {
              const ready = sectionFor(y.stage) !== undefined;
              return (
                <button
                  key={y.stage}
                  type="button"
                  className={`choice year-choice${y.stage === current ? " chosen" : ""}`}
                  disabled={!ready}
                  onClick={() => onPick(y.stage)}
                >
                  <span>{y.name}</span>
                  {!ready && <span className="soon">Coming soon</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="welcome-actions">
        <button type="button" className="button link" onClick={() => setPhase(undefined)}>
          Back
        </button>
      </div>
    </section>
  );
}

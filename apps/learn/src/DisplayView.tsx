// Display questions, in Teach: the teacher picks up to twelve questions, each a skill at a
// difficulty, and shows them as a grid on the projector. Each answer waits until revealed; New
// changes a question's numbers; Working opens it large with its solution a step per click. Sets
// can be saved by name in this browser, and print as a worksheet with an answer sheet.
import type { Depth, Question, Stage } from "@mathsplanner/core";
import { useEffect, useMemo, useState } from "react";
import { sectionFor, skillText, strandsOf, YEARS } from "@mathsplanner/learning";
import {
  renderAnswer,
  renderQuestion,
  renderSolution,
  renderWorksheet,
  worksheetStyles,
} from "@mathsplanner/render";
import {
  depthsOf,
  displayQuestion,
  loadSets,
  MAX_QUESTIONS,
  nearestDepth,
  newSeed,
  renamed,
  saveSets,
  withoutSet,
  withSet,
  type DisplayRow,
  type DisplaySet,
} from "./display.ts";

const DEPTHS: Depth[] = [1, 2, 3, 4, 5];
const COLUMNS = [2, 3, 4] as const;

/** Every part's answer, as a teacher reads it. */
const answerHtml = (q: Question) =>
  q.parts
    .map((p) => `<p>${p.label ? `${p.label} ` : ""}${renderAnswer(p.answer, q.diagrams)}</p>`)
    .join("");

function Html({ html, className }: { html: string; className?: string }) {
  return <div {...(className ? { className } : {})} dangerouslySetInnerHTML={{ __html: html }} />;
}

function Dots({ depth }: { depth: Depth }) {
  return (
    <span className="display-dots" title={`Difficulty ${depth} of 5`}>
      {DEPTHS.map((d) => (
        <i key={d} className={d <= depth ? "on" : undefined} />
      ))}
      <span className="visually-hidden">Difficulty {depth} of 5</span>
    </span>
  );
}

/** A question opened large, its working a step per click, then its answer. */
function Working({
  number,
  question,
  onClose,
}: {
  number: number;
  question: Question;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const steps = question.solution;
  const next = () => (step > steps.length ? onClose() : setStep(step + 1));
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        setStep((s) => Math.min(s + 1, steps.length + 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setStep((s) => Math.max(s - 1, 0));
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose, steps.length]);
  return (
    <div className="display-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="display-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`Question ${number}`}
      >
        <p className="teach-part">Question {number} · working</p>
        <Html html={renderQuestion(question)} className="display-question" />
        <ol className="display-steps">
          {steps.slice(0, step).map((s, i) => (
            <li key={i}>
              <Html html={renderSolution([s], question.diagrams)} />
            </li>
          ))}
        </ol>
        {step > steps.length && <Html html={answerHtml(question)} className="teach-answer" />}
        <div className="display-panel-controls">
          <button type="button" className="button primary" onClick={next} autoFocus>
            {step < steps.length
              ? "Next step ›"
              : step === steps.length
                ? "Show the answer"
                : "Done"}
          </button>
          <button type="button" className="button" onClick={onClose}>
            Close
          </button>
          <span className="teach-keys">
            <kbd>→</kbd> next step · <kbd>Esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}

export function DisplayView({ stage: startStage }: { stage: Stage }) {
  const years = YEARS.filter((y) => sectionFor(y.stage));
  const [stage, setStage] = useState<Stage>(sectionFor(startStage) ? startStage : "Y7");
  const section = sectionFor(stage);
  const strands = useMemo(() => (section ? strandsOf(section) : []), [section]);
  const [strandId, setStrandId] = useState<string | undefined>(strands[0]?.id);
  const strand = strands.find((s) => s.id === strandId) ?? strands[0];
  const skillsHere = useMemo(
    () =>
      strand ? strand.section.units.flatMap((u) => u.skills).filter((k) => depthsOf(k).length) : [],
    [strand],
  );

  const [rows, setRows] = useState<DisplayRow[]>([]);
  const [shown, setShown] = useState<ReadonlySet<number>>(new Set());
  const [columns, setColumns] = useState<(typeof COLUMNS)[number]>(3);
  const [presenting, setPresenting] = useState(false);
  const [working, setWorking] = useState<number>();
  const [sets, setSets] = useState(loadSets);
  const [name, setName] = useState("");
  const [renaming, setRenaming] = useState<{ from: string; to: string }>();
  const [deleting, setDeleting] = useState<string>();
  const [savedNote, setSavedNote] = useState("");

  const questions = useMemo(() => rows.map(displayQuestion), [rows]);

  const changeSets = (next: DisplaySet[]) => {
    setSets(next);
    saveSets(next);
  };

  const setRow = (i: number, change: Partial<DisplayRow>) => {
    setRows((rs) => rs.map((r, k) => (k === i ? { ...r, ...change } : r)));
    setShown((s) => new Set([...s].filter((k) => k !== i)));
    setSavedNote("");
  };

  const add = () => {
    const last = rows.at(-1);
    const skill = last?.skill ?? skillsHere[0];
    if (!skill || rows.length >= MAX_QUESTIONS) return;
    const depth = last ? last.depth : (depthsOf(skill)[0] ?? 1);
    setRows([...rows, { skill, depth, seed: newSeed() }]);
    setSavedNote("");
  };

  const remove = (i: number) => {
    setRows(rows.filter((_, k) => k !== i));
    setShown(new Set());
    setSavedNote("");
  };

  const allShown = rows.length > 0 && rows.every((_, i) => shown.has(i));
  const strandName = strand?.name ?? "";
  const yearName = YEARS.find((y) => y.stage === stage)?.name ?? "";

  const save = () => {
    const trimmed = name.trim();
    if (!trimmed || rows.length === 0) return;
    changeSets(withSet(sets, { name: trimmed, stage, strand: strand?.id ?? "", rows }));
    setSavedNote(`Saved as “${trimmed}”.`);
  };

  const open = (set: DisplaySet) => {
    if (sectionFor(set.stage)) setStage(set.stage);
    setStrandId(set.strand);
    setRows(set.rows);
    setName(set.name);
    setShown(new Set());
    setSavedNote("");
  };

  const printable = questions.filter((q): q is Question => q !== undefined);
  const worksheet = useMemo(
    () =>
      printable.length
        ? renderWorksheet(printable, {
            title: name.trim() || "Questions",
            subtitle: `${yearName} · ${strandName} · ${printable.length} question${printable.length === 1 ? "" : "s"}`,
            answers: true,
            solutions: true,
          })
        : "",
    [printable.length, questions, name, yearName, strandName],
  );

  const workingQuestion = working === undefined ? undefined : questions[working];

  return (
    <>
      <div className={`display${presenting ? " display-presenting" : ""}`}>
        {!presenting && (
          <aside className="display-builder" aria-label="Choose the questions">
            <h2>Choose the questions</h2>
            <div className="display-pick">
              <label className="teach-select">
                <span>Year</span>
                <select
                  value={stage}
                  onChange={(e) => {
                    const next = e.target.value as Stage;
                    setStage(next);
                    const s = sectionFor(next);
                    setStrandId(s ? strandsOf(s)[0]?.id : undefined);
                  }}
                >
                  {years.map((y) => (
                    <option key={y.stage} value={y.stage}>
                      {y.name}
                    </option>
                  ))}
                </select>
              </label>
              {strand && (
                <label className="teach-select">
                  <span>Strand</span>
                  <select value={strand.id} onChange={(e) => setStrandId(e.target.value)}>
                    {strands.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            <ol className="display-rows">
              {rows.map((row, i) => {
                const depths = depthsOf(row.skill);
                const inStrand = skillsHere.includes(row.skill);
                return (
                  <li key={i} className="display-row">
                    <div className="display-row-top">
                      <span className="display-number">{i + 1}</span>
                      <select
                        aria-label={`Skill for question ${i + 1}`}
                        value={row.skill}
                        onChange={(e) =>
                          setRow(i, {
                            skill: e.target.value,
                            depth: nearestDepth(e.target.value, row.depth),
                          })
                        }
                      >
                        {!inStrand && <option value={row.skill}>{skillText(row.skill)}</option>}
                        {strand?.section.units.map((u) => (
                          <optgroup key={u.id} label={u.name}>
                            {u.skills
                              .filter((k) => depthsOf(k).length)
                              .map((k) => (
                                <option key={k} value={k}>
                                  {skillText(k)}
                                </option>
                              ))}
                          </optgroup>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="display-remove"
                        aria-label={`Remove question ${i + 1}`}
                        onClick={() => remove(i)}
                      >
                        ×
                      </button>
                    </div>
                    <div className="display-levels" role="group" aria-label="Difficulty">
                      <span>Difficulty</span>
                      {DEPTHS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          aria-pressed={row.depth === d}
                          disabled={!depths.includes(d)}
                          title={
                            depths.includes(d) ? `Difficulty ${d}` : "Not available for this skill"
                          }
                          onClick={() => setRow(i, { depth: d })}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="display-actions">
              <button
                type="button"
                className="button"
                disabled={rows.length >= MAX_QUESTIONS}
                onClick={add}
              >
                + Add a question
              </button>
              {rows.length > 0 && (
                <button
                  type="button"
                  className="button"
                  onClick={() => {
                    setRows([]);
                    setShown(new Set());
                    setName("");
                  }}
                >
                  Clear
                </button>
              )}
            </div>
            <p className="display-hint">
              Difficulty runs from 1 (a first go) to 5 (a real stretch). A crossed-out level is one
              that skill does not have. Up to {MAX_QUESTIONS} questions.
            </p>

            <section className="display-sets" aria-labelledby="sets-title">
              <h3 id="sets-title">Saved sets</h3>
              <div className="display-save">
                <label htmlFor="set-name" className="visually-hidden">
                  Name for this set
                </label>
                <input
                  id="set-name"
                  value={name}
                  placeholder="Name, such as Year 8 starter"
                  onChange={(e) => {
                    setName(e.target.value);
                    setSavedNote("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && save()}
                />
                <button
                  type="button"
                  className="button"
                  disabled={!name.trim() || rows.length === 0}
                  onClick={save}
                >
                  Save
                </button>
              </div>
              {savedNote && (
                <p className="display-hint" role="status">
                  {savedNote}
                </p>
              )}
              {sets.length === 0 ? (
                <p className="display-hint">
                  Sets you save are kept in this browser on this computer.
                </p>
              ) : (
                <ul className="display-set-list">
                  {sets.map((s) => (
                    <li key={s.name}>
                      {renaming?.from === s.name ? (
                        <form
                          className="display-rename"
                          onSubmit={(e) => {
                            e.preventDefault();
                            changeSets(renamed(sets, renaming.from, renaming.to));
                            if (name.trim() === renaming.from) setName(renaming.to.trim());
                            setRenaming(undefined);
                          }}
                        >
                          <label htmlFor="rename" className="visually-hidden">
                            New name for {s.name}
                          </label>
                          <input
                            id="rename"
                            autoFocus
                            value={renaming.to}
                            onChange={(e) => setRenaming({ from: s.name, to: e.target.value })}
                          />
                          <button type="submit" className="mini-button">
                            Rename
                          </button>
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => setRenaming(undefined)}
                          >
                            Cancel
                          </button>
                        </form>
                      ) : deleting === s.name ? (
                        <span className="display-confirm">
                          Delete “{s.name}”?{" "}
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => {
                              changeSets(withoutSet(sets, s.name));
                              setDeleting(undefined);
                            }}
                          >
                            Delete
                          </button>
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => setDeleting(undefined)}
                          >
                            Keep it
                          </button>
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="display-set-name"
                            onClick={() => open(s)}
                          >
                            {s.name}
                            <span className="display-hint">
                              {" "}
                              · {s.rows.length} question{s.rows.length === 1 ? "" : "s"}
                            </span>
                          </button>
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => setRenaming({ from: s.name, to: s.name })}
                          >
                            Rename
                          </button>
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => setDeleting(s.name)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </aside>
        )}

        <section className="display-board" aria-label="Questions">
          <div className="display-bar">
            <button
              type="button"
              className="button primary"
              disabled={rows.length === 0}
              onClick={() => setPresenting(!presenting)}
            >
              {presenting ? "Back to choosing" : "Present"}
            </button>
            <button
              type="button"
              className="button"
              disabled={rows.length === 0}
              onClick={() => setShown(allShown ? new Set() : new Set(rows.map((_, i) => i)))}
            >
              {allShown ? "Hide answers" : "Show all answers"}
            </button>
            <button
              type="button"
              className="button"
              disabled={rows.length === 0}
              onClick={() => {
                setRows(rows.map((r) => ({ ...r, seed: newSeed() })));
                setShown(new Set());
              }}
            >
              ↻ New numbers for all
            </button>
            <button
              type="button"
              className="button"
              disabled={printable.length === 0}
              onClick={() => window.print()}
            >
              Print
            </button>
            <span className="display-columns" role="group" aria-label="Columns">
              <span>Columns</span>
              {COLUMNS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={columns === c}
                  onClick={() => setColumns(c)}
                >
                  {c}
                </button>
              ))}
            </span>
          </div>
          {rows.length === 0 ? (
            <p className="display-empty">
              Add a question to start, or open a saved set. Each one can be a different skill and
              difficulty.
            </p>
          ) : (
            <ol
              className="display-cards"
              style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            >
              {rows.map((row, i) => {
                const q = questions[i];
                return (
                  <li key={i} className="display-card">
                    <div className="display-card-head">
                      <span className="display-number">{i + 1}</span>
                      <Dots depth={row.depth} />
                      <span className="display-card-tools">
                        <button
                          type="button"
                          className="mini-button"
                          onClick={() => setRow(i, { seed: newSeed() })}
                        >
                          ↻ New
                          <span className="visually-hidden"> numbers for question {i + 1}</span>
                        </button>
                        <button
                          type="button"
                          className="mini-button"
                          disabled={!q}
                          onClick={() => setWorking(i)}
                        >
                          Working<span className="visually-hidden"> for question {i + 1}</span>
                        </button>
                      </span>
                    </div>
                    {q ? (
                      <Html html={renderQuestion(q)} className="display-question" />
                    ) : (
                      <p className="display-hint">This question could not be made. Try New.</p>
                    )}
                    {q &&
                      (shown.has(i) ? (
                        <Html html={answerHtml(q)} className="display-answer" />
                      ) : (
                        <button
                          type="button"
                          className="teach-reveal"
                          onClick={() => setShown(new Set([...shown, i]))}
                        >
                          Show answer
                        </button>
                      ))}
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </div>
      {workingQuestion && working !== undefined && (
        <Working
          number={working + 1}
          question={workingQuestion}
          onClose={() => setWorking(undefined)}
        />
      )}
      {worksheet && (
        <div className="teach-print">
          <style>{worksheetStyles}</style>
          <Html html={worksheet} />
        </div>
      )}
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageMast from '../components/PageMast';
import { DELIVERY_STAGES, QSS_PILLARS } from '../data/deliveryData';
import useDocumentTitle from '../hooks/useDocumentTitle';

const TOTAL_SUB_STEPS = DELIVERY_STAGES.reduce(
  (sum, stage) => sum + stage.deliverables.length,
  0
);

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.2 8.4L6.4 11.6L12.8 4.8"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function resolveStageFromGlobalStep(globalStep) {
  if (globalStep >= TOTAL_SUB_STEPS) {
    return {
      stageIdx: DELIVERY_STAGES.length - 1,
      subIdx: DELIVERY_STAGES[DELIVERY_STAGES.length - 1].deliverables.length,
      allCompleted: true,
    };
  }

  let remaining = Math.max(0, globalStep);
  for (let i = 0; i < DELIVERY_STAGES.length; i += 1) {
    const count = DELIVERY_STAGES[i].deliverables.length;
    if (remaining < count) {
      return { stageIdx: i, subIdx: remaining, allCompleted: false };
    }
    remaining -= count;
  }

  return {
    stageIdx: DELIVERY_STAGES.length - 1,
    subIdx: 0,
    allCompleted: false,
  };
}

function getGlobalStepOffsetForStage(targetIdx) {
  let offset = 0;
  for (let i = 0; i < targetIdx; i += 1) {
    offset += DELIVERY_STAGES[i].deliverables.length;
  }
  return offset;
}

export default function DeliveryPage() {
  useDocumentTitle('Integrated Architectural Design and Construction Services');
  const [globalStep, setGlobalStep] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const stageRefs = useRef([]);
  const timelineRef = useRef(null);
  const manualOverrideRef = useRef(false);
  const unlockTimerRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    function updateTimelineOnScroll() {
      ticking = false;
      const items = stageRefs.current;
      const container = timelineRef.current;
      if (!items.length || !container) return;

      const vh = window.innerHeight || 800;
      const revealLine = vh * 0.92;

      let revealed = 1;
      for (let i = 0; i < items.length; i += 1) {
        const el = items[i];
        if (!el) continue;
        if (el.getBoundingClientRect().top <= revealLine) {
          revealed = Math.max(revealed, i + 1);
        }
      }
      setVisibleCount((prev) => (revealed > prev ? revealed : prev));

      if (manualOverrideRef.current) return;

      const rect = container.getBoundingClientRect();
      const startAnchor = vh * 0.62;
      const scrollSpan = Math.max(rect.height + vh * 0.15, 720);
      const rawProgress = (startAnchor - rect.top) / scrollSpan;
      const clampedProgress = Math.min(1, Math.max(0, rawProgress));
      const computedStep = Math.round(clampedProgress * TOTAL_SUB_STEPS);

      setGlobalStep(computedStep);
    }

    function handleScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateTimelineOnScroll);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    const initFrame = window.requestAnimationFrame(updateTimelineOnScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.cancelAnimationFrame(initFrame);
      if (unlockTimerRef.current) {
        window.clearTimeout(unlockTimerRef.current);
      }
    };
  }, []);

  function selectStage(idx) {
    manualOverrideRef.current = true;
    if (unlockTimerRef.current) {
      window.clearTimeout(unlockTimerRef.current);
    }
    unlockTimerRef.current = window.setTimeout(() => {
      manualOverrideRef.current = false;
    }, 900);

    setGlobalStep(getGlobalStepOffsetForStage(idx));
    setVisibleCount((prev) => Math.max(prev, idx + 1));

    const el = stageRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function selectSubStage(stageIdx, subIdx) {
    manualOverrideRef.current = true;
    if (unlockTimerRef.current) {
      window.clearTimeout(unlockTimerRef.current);
    }
    unlockTimerRef.current = window.setTimeout(() => {
      manualOverrideRef.current = false;
    }, 900);

    setGlobalStep(getGlobalStepOffsetForStage(stageIdx) + subIdx);
  }

  const { stageIdx: activeStageIdx, subIdx: activeSubIdx, allCompleted } =
    resolveStageFromGlobalStep(globalStep);

  return (
    <>
      <PageMast
        label="Project delivery"
        title="From Concept to Construction"
        description="Successful project delivery begins with understanding the relationship between architectural creativity, engineering requirements, and construction execution. Innovative structures often require customized construction methods, careful planning, and close coordination among technical disciplines."
      />

      <section className="wrap section">
        <div className="ptimeline-wrap" ref={timelineRef}>
          <div className="ptimeline-topbar">
            <div>
              <h2>Six stages of project delivery</h2>
            </div>
            <span className="ptimeline-topbar-step">
              {allCompleted
                ? 'All 6 stages completed'
                : `Stage ${activeStageIdx + 1} of ${DELIVERY_STAGES.length}`}
            </span>
          </div>

          <ol className="ptimeline">
            {DELIVERY_STAGES.map((stage, idx) => {
              const isCompleted = allCompleted || idx < activeStageIdx;
              const isActive = !allCompleted && idx === activeStageIdx;
              const isUpcoming = !allCompleted && idx > activeStageIdx;
              const isVisible = idx < visibleCount;
              const isLast = idx === DELIVERY_STAGES.length - 1;

              return (
                <li
                  key={stage.id}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  className={`ptimeline-item${
                    isCompleted ? ' is-completed' : ''
                  }${isActive ? ' is-active' : ''}${
                    isUpcoming ? ' is-upcoming' : ''
                  }${isVisible ? ' is-visible' : ''}${
                    isLast ? ' is-last' : ''
                  }`}
                >
                  <div className="ptimeline-rail">
                    <button
                      type="button"
                      className="ptimeline-node"
                      aria-label={`Stage ${idx + 1}: ${stage.title}`}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => selectStage(idx)}
                    >
                      {isCompleted ? (
                        <CheckIcon />
                      ) : isActive ? (
                        <span className="ptimeline-node-dot" />
                      ) : (
                        <span>{idx + 1}</span>
                      )}
                    </button>
                    {!isLast ? <span className="ptimeline-line" /> : null}
                  </div>

                  <div className="ptimeline-content">
                    <button
                      type="button"
                      className="ptimeline-stage-trigger"
                      aria-expanded={isActive}
                      onClick={() => selectStage(idx)}
                    >
                      <h3 className="ptimeline-stage-title">{stage.title}</h3>
                      {isCompleted ? (
                        <span className="ptimeline-stage-sub is-done">
                          {stage.deliverables.length} of{' '}
                          {stage.deliverables.length} completed
                        </span>
                      ) : isActive ? (
                        <span className="ptimeline-stage-sub is-active">
                          {activeSubIdx} of {stage.deliverables.length} completed
                        </span>
                      ) : null}
                    </button>

                    {isActive ? (
                      <ol className="ptimeline-sub">
                        {stage.deliverables
                          .slice(0, activeSubIdx + 1)
                          .map((item, subIdx) => {
                            const subDone = subIdx < activeSubIdx;
                            const subActive = subIdx === activeSubIdx;
                            const subLast = subIdx === activeSubIdx;

                            return (
                              <li
                                key={item}
                                className={`ptimeline-sub-item${
                                  subDone ? ' is-done' : ''
                                }${subActive ? ' is-active' : ''}${
                                  subLast ? ' is-last' : ''
                                }`}
                              >
                                <div className="ptimeline-sub-rail">
                                  <span className="ptimeline-sub-dot" />
                                  {!subLast ? (
                                    <span className="ptimeline-sub-line" />
                                  ) : null}
                                </div>

                                <button
                                  type="button"
                                  className="ptimeline-sub-btn"
                                  onClick={() => selectSubStage(idx, subIdx)}
                                >
                                  <span className="ptimeline-sub-label">
                                    {item}
                                  </span>
                                  <span className="ptimeline-sub-status">
                                    {subDone ? (
                                      <span
                                        className="ptimeline-sub-check"
                                        aria-label="Completed"
                                      >
                                        <CheckIcon />
                                      </span>
                                    ) : (
                                      <span className="ptimeline-sub-progress">
                                        In progress
                                      </span>
                                    )}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                      </ol>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="ptimeline-end-cta">
            <Link className="text-link" to="/contact#brief">
              Start Your Project →
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Quality, safety and sustainability</h2>
        <div className="grid">
          {QSS_PILLARS.map((pillar) => (
            <article className="card" key={pillar.title}>
              <h3>{pillar.title}</h3>
              <ul>
                {pillar.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {pillar.principle ? (
                <p className="note">{pillar.principle}</p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

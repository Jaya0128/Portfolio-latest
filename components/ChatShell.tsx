"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ANSWERS } from "@/content/answers";
import { QUESTIONS } from "@/content/questions";
import type { Ink, Question } from "@/content/types";
import { ensureGsapPlugins } from "@/lib/motion";
import { assetPath } from "@/lib/assets";
import { AnswerRenderer } from "./answer/Renderer";
import styles from "./ChatShell.module.css";

interface ChatShellProps {
  visible: boolean;
  initialQuestionId?: string | null;
  onBackToHero?: () => void;
}

const QUESTION_MAP = new Map<string, Question>(
  QUESTIONS.map((q) => [q.id, q])
);

const STARTER_IDS = [
  "who-are-you",
  "what-have-you-built",
  "concierge-architecture",
  "resolution-time",
  "availability",
];

const INK_VAR: Record<Ink, string> = {
  marigold: "var(--marigold)",
  pink: "var(--pink)",
  green: "var(--green)",
  red: "var(--red)",
  teal: "var(--teal)",
  blue: "var(--blue)",
};

export function ChatShell({
  visible,
  initialQuestionId = null,
  onBackToHero,
}: ChatShellProps) {
  const initialQuestion = initialQuestionId
    ? QUESTION_MAP.get(initialQuestionId) ?? null
    : null;

  const [history, setHistory] = useState<string[]>(
    initialQuestion ? [initialQuestion.id] : []
  );
  const [activeId, setActiveId] = useState<string | null>(
    initialQuestion ? initialQuestion.id : null
  );
  const [showAllQuestions, setShowAllQuestions] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const youAskedRef = useRef<HTMLParagraphElement>(null);
  const chipFlipRef = useRef<Flip.FlipState | null>(null);
  const historyFlipRef = useRef<{
    id: string;
    state: Flip.FlipState;
  } | null>(null);

  useEffect(() => {
    if (!initialQuestion) return;
    setActiveId(initialQuestion.id);
    setHistory((prev) =>
      prev.includes(initialQuestion.id) ? prev : [...prev, initialQuestion.id]
    );
  }, [initialQuestion]);

  const askQuestion = (questionId: string, sourceEl?: HTMLElement | null) => {
    const question = QUESTION_MAP.get(questionId);
    if (!question) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion) {
      ensureGsapPlugins();

      if (sourceEl) {
        sourceEl.setAttribute("data-flip-id", "asked-chip");
        chipFlipRef.current = Flip.getState(sourceEl);
      }

      if (activeId && activeId !== question.id && stageRef.current) {
        const outgoingEl = stageRef.current.querySelector<HTMLElement>(
          `[data-flip-id="history-${activeId}"]`
        );
        if (outgoingEl) {
          historyFlipRef.current = {
            id: activeId,
            state: Flip.getState(outgoingEl),
          };
        }
      }
    }

    setActiveId(question.id);
    setShowAllQuestions(false);
    setHistory((prev) =>
      prev.includes(question.id) ? prev : [...prev, question.id]
    );

    if (stageRef.current) {
      stageRef.current.scrollTo({ top: 0 });
    }

    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("q", question.id);
      window.history.replaceState(null, "", url.toString());
    }
  };

  useLayoutEffect(() => {
    if (!activeId) return;

    if (chipFlipRef.current && youAskedRef.current) {
      const state = chipFlipRef.current;
      chipFlipRef.current = null;
      Flip.from(state, {
        targets: youAskedRef.current,
        duration: 0.4,
        ease: "expo.out",
        scale: true,
        simple: true,
      });
    } else if (
      youAskedRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        youAskedRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" }
      );
    }

    if (historyFlipRef.current && railRef.current) {
      const { id, state } = historyFlipRef.current;
      historyFlipRef.current = null;
      const thumbEl = railRef.current.querySelector<HTMLElement>(
        `[data-flip-id="history-${id}"]`
      );
      if (thumbEl) {
        Flip.from(state, {
          targets: thumbEl,
          duration: 0.45,
          ease: "power3.out",
          simple: true,
        });
      }
    }
  }, [activeId]);

  const resetToOpening = () => {
    setActiveId(null);
    setShowAllQuestions(false);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("q");
      window.history.replaceState(null, "", url.toString());
    }
  };

  const starterQuestions = useMemo(
    () =>
      STARTER_IDS.map((id) => QUESTION_MAP.get(id)).filter(
        (q): q is Question => Boolean(q)
      ),
    []
  );

  const followUpChips = useMemo(() => {
    if (!activeId) return starterQuestions;

    const current = QUESTION_MAP.get(activeId);
    if (!current) return starterQuestions;

    return current.next
      .map((id) => QUESTION_MAP.get(id))
      .filter((q): q is Question => Boolean(q));
  }, [activeId, starterQuestions]);

  const activeQuestion = activeId ? QUESTION_MAP.get(activeId) ?? null : null;
  const activeAnswer = activeId ? ANSWERS[activeId] ?? null : null;

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title = activeQuestion
      ? `${activeQuestion.text} | Jaya Prabha`
      : "Jaya Prabha | Forward Deployed Engineer";
  }, [activeQuestion]);

  if (!visible) return null;

  return (
    <section
      className={styles.shell}
      aria-label="Conversation with Jaya Prabha"
    >
      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          {onBackToHero && (
            <button
              type="button"
              className={styles.backBtn}
              onClick={onBackToHero}
              aria-label="Back to landing page"
            >
              ← Back
            </button>
          )}
          <button
            type="button"
            className={styles.brand}
            onClick={resetToOpening}
          >
            Jaya Prabha
          </button>
        </div>

        <div className={styles.topActions}>
          <Link className={styles.topActionBtn} href="/projects">
            Projects
          </Link>
          <button
            type="button"
            className={styles.topActionBtn}
            onClick={(e) => askQuestion("availability", e.currentTarget)}
          >
            Contact
          </button>
          <a
            className={styles.topActionBtn}
            href={assetPath("/Jaya-Prabha-Resume.pdf")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Résumé PDF
          </a>
        </div>
      </header>

      <div className={styles.workspace}>
        <aside
          ref={railRef}
          className={styles.rail}
          aria-label="Answer history"
        >
          <span className={styles.railLabel}>History</span>
          {history.length === 0 ? (
            <p className={styles.railEmpty}>
              Selected questions appear here for quick jumping.
            </p>
          ) : (
            <div className={styles.railList}>
              {history.map((id) => {
                const q = QUESTION_MAP.get(id);
                const ans = ANSWERS[id];
                if (!q || !ans) return null;
                const isActive = id === activeId;

                return (
                  <button
                    key={id}
                    type="button"
                    data-flip-id={`history-${id}`}
                    className={`${styles.thumb} ${
                      isActive ? styles.thumbActive : ""
                    }`}
                    style={
                      { "--thumb-accent": INK_VAR[ans.ink] } as CSSProperties
                    }
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => askQuestion(id)}
                  >
                    <span className={styles.thumbDot} aria-hidden="true" />
                    <span>{q.text}</span>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        <div className={styles.mainColumn}>
          <div
            ref={stageRef}
            className={`${styles.stage} ${
              !activeQuestion ? styles.stageCentered : styles.stageTinted
            }`}
            style={
              activeAnswer
                ? ({ "--stage-ink": INK_VAR[activeAnswer.ink] } as CSSProperties)
                : undefined
            }
            aria-live="polite"
            aria-atomic="false"
            tabIndex={0}
          >
            {!activeQuestion || !activeAnswer ? (
              <div className={styles.openingCard}>
                <p className={styles.openingEyebrow}>Start here</p>
                <p className={styles.openingText}>
                  Hi, I&apos;m Jaya. Pick a question to explore my work:
                </p>

                <div className={styles.starterGrid}>
                  {starterQuestions.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      className={styles.questionChip}
                      onClick={(e) => askQuestion(q.id, e.currentTarget)}
                    >
                      {q.text}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className={styles.youAskedBar}>
                  <p
                    ref={youAskedRef}
                    data-flip-id="asked-chip"
                    className={styles.youAsked}
                  >
                    YOU ASKED: {activeQuestion.text}
                  </p>
                </div>

                <AnswerRenderer
                  answer={activeAnswer}
                  onNavigate={askQuestion}
                />
              </>
            )}
          </div>

          <div className={styles.askBar}>
            {showAllQuestions && (
              <div
                className={styles.allQuestionsDrawer}
                role="region"
                aria-label="All 13 questions"
              >
                {QUESTIONS.map((q) => {
                  const visited = history.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`${styles.questionChip} ${
                        visited ? styles.chipVisited : ""
                      }`}
                      onClick={(e) => askQuestion(q.id, e.currentTarget)}
                    >
                      {visited && (
                        <span className={styles.visitedMark} aria-hidden="true">
                          ✓
                        </span>
                      )}
                      <span>{q.text}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className={styles.chipsRow}>
              {followUpChips.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  className={styles.questionChip}
                  onClick={(e) => askQuestion(q.id, e.currentTarget)}
                >
                  {q.text}
                </button>
              ))}

              <button
                type="button"
                className={styles.allQuestionsBtn}
                aria-expanded={showAllQuestions}
                onClick={() => setShowAllQuestions((prev) => !prev)}
              >
                {showAllQuestions ? "Close list" : "All questions (13)"}
              </button>
            </div>

            <p className={styles.footer}>
              Every answer here is written by me. The interface that assembles
              them is what I built.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

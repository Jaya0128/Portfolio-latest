"use client";

import { useEffect, useRef, useState } from "react";
import { QUESTIONS } from "@/content/questions";
import { initHeroTransition, scrollToChatStart } from "@/lib/motion";
import { ChatFrame } from "./ChatFrame";
import { ChatShell } from "./ChatShell";
import styles from "./HeroTransition.module.css";

const VALID_QUESTION_IDS = new Set(QUESTIONS.map((q) => q.id));

const PROOF_PILLS = [
  "AWS SAA-C03",
  "2,500+ SLA tickets",
  "Multi-agent AI",
];

export function HeroTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [isChatActive, setIsChatActive] = useState(false);
  const [deepLinkId, setDeepLinkId] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    if (qParam && VALID_QUESTION_IDS.has(qParam)) {
      setDeepLinkId(qParam);
      setIsChatActive(true);
      return;
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(media.matches);

    const onMediaChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    media.addEventListener("change", onMediaChange);

    if (!sectionRef.current || !heroCopyRef.current || !cardRef.current) {
      return () => media.removeEventListener("change", onMediaChange);
    }

    const cleanup = initHeroTransition({
      section: sectionRef.current,
      heroCopy: heroCopyRef.current,
      card: cardRef.current,
      onEnterChat: () => setIsChatActive(true),
      onLeaveChat: () => setIsChatActive(false),
    });

    return () => {
      media.removeEventListener("change", onMediaChange);
      cleanup();
    };
  }, []);

  const handleCueClick = () => {
    if (prefersReducedMotion) {
      setIsChatActive(true);
    }
    scrollToChatStart();
  };

  const handleBackToHero = () => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("q");
      window.history.replaceState(null, "", url.toString());
    }
    if (deepLinkId) {
      setDeepLinkId(null);
      setIsChatActive(false);
      return;
    }
    if (prefersReducedMotion) {
      setIsChatActive(false);
    }
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  if (deepLinkId) {
    return (
      <ChatShell
        visible={true}
        initialQuestionId={deepLinkId}
        onBackToHero={handleBackToHero}
      />
    );
  }

  return (
    <>
      <section
        ref={sectionRef}
        className={`${styles.heroSection} ${
          prefersReducedMotion && isChatActive
            ? styles.reducedMotionHidden
            : styles.reducedMotionVisible
        }`}
        aria-label="Introduction"
      >
        <div ref={heroCopyRef} className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            Jaya Prabha — Applied AI Engineer · Bengaluru
          </p>
          <h1 className={styles.display}>Ask me about my work.</h1>
          <p className={styles.bio}>
            I build custom AI systems — multi-agent RAG workflows, demand
            forecasting, and AWS architectures — backed by two years keeping
            enterprise cloud software reliable in production.
          </p>

          <div className={styles.proofRow}>
            {PROOF_PILLS.map((pill) => (
              <span key={pill} className={styles.proofPill}>
                <span className={styles.proofDot} aria-hidden="true" />
                {pill}
              </span>
            ))}
          </div>

          <button
            type="button"
            className={styles.scrollCue}
            onClick={handleCueClick}
          >
            Scroll to start →
          </button>
        </div>

        <div className={styles.perspectiveStage}>
          <ChatFrame ref={cardRef} />
        </div>
      </section>

      <ChatShell visible={isChatActive} onBackToHero={handleBackToHero} />
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { QUESTIONS } from "@/content/questions";
import { assetPath } from "@/lib/assets";
import { initHeroTransition, scrollToChatStart } from "@/lib/motion";
import { ChatFrame } from "./ChatFrame";
import { ChatShell } from "./ChatShell";
import styles from "./HeroTransition.module.css";

const VALID_QUESTION_IDS = new Set(QUESTIONS.map((q) => q.id));

const HERO_KPIS = [
  { value: "2,500+", label: "SLA tickets resolved" },
  { value: "Multi-agent AI", label: "RAG, XGBoost & AWS" },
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

  const handleOpenCredentials = () => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("q", "credentials");
      window.history.replaceState(null, "", url.toString());
    }
    setDeepLinkId("credentials");
    setIsChatActive(true);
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
            Jaya Prabha · Forward Deployed Engineer · Bengaluru
          </p>
          <h1 className={styles.display}>Ask me about my work.</h1>
          <p className={styles.bio}>
            I build custom AI systems (multi-agent RAG workflows, demand
            forecasting, and AWS architectures) backed by two years keeping
            enterprise cloud software reliable in production.
          </p>

          <div className={styles.kpiStrip}>
            <button
              type="button"
              className={styles.awsKpiCard}
              onClick={handleOpenCredentials}
              aria-label="AWS Certified Solutions Architect Associate. Click to view credentials."
            >
              <img
                src={assetPath("/aws-saa-badge.png")}
                alt="AWS Certified Solutions Architect Associate badge"
                width={84}
                height={84}
                className={styles.awsBadgeImg}
              />
              <span className={styles.awsKpiMeta}>
                <span className={styles.awsKpiEyebrow}>AWS Certified</span>
                <span className={styles.awsKpiTitle}>
                  Solutions Architect
                </span>
                <span className={styles.awsKpiSub}>Associate (SAA-C03)</span>
              </span>
            </button>

            <div className={styles.kpiGrid}>
              {HERO_KPIS.map((kpi) => (
                <div key={kpi.value} className={styles.kpiCard}>
                  <p className={styles.kpiValue}>{kpi.value}</p>
                  <p className={styles.kpiLabel}>{kpi.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.ctaRow}>
            <button
              type="button"
              className={styles.scrollCue}
              onClick={handleCueClick}
            >
              Scroll to start →
            </button>

            <Link href="/projects" className={styles.projectsLink}>
              Projects showcase →
            </Link>

            <a
              href={assetPath("/Jaya-Prabha-Resume.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.projectsLink}
            >
              Résumé PDF
            </a>
          </div>
        </div>

        <div className={styles.perspectiveStage}>
          <ChatFrame ref={cardRef} />
        </div>
      </section>

      <ChatShell visible={isChatActive} onBackToHero={handleBackToHero} />
    </>
  );
}

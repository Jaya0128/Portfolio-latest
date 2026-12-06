"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SALES_PREDICTION_STEPS } from "@/content/projects";
import { assetPath } from "@/lib/assets";
import styles from "./SalesPredictionView.module.css";

export function SalesPredictionView() {
  const [stepIndex, setStepIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const step = SALES_PREDICTION_STEPS[stepIndex];

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed]);

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          <Link href="/projects" className={styles.navLink}>
            ← Projects
          </Link>
          <Link href="/" className={styles.brand}>
            Jaya Prabha
          </Link>
        </div>

        <a
          className={styles.navLink}
          href={assetPath("/Jaya-Prabha-Resume.pdf")}
          target="_blank"
          rel="noopener noreferrer"
        >
          Résumé PDF
        </a>
      </header>

      <main className={styles.container}>
        <div className={styles.header}>
          <div>
            <div className={styles.metaRow}>
              <span className={styles.badgeShipped}>SHIPPED</span>
              <span className={styles.badgeModel}>XGBoost</span>
            </div>
            <h1 className={styles.title}>Sales Forecasting & Recommendation</h1>
          </div>

          <div
            className={styles.stepper}
            role="tablist"
            aria-label="Project walkthrough steps"
          >
            {SALES_PREDICTION_STEPS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === stepIndex}
                className={`${styles.stepTab} ${
                  idx === stepIndex ? styles.stepTabActive : ""
                }`}
                onClick={() => setStepIndex(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.stageGrid} role="tabpanel">
          <section className={styles.detailsCard} aria-live="polite">
            <p className={styles.stepEyebrow}>{step.stepNumber}</p>
            <h2 className={styles.stepTitle}>{step.title}</h2>
            <p className={styles.stepSummary}>{step.summary}</p>

            <ul className={styles.highlights}>
              {step.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            {step.profile && (
              <div className={styles.profileBox}>
                <p className={styles.subHeading}>{step.profile.name}</p>
                <div className={styles.profileGrid}>
                  {step.profile.details.map((d) => (
                    <div key={d.label} className={styles.profileItem}>
                      <span className={styles.profileLabel}>{d.label}</span>
                      <span className={styles.profileValue}>{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step.recommendations && (
              <div className={styles.profileBox}>
                <p className={styles.subHeading}>
                  Illustrative match scores (Customer A)
                </p>
                <div className={styles.scoreList}>
                  {step.recommendations.map((rec) => (
                    <div key={rec.name} className={styles.scoreRow}>
                      <div className={styles.scoreMeta}>
                        <span>
                          {rec.name} · {rec.price}
                        </span>
                        <span className={styles.scorePct}>{rec.score}%</span>
                      </div>
                      <div className={styles.scoreTrack}>
                        <div
                          className={styles.scoreFill}
                          style={{ width: `${rec.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step.targets && (
              <div className={styles.targetsRow}>
                {step.targets.map((t) => (
                  <div key={t.label} className={styles.targetCard}>
                    <p className={styles.targetVal}>{t.value}</p>
                    <p className={styles.targetLabel}>{t.label}</p>
                  </div>
                ))}
              </div>
            )}

            {step.businessUses && (
              <div className={styles.useList}>
                {step.businessUses.map((u) => (
                  <div key={u.area} className={styles.useItem}>
                    <span className={styles.useArea}>{u.area}</span>
                    <span>{u.detail}</span>
                  </div>
                ))}
              </div>
            )}

            <div className={styles.stepNav}>
              <button
                type="button"
                className={styles.stepBtn}
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              >
                ← Previous
              </button>
              <button
                type="button"
                className={styles.stepBtn}
                disabled={stepIndex === SALES_PREDICTION_STEPS.length - 1}
                onClick={() =>
                  setStepIndex((i) =>
                    Math.min(SALES_PREDICTION_STEPS.length - 1, i + 1)
                  )
                }
              >
                Next step →
              </button>
            </div>
          </section>

          <figure className={styles.mediaCard}>
            <button
              type="button"
              className={styles.zoomBtn}
              onClick={() => setZoomed(true)}
              aria-label={`Expand ${step.label} slide`}
            >
              <img
                src={assetPath(step.image)}
                alt={step.imageAlt}
                className={styles.slideImg}
              />
            </button>
            <figcaption className={styles.mediaCaption}>
              <span>{step.label} · Illustrative demo on simulated data</span>
              <span>Click image to expand</span>
            </figcaption>
          </figure>
        </div>
      </main>

      {zoomed && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={step.title}
          onClick={() => setZoomed(false)}
        >
          <div
            className={styles.lightboxInner}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setZoomed(false)}
            >
              Close (Esc)
            </button>
            <img
              src={assetPath(step.image)}
              alt={step.imageAlt}
              className={styles.lightboxImg}
            />
          </div>
        </div>
      )}
    </div>
  );
}

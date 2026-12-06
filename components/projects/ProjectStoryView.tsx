"use client";

import { useState } from "react";
import Link from "next/link";
import type { StoryProject } from "@/content/projects";
import { assetPath } from "@/lib/assets";
import styles from "./ProjectStoryView.module.css";

interface ProjectStoryViewProps {
  project: StoryProject;
}

export function ProjectStoryView({ project }: ProjectStoryViewProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = project.steps[stepIndex];
  const activeSet = new Set(step.activeNodes);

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
              <span className={styles.badgeStatus}>{project.status}</span>
              <span className={styles.badgeModel}>{project.badgeLabel}</span>
            </div>
            <h1 className={styles.title}>{project.title}</h1>
          </div>

          <div
            className={styles.stepper}
            role="tablist"
            aria-label="Project walkthrough steps"
          >
            {project.steps.map((item, idx) => (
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

            <ul className={styles.points}>
              {step.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className={styles.stackSection}>
              <p className={styles.subHeading}>Technologies</p>
              <div className={styles.stackRow}>
                {project.stack.map((tech) => (
                  <span key={tech} className={styles.stackChip}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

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
                disabled={stepIndex === project.steps.length - 1}
                onClick={() =>
                  setStepIndex((i) =>
                    Math.min(project.steps.length - 1, i + 1)
                  )
                }
              >
                Next step →
              </button>
            </div>
          </section>

          <aside className={styles.pipelineCard} aria-label="System pipeline">
            <p className={styles.subHeading}>Architecture & Pipeline Flow</p>

            <ol className={styles.pipelineList}>
              {project.pipeline.map((node, idx) => {
                const isActive = activeSet.has(idx);
                return (
                  <li key={node.title} className={styles.pipelineItem}>
                    <div
                      className={`${styles.pipelineNode} ${
                        isActive ? styles.pipelineNodeActive : ""
                      }`}
                    >
                      <span className={styles.nodeTitle}>{node.title}</span>
                      <span className={styles.nodeDetail}>{node.detail}</span>
                    </div>
                    {idx < project.pipeline.length - 1 && (
                      <span className={styles.pipelineArrow} aria-hidden="true">
                        ↓
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            <div className={styles.demoBox}>
              <p className={styles.demoText}>{project.demoNote}</p>
              {project.relatedChatHref && (
                <Link
                  href={project.relatedChatHref}
                  className={styles.relatedLink}
                >
                  See Concierge AI in Q&amp;A chat →
                </Link>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

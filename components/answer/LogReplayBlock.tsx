"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Block } from "@/content/types";
import styles from "./visualBlocks.module.css";

type LogReplayBlockData = Extract<Block, { type: "logReplay" }>;

export function LogReplayBlock({ block }: { block: LogReplayBlockData }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-log-line]",
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
          stagger: 0.09,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        "[data-log-outcome]",
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          delay: block.lines.length * 0.09 + 0.08,
          ease: "power3.out",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [block]);

  return (
    <div ref={rootRef} className={styles.receiptWrap}>
      <div className={styles.receipt}>
        <div className={styles.receiptHeader}>
          <span>INCIDENT LOG REPLAY</span>
          <span>PROD-TRACE</span>
        </div>

        <ol className={styles.receiptLines} aria-label="Incident log replay">
          {block.lines.map((line, index) => {
            const flagClass =
              line.flag === "cause"
                ? styles.flagCause
                : line.flag === "fix"
                ? styles.flagFix
                : "";

            return (
              <li
                key={`${line.t}-${index}`}
                data-log-line
                className={`${styles.receiptLine} ${flagClass}`}
              >
                <span className={styles.receiptTime}>{line.t}</span>
                <span>{line.text}</span>
              </li>
            );
          })}
        </ol>

        <div data-log-outcome className={styles.receiptOutcome}>
          OUTCOME: {block.outcome}
        </div>
      </div>

      {/* Torn paper bottom edge */}
      <svg
        className={styles.tornEdge}
        viewBox="0 0 360 12"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth="2"
          points="0,0 15,10 30,2 45,10 60,2 75,10 90,2 105,10 120,2 135,10 150,2 165,10 180,2 195,10 210,2 225,10 240,2 255,10 270,2 285,10 300,2 315,10 330,2 345,10 360,0"
        />
      </svg>
    </div>
  );
}

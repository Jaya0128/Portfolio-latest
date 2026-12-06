"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Block } from "@/content/types";
import styles from "./visualBlocks.module.css";

type TimelineBlockData = Extract<Block, { type: "timeline" }>;

export function TimelineBlock({ block }: { block: TimelineBlockData }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const trackProp = isMobile ? { scaleY: 0 } : { scaleX: 0 };
      const trackTo = isMobile ? { scaleY: 1 } : { scaleX: 1 };

      gsap.fromTo(
        "[data-timeline-track]",
        trackProp,
        { ...trackTo, duration: 0.5, ease: "power3.out" }
      );

      gsap.fromTo(
        "[data-timeline-stop]",
        { opacity: 0, scale: 0.9, y: 8 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.06,
          delay: 0.12,
          ease: "power3.out",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [block]);

  return (
    <div ref={rootRef} className={styles.timelineWrap}>
      <div
        data-timeline-track
        className={styles.timelineTrack}
        aria-hidden="true"
      />
      <ol className={styles.timelineList} aria-label="Timeline">
        {block.items.map((item) => (
          <li
            key={`${item.when}-${item.title}`}
            data-timeline-stop
            className={styles.timelineStop}
          >
            <span className={styles.timelineDot} aria-hidden="true" />
            <div className={styles.timelineCard}>
              <span className={styles.timelineWhen}>{item.when}</span>
              <span className={styles.timelineTitle}>{item.title}</span>
              <span className={styles.timelineNote}>{item.note}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

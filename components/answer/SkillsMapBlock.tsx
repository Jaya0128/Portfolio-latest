"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Block } from "@/content/types";
import styles from "./visualBlocks.module.css";

type SkillsMapBlockData = Extract<Block, { type: "skillsMap" }>;

const DEPTH_CLASS: Record<"shipped" | "built" | "studied", string> = {
  shipped: styles.depthShipped,
  built: styles.depthBuilt,
  studied: styles.depthStudied,
};

export function SkillsMapBlock({ block }: { block: SkillsMapBlockData }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-skill-chip]",
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
          stagger: 0.025,
          ease: "power3.out",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [block]);

  return (
    <div ref={rootRef} className={styles.skillsWrap}>
      {block.groups.map((group) => (
        <section key={group.name} className={styles.skillBand}>
          <h3 className={styles.bandLabel}>{group.name}</h3>
          <ul className={styles.skillChips}>
            {group.skills.map((skill) => (
              <li
                key={skill.name}
                data-skill-chip
                className={`${styles.skillChip} ${DEPTH_CLASS[skill.depth]}`}
              >
                {skill.name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

import { forwardRef } from "react";
import styles from "./ChatFrame.module.css";

const PREVIEW_CHIPS: { text: string; accent: "teal" | "pink" | "marigold" }[] = [
  { text: "Who are you, in 30 seconds?", accent: "marigold" },
  { text: "What have you actually built?", accent: "pink" },
  { text: "Walk me through Concierge AI.", accent: "teal" },
];

export const ChatFrame = forwardRef<HTMLDivElement>(function ChatFrame(_, ref) {
  return (
    <div ref={ref} className={styles.frame} aria-hidden="true">
      <div className={styles.topBar}>
        <span className={styles.skeletonBrand} />
        <span className={styles.skeletonPill} />
      </div>

      <div className={styles.body}>
        <aside className={styles.rail}>
          <span className={styles.skeletonRailTitle} />
          <span className={styles.skeletonRailItem} />
          <span className={styles.skeletonRailItem} />
        </aside>

        <div className={styles.stage}>
          <div className={styles.chips}>
            {PREVIEW_CHIPS.map((chip) => (
              <span key={chip.text} className={styles.chip}>
                <span
                  className={`${styles.chipAccent} ${styles[chip.accent]}`}
                />
                {chip.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

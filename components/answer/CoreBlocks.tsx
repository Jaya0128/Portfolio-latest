import Link from "next/link";
import type { Block } from "@/content/types";
import { assetPath } from "@/lib/assets";
import styles from "./blocks.module.css";

type LeadBlockData = Extract<Block, { type: "lead" }>;
type ProseBlockData = Extract<Block, { type: "prose" }>;
type MetricsBlockData = Extract<Block, { type: "metrics" }>;
type CardsBlockData = Extract<Block, { type: "cards" }>;
type CompareBlockData = Extract<Block, { type: "compare" }>;
type CredentialsBlockData = Extract<Block, { type: "credentials" }>;

export function LeadBlock({ block }: { block: LeadBlockData }) {
  return (
    <div className={styles.leadBlock}>
      <p data-lead-text className={styles.leadText}>
        {block.text}
      </p>
      <span className={styles.leadRule} aria-hidden="true" />
    </div>
  );
}

export function ProseBlock({ block }: { block: ProseBlockData }) {
  return <p className={styles.proseText}>{block.text}</p>;
}

export function MetricsBlock({ block }: { block: MetricsBlockData }) {
  return (
    <div className={styles.metricsGrid}>
      {block.items.map((item) => (
        <div
          key={`${item.value}-${item.label}`}
          className={styles.metricCard}
        >
          <p className={styles.metricValue}>{item.value}</p>
          <p className={styles.metricLabel}>{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export function CardsBlock({
  block,
  onNavigate,
}: {
  block: CardsBlockData;
  onNavigate?: (questionId: string) => void;
}) {
  return (
    <div className={styles.cardsGrid}>
      {block.items.map((item) => {
        const isInternalQuestion = item.href?.startsWith("/?q=");
        const targetId = isInternalQuestion
          ? item.href?.slice("/?q=".length)
          : undefined;

        return (
          <article key={item.title} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              {item.tag && <span className={styles.stickerTag}>{item.tag}</span>}
            </div>
            <p className={styles.cardBody}>{item.body}</p>
            {item.href &&
              (isInternalQuestion && targetId && onNavigate ? (
                <button
                  type="button"
                  className={styles.cardLink}
                  onClick={() => onNavigate(targetId)}
                >
                  See architecture →
                </button>
              ) : item.href.startsWith("/projects") ? (
                <Link className={styles.cardLink} href={item.href}>
                  Open case study →
                </Link>
              ) : (
                <a className={styles.cardLink} href={item.href}>
                  Open →
                </a>
              ))}
          </article>
        );
      })}
    </div>
  );
}

export function CompareBlock({ block }: { block: CompareBlockData }) {
  return (
    <div className={styles.compareGrid}>
      <div className={styles.compareCol}>
        <h3 className={styles.compareTitle}>{block.left.title}</h3>
        <ul className={styles.compareList}>
          {block.left.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      <div className={styles.compareCol}>
        <h3 className={styles.compareTitle}>{block.right.title}</h3>
        <ul className={styles.compareList}>
          {block.right.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CredentialsBlock({ block }: { block: CredentialsBlockData }) {
  return (
    <div className={styles.credentialsList}>
      {block.items.map((item) => {
        const isAws = Boolean(item.badge);
        const isGold = item.title.toLowerCase().includes("gold medalist");
        const highlightClass = isAws
          ? styles.credentialHighlightTeal
          : isGold
          ? styles.credentialHighlightGold
          : "";

        return (
          <div
            key={item.title}
            className={`${styles.credentialCard} ${highlightClass}`}
          >
            {item.badge && (
              <img
                src={assetPath(item.badge)}
                alt={`${item.title} badge`}
                width={76}
                height={76}
                className={styles.badgeImg}
              />
            )}
            <div className={styles.credentialInfo}>
              <div className={styles.credentialTitleRow}>
                <h3 className={styles.credentialTitle}>{item.title}</h3>
                {isAws && (
                  <span className={styles.credentialPillTeal}>Certified</span>
                )}
                {isGold && (
                  <span className={styles.credentialPillGold}>
                    Gold Medalist
                  </span>
                )}
              </div>
              <p className={styles.credentialMeta}>
                {item.org} · {item.when}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

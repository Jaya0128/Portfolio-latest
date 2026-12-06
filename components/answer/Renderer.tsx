"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import type { Answer, Block, Ink } from "@/content/types";
import { ensureGsapPlugins } from "@/lib/motion";
import {
  CardsBlock,
  CompareBlock,
  CredentialsBlock,
  LeadBlock,
  MetricsBlock,
  ProseBlock,
} from "./CoreBlocks";
import { ContactBlock } from "./ContactBlock";
import { TimelineBlock } from "./TimelineBlock";
import { LogReplayBlock } from "./LogReplayBlock";
import { SkillsMapBlock } from "./SkillsMapBlock";
import styles from "./Renderer.module.css";

const AgentFlowBlock = dynamic(() =>
  import("./AgentFlowBlock").then((m) => m.AgentFlowBlock)
);
const ForecastBlock = dynamic(() =>
  import("./ForecastBlock").then((m) => m.ForecastBlock)
);
const AwsDiagramBlock = dynamic(() =>
  import("./AwsDiagramBlock").then((m) => m.AwsDiagramBlock)
);

interface AnswerRendererProps {
  answer: Answer;
  onNavigate?: (questionId: string) => void;
}

interface BlockRenderContext {
  onNavigate?: (questionId: string) => void;
}

type BlockComponent = (block: Block, ctx: BlockRenderContext) => ReactNode;

const BLOCK_REGISTRY: Record<Block["type"], BlockComponent> = {
  lead: (block) => (
    <LeadBlock block={block as Extract<Block, { type: "lead" }>} />
  ),
  prose: (block) => (
    <ProseBlock block={block as Extract<Block, { type: "prose" }>} />
  ),
  timeline: (block) => (
    <TimelineBlock block={block as Extract<Block, { type: "timeline" }>} />
  ),
  metrics: (block) => (
    <MetricsBlock block={block as Extract<Block, { type: "metrics" }>} />
  ),
  cards: (block, ctx) => (
    <CardsBlock
      block={block as Extract<Block, { type: "cards" }>}
      onNavigate={ctx.onNavigate}
    />
  ),
  agentFlow: (block) => (
    <AgentFlowBlock block={block as Extract<Block, { type: "agentFlow" }>} />
  ),
  logReplay: (block) => (
    <LogReplayBlock block={block as Extract<Block, { type: "logReplay" }>} />
  ),
  forecast: (block) => (
    <ForecastBlock block={block as Extract<Block, { type: "forecast" }>} />
  ),
  awsDiagram: (block) => (
    <AwsDiagramBlock block={block as Extract<Block, { type: "awsDiagram" }>} />
  ),
  skillsMap: (block) => (
    <SkillsMapBlock block={block as Extract<Block, { type: "skillsMap" }>} />
  ),
  compare: (block) => (
    <CompareBlock block={block as Extract<Block, { type: "compare" }>} />
  ),
  credentials: (block) => (
    <CredentialsBlock
      block={block as Extract<Block, { type: "credentials" }>}
    />
  ),
  contact: (block) => (
    <ContactBlock block={block as Extract<Block, { type: "contact" }>} />
  ),
};

const INK_VAR: Record<Ink, string> = {
  red: "var(--red)",
  marigold: "var(--marigold)",
  teal: "var(--teal)",
  pink: "var(--pink)",
  blue: "var(--blue)",
  green: "var(--green)",
};

export function AnswerRenderer({ answer, onNavigate }: AnswerRendererProps) {
  const cardRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current || !stackRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ensureGsapPlugins();
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      const leadEl = stackRef.current?.querySelector<HTMLElement>(
        "[data-lead-text]"
      );
      if (leadEl) {
        split = new SplitText(leadEl, { type: "lines" });
        gsap.fromTo(
          split.lines,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.05,
            ease: "expo.out",
          }
        );
      }

      const items = stackRef.current?.querySelectorAll<HTMLElement>(
        "[data-block-item]"
      );
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          {
            x: (i) => (i % 2 === 0 ? -12 : 12),
            y: 10,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.32,
            stagger: 0.07,
            ease: "power3.out",
          }
        );
      }

      const sourcesEl = cardRef.current?.querySelector<HTMLElement>(
        "[data-answer-sources]"
      );
      if (sourcesEl) {
        gsap.fromTo(
          sourcesEl,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.28,
            delay: Math.min((items?.length ?? 1) * 0.07 + 0.08, 0.55),
            ease: "power3.out",
          }
        );
      }
    }, cardRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, [answer.questionId]);

  const blocks = answer.simple;
  const typeCounts: Record<string, number> = {};

  const cardStyle = {
    "--answer-ink": INK_VAR[answer.ink],
  } as CSSProperties;

  return (
    <article
      ref={cardRef}
      data-flip-id={`history-${answer.questionId}`}
      className={styles.answerCard}
      style={cardStyle}
    >
      <div ref={stackRef} className={styles.blocksStack}>
        {blocks.map((block) => {
          const count = typeCounts[block.type] ?? 0;
          typeCounts[block.type] = count + 1;
          const blockKey = `${answer.questionId}-${block.type}-${count}`;

          const renderBlock = BLOCK_REGISTRY[block.type];
          if (!renderBlock) {
            if (process.env.NODE_ENV === "development") {
              console.warn(
                `[AnswerRenderer] Unknown block type: "${block.type}"`
              );
            }
            return null;
          }

          return (
            <div
              key={blockKey}
              data-block-item
              className={styles.blockItem}
            >
              {renderBlock(block, { onNavigate })}
            </div>
          );
        })}
      </div>

      {answer.sources && answer.sources.length > 0 && (
        <footer data-answer-sources className={styles.sourcesRow}>
          <span className={styles.sourcesLabel}>Related</span>
          {answer.sources.map((src) => {
            const isInternal = src.href.startsWith("/?q=");
            const targetId = isInternal ? src.href.slice("/?q=".length) : "";

            if (isInternal && targetId && onNavigate) {
              return (
                <button
                  key={src.label}
                  type="button"
                  className={styles.sourceLink}
                  onClick={() => onNavigate(targetId)}
                >
                  {src.label}
                </button>
              );
            }

            if (src.href.startsWith("/projects")) {
              return (
                <Link key={src.label} className={styles.sourceLink} href={src.href}>
                  {src.label}
                </Link>
              );
            }

            return (
              <a key={src.label} className={styles.sourceLink} href={src.href}>
                {src.label}
              </a>
            );
          })}
        </footer>
      )}
    </article>
  );
}

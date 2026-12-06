"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Block } from "@/content/types";
import styles from "./visualBlocks.module.css";

type AgentFlowBlockData = Extract<Block, { type: "agentFlow" }>;

export function AgentFlowBlock({ block }: { block: AgentFlowBlockData }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fullPathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  const count = Math.max(block.nodes.length, 1);
  const boxW = 120;
  const boxH = 52;
  const gap = 36;
  const padX = 16;
  const totalW = padX * 2 + count * boxW + Math.max(count - 1, 0) * gap;
  const totalH = 128;
  const boxY = 38;

  const nodeCenters = new Map<string, { x: number; y: number }>();
  block.nodes.forEach((label, idx) => {
    const x = padX + idx * (boxW + gap);
    nodeCenters.set(label, { x, y: boxY });
  });

  // Build slightly imperfect cubic Bezier connector paths (deterministic jitter)
  const edgePaths = block.edges
    .map(([from, to], idx) => {
      const a = nodeCenters.get(from);
      const b = nodeCenters.get(to);
      if (!a || !b) return null;

      const x1 = a.x + boxW;
      const y1 = a.y + boxH / 2;
      const x2 = b.x;
      const y2 = b.y + boxH / 2;
      const jitter = (idx % 2 === 0 ? -1 : 1) * (5 + (idx % 3) * 2);
      const cx1 = x1 + (x2 - x1) * 0.4;
      const cy1 = y1 + jitter;
      const cx2 = x1 + (x2 - x1) * 0.65;
      const cy2 = y2 - jitter;

      return `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
    })
    .filter((d): d is string => Boolean(d));

  // Continuous path across all nodes for the marigold dot travel
  const travelPathD = block.nodes
    .map((label, idx) => {
      const pos = nodeCenters.get(label);
      if (!pos) return "";
      const cx = pos.x + boxW / 2;
      const cy = pos.y + boxH / 2;
      if (idx === 0) return `M ${cx} ${cy}`;
      const prevPos = nodeCenters.get(block.nodes[idx - 1]);
      if (!prevPos) return `L ${cx} ${cy}`;
      const px = prevPos.x + boxW / 2;
      const py = prevPos.y + boxH / 2;
      const jitter = (idx % 2 === 0 ? -1 : 1) * 5;
      return `C ${px + (cx - px) * 0.4} ${py + jitter}, ${
        px + (cx - px) * 0.65
      } ${cy - jitter}, ${cx} ${cy}`;
    })
    .join(" ");

  useEffect(() => {
    if (!rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const paths = rootRef.current?.querySelectorAll<SVGPathElement>(
        "[data-flow-edge]"
      );
      if (paths && paths.length > 0) {
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 0.35,
          stagger: 0.08,
          ease: "power3.out",
        });
      }

      const travelPath = fullPathRef.current;
      const dot = dotRef.current;
      if (travelPath && dot) {
        const totalLength = travelPath.getTotalLength();
        const tracker = { progress: 0 };
        gsap.set(dot, { opacity: 0 });
        gsap.to(tracker, {
          progress: 1,
          duration: 0.55,
          delay: 0.3,
          ease: "power3.out",
          onStart: () => {
            gsap.set(dot, { opacity: 1 });
          },
          onUpdate: () => {
            const pt = travelPath.getPointAtLength(
              tracker.progress * totalLength
            );
            dot.setAttribute("cx", String(pt.x));
            dot.setAttribute("cy", String(pt.y));
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [block]);

  const firstNode = block.nodes[0] ? nodeCenters.get(block.nodes[0]) : null;
  const startDotX = firstNode ? firstNode.x + boxW / 2 : padX + boxW / 2;
  const startDotY = firstNode ? firstNode.y + boxH / 2 : boxY + boxH / 2;

  return (
    <div ref={rootRef} className={styles.diagramCard}>
      <svg
        className={`${styles.diagramSvg} ${styles.diagramSvgResponsive}`}
        viewBox={`0 0 ${totalW} ${totalH}`}
        role="img"
        aria-label={`Flow diagram: ${block.nodes.join(" to ")}`}
      >
        {/* Hidden continuous path for dot travel */}
        <path ref={fullPathRef} d={travelPathD} fill="none" stroke="none" />

        {/* Connector paths */}
        {edgePaths.map((d, idx) => (
          <path
            key={idx}
            data-flow-edge
            d={d}
            fill="none"
            stroke="var(--text-secondary)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        ))}

        {/* Node boxes */}
        {block.nodes.map((label) => {
          const pos = nodeCenters.get(label);
          if (!pos) return null;

          return (
            <g key={label}>
              <rect
                x={pos.x}
                y={pos.y}
                width={boxW}
                height={boxH}
                rx="10"
                fill="var(--surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.25"
              />
              <text
                x={pos.x + boxW / 2}
                y={pos.y + boxH / 2 + 4}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="11"
                fontFamily="var(--font-code)"
                fontWeight="500"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Travelling marigold dot */}
        <circle
          ref={dotRef}
          cx={startDotX}
          cy={startDotY}
          r="5"
          fill="var(--marigold)"
          stroke="var(--bg)"
          strokeWidth="2"
        />
      </svg>

      <ol className={styles.mobileFlow} aria-label="Flow steps">
        {block.nodes.map((label, idx) => (
          <li key={label}>
            <div className={styles.mobileFlowNode}>{label}</div>
            {idx < block.nodes.length - 1 && (
              <div className={styles.mobileFlowArrow} aria-hidden="true">
                ↓
              </div>
            )}
          </li>
        ))}
      </ol>

      <p className={styles.diagramCaption}>{block.caption}</p>

      <div className={styles.srOnly}>
        <p>Flow steps: {block.nodes.join(" -> ")}.</p>
        <p>{block.caption}</p>
      </div>
    </div>
  );
}

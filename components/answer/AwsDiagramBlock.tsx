"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Block } from "@/content/types";
import styles from "./visualBlocks.module.css";

type AwsDiagramBlockData = Extract<Block, { type: "awsDiagram" }>;

interface NodeBox {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface GroupPanel {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  nodes: NodeBox[];
}

export function AwsDiagramBlock({ block }: { block: AwsDiagramBlockData }) {
  const rootRef = useRef<HTMLDivElement>(null);

  // Preserve group order from block.nodes
  const groupOrder: string[] = [];
  const grouped = new Map<string, { id: string; label: string }[]>();
  for (const node of block.nodes) {
    if (!grouped.has(node.group)) {
      groupOrder.push(node.group);
      grouped.set(node.group, []);
    }
    grouped.get(node.group)!.push({ id: node.id, label: node.label });
  }

  // Track which nodes receive edges from outside their own group so they sit on the left slot
  const groupOfNode = new Map<string, string>();
  for (const n of block.nodes) groupOfNode.set(n.id, n.group);
  const crossGroupTargets = new Set<string>();
  for (const [fromId, toId] of block.edges) {
    if (groupOfNode.get(fromId) !== groupOfNode.get(toId)) {
      crossGroupTargets.add(toId);
    }
  }

  // 3-tier architectural layout:
  // Col 1 (Edge) -> Col 2 (Compute) -> Col 3 (AI / Data / Security stacked tiers)
  const svgW = 720;
  const padX = 16;
  const padY = 14;
  const col1X = padX;
  const col1W = 148;
  const col2X = col1X + col1W + 34;
  const col2W = 156;
  const col3X = col2X + col2W + 38;
  const col3W = svgW - col3X - padX;

  const rightGroups = groupOrder.slice(2);
  const tierGap = 12;
  const tierH = 68;
  const totalRightH =
    rightGroups.length > 0
      ? rightGroups.length * tierH + (rightGroups.length - 1) * tierGap
      : 160;
  const svgH = padY * 2 + Math.max(totalRightH, 160);

  const nodePositions = new Map<string, NodeBox>();
  const panels: GroupPanel[] = [];

  // Col 1: first group (e.g. Edge)
  if (groupOrder[0]) {
    const members = grouped.get(groupOrder[0]) ?? [];
    const nodeW = 124;
    const nodeH = 42;
    const gap = 22;
    const contentH = members.length * nodeH + Math.max(members.length - 1, 0) * gap;
    const startY = padY + 30 + Math.max(0, (totalRightH - 38 - contentH) / 2);

    const nodes = members.map((m, idx) => {
      const box: NodeBox = {
        id: m.id,
        label: m.label,
        x: col1X + (col1W - nodeW) / 2,
        y: startY + idx * (nodeH + gap),
        w: nodeW,
        h: nodeH,
      };
      nodePositions.set(m.id, box);
      return box;
    });

    panels.push({
      name: groupOrder[0],
      x: col1X,
      y: padY,
      w: col1W,
      h: totalRightH,
      nodes,
    });
  }

  // Col 2: second group (e.g. Compute)
  if (groupOrder[1]) {
    const members = grouped.get(groupOrder[1]) ?? [];
    const nodeW = 132;
    const nodeH = 46;
    const gap = 18;
    const contentH = members.length * nodeH + Math.max(members.length - 1, 0) * gap;
    const startY = padY + 26 + Math.max(0, (totalRightH - 34 - contentH) / 2);

    const nodes = members.map((m, idx) => {
      const box: NodeBox = {
        id: m.id,
        label: m.label,
        x: col2X + (col2W - nodeW) / 2,
        y: startY + idx * (nodeH + gap),
        w: nodeW,
        h: nodeH,
      };
      nodePositions.set(m.id, box);
      return box;
    });

    panels.push({
      name: groupOrder[1],
      x: col2X,
      y: padY,
      w: col2W,
      h: totalRightH,
      nodes,
    });
  }

  // Col 3: stacked horizontal tiers (AI, Data, Security)
  rightGroups.forEach((groupName, tIdx) => {
    const rawMembers = [...(grouped.get(groupName) ?? [])];
    // Place cross-group targets first (left side) so incoming arrows never cross sibling boxes
    rawMembers.sort((a, b) => {
      const aHit = crossGroupTargets.has(a.id) ? 0 : 1;
      const bHit = crossGroupTargets.has(b.id) ? 0 : 1;
      return aHit - bHit;
    });

    const py = padY + tIdx * (tierH + tierGap);
    const innerPad = 12;
    const hGap = 24;
    const count = Math.max(rawMembers.length, 1);
    const nodeW =
      count === 1
        ? 164
        : Math.floor((col3W - innerPad * 2 - (count - 1) * hGap) / count);
    const nodeH = 36;
    const nodeY = py + 24;

    const nodes = rawMembers.map((m, nIdx) => {
      const box: NodeBox = {
        id: m.id,
        label: m.label,
        x: col3X + innerPad + nIdx * (nodeW + hGap),
        y: nodeY,
        w: nodeW,
        h: nodeH,
      };
      nodePositions.set(m.id, box);
      return box;
    });

    panels.push({
      name: groupName,
      x: col3X,
      y: py,
      w: col3W,
      h: tierH,
      nodes,
    });
  });

  const edgePaths = block.edges
    .map(([fromId, toId]) => {
      const from = nodePositions.get(fromId);
      const to = nodePositions.get(toId);
      if (!from || !to) return null;

      // Same X column -> vertical connector
      if (Math.abs(from.x - to.x) < 10) {
        const x = from.x + from.w / 2;
        const y1 = from.y < to.y ? from.y + from.h : from.y;
        const y2 = from.y < to.y ? to.y : to.y + to.h;
        return `M ${x} ${y1} L ${x} ${y2}`;
      }

      // Same Y row -> straight horizontal connector
      if (Math.abs(from.y - to.y) < 10) {
        const goRight = from.x < to.x;
        const x1 = goRight ? from.x + from.w : from.x;
        const x2 = goRight ? to.x : to.x + to.w;
        const y = from.y + from.h / 2;
        return `M ${x1} ${y} L ${x2} ${y}`;
      }

      // Smooth cubic Bezier across columns/tiers
      const goRight = from.x < to.x;
      const x1 = goRight ? from.x + from.w : from.x;
      const y1 = from.y + from.h / 2;
      const x2 = goRight ? to.x : to.x + to.w;
      const y2 = to.y + to.h / 2;
      const midX = (x1 + x2) / 2;
      return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
    })
    .filter((d): d is string => Boolean(d));

  useEffect(() => {
    if (!rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-aws-panel]",
        { opacity: 0, x: -10 },
        {
          opacity: 1,
          x: 0,
          duration: 0.32,
          stagger: 0.06,
          ease: "power3.out",
        }
      );

      const arrows = rootRef.current?.querySelectorAll<SVGPathElement>(
        "[data-aws-edge]"
      );
      if (arrows && arrows.length > 0) {
        arrows.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        gsap.to(arrows, {
          strokeDashoffset: 0,
          duration: 0.32,
          stagger: 0.05,
          delay: 0.22,
          ease: "power3.out",
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [block]);

  return (
    <div ref={rootRef} className={styles.diagramCard}>
      <svg
        className={`${styles.diagramSvg} ${styles.diagramSvgResponsive}`}
        viewBox={`0 0 ${svgW} ${svgH}`}
        role="img"
        aria-label={`AWS architecture diagram across ${groupOrder.join(", ")}`}
      >
        <defs>
          <marker
            id="aws-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
          </marker>
        </defs>

        {/* 1. Teal group panel backgrounds */}
        {panels.map((panel) => (
          <g key={panel.name} data-aws-panel>
            <rect
              x={panel.x}
              y={panel.y}
              width={panel.w}
              height={panel.h}
              rx="10"
              fill="rgba(45, 212, 191, 0.06)"
              stroke="rgba(45, 212, 191, 0.35)"
              strokeWidth="1.25"
            />
            <text
              x={panel.x + 12}
              y={panel.y + 16}
              fill="var(--teal)"
              fontSize="9.5"
              fontFamily="var(--font-code)"
              fontWeight="500"
              letterSpacing="0.06em"
            >
              {panel.name.toUpperCase()}
            </text>
          </g>
        ))}

        {/* 2. Connector arrows (underneath node boxes) */}
        {edgePaths.map((d, idx) => (
          <path
            key={idx}
            data-aws-edge
            d={d}
            fill="none"
            stroke="rgba(45, 212, 191, 0.75)"
            strokeWidth="1.6"
            markerEnd="url(#aws-arrow)"
          />
        ))}

        {/* 3. Node boxes & labels */}
        {panels.map((panel) =>
          panel.nodes.map((node) => {
            const words = node.label.split(" ");
            const mid = Math.ceil(words.length / 2);
            const shouldWrap = node.label.length > 20 && words.length > 1;
            const line1 = shouldWrap
              ? words.slice(0, mid).join(" ")
              : node.label;
            const line2 = shouldWrap ? words.slice(mid).join(" ") : "";

            return (
              <g key={node.id} data-aws-panel>
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="7"
                  fill="var(--surface)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.25"
                />
                <text
                  x={node.x + node.w / 2}
                  y={line2 ? node.y + node.h / 2 - 2 : node.y + node.h / 2 + 3.5}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10"
                  fontFamily="var(--font-code)"
                >
                  {line1}
                </text>
                {line2 && (
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + node.h / 2 + 10}
                    textAnchor="middle"
                    fill="var(--text-primary)"
                    fontSize="10"
                    fontFamily="var(--font-code)"
                  >
                    {line2}
                  </text>
                )}
              </g>
            );
          })
        )}
      </svg>

      <div className={styles.mobileAws}>
        {panels.map((p) => (
          <div key={p.name} className={styles.mobileAwsPanel}>
            <p className={styles.mobileAwsTitle}>{p.name}</p>
            {p.nodes.map((n) => (
              <div key={n.id} className={styles.mobileAwsNode}>
                {n.label}
              </div>
            ))}
          </div>
        ))}
      </div>

      <p className={styles.diagramCaption}>{block.caption}</p>

      <div className={styles.srOnly}>
        <ul>
          {panels.map((p) => (
            <li key={p.name}>
              {p.name}: {p.nodes.map((n) => n.label).join(", ")}
            </li>
          ))}
        </ul>
        <p>{block.caption}</p>
      </div>
    </div>
  );
}

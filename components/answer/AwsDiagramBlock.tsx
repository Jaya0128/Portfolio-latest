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

  // Layout groups horizontally across columns
  const cols = Math.max(groupOrder.length, 1);
  const panelW = 148;
  const colGap = 24;
  const padX = 14;
  const padY = 16;
  const nodeW = 128;
  const nodeH = 44;
  const nodeGap = 14;
  const panelHeaderH = 30;

  const maxNodesInGroup = Math.max(
    ...groupOrder.map((g) => grouped.get(g)?.length ?? 1),
    1
  );
  const panelH =
    panelHeaderH + maxNodesInGroup * nodeH + (maxNodesInGroup - 1) * nodeGap + 18;

  const svgW = padX * 2 + cols * panelW + Math.max(cols - 1, 0) * colGap;
  const svgH = padY * 2 + panelH;

  const nodePositions = new Map<string, NodeBox>();
  const panels: GroupPanel[] = groupOrder.map((groupName, gIdx) => {
    const px = padX + gIdx * (panelW + colGap);
    const py = padY;
    const members = grouped.get(groupName) ?? [];
    const nodeBoxes: NodeBox[] = members.map((m, nIdx) => {
      const nx = px + (panelW - nodeW) / 2;
      const ny = py + panelHeaderH + nIdx * (nodeH + nodeGap);
      const box: NodeBox = {
        id: m.id,
        label: m.label,
        x: nx,
        y: ny,
        w: nodeW,
        h: nodeH,
      };
      nodePositions.set(m.id, box);
      return box;
    });

    return {
      name: groupName,
      x: px,
      y: py,
      w: panelW,
      h: panelH,
      nodes: nodeBoxes,
    };
  });

  const edgePaths = block.edges
    .map(([fromId, toId]) => {
      const from = nodePositions.get(fromId);
      const to = nodePositions.get(toId);
      if (!from || !to) return null;

      // Connect horizontally if different columns, vertically if same column
      if (Math.abs(from.x - to.x) < 10) {
        const x = from.x + from.w / 2;
        const y1 = from.y < to.y ? from.y + from.h : from.y;
        const y2 = from.y < to.y ? to.y : to.y + to.h;
        return `M ${x} ${y1} L ${x} ${y2}`;
      }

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
        { opacity: 0, x: -12 },
        {
          opacity: 1,
          x: 0,
          duration: 0.35,
          stagger: 0.07,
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
          duration: 0.35,
          stagger: 0.06,
          delay: 0.25,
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
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
          </marker>
        </defs>

        {/* Teal group panels */}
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
              x={panel.x + 10}
              y={panel.y + 19}
              fill="var(--teal)"
              fontSize="10"
              fontFamily="var(--font-code)"
              fontWeight="500"
            >
              {panel.name.toUpperCase()}
            </text>

            {panel.nodes.map((node) => {
              const words = node.label.split(" ");
              const mid = Math.ceil(words.length / 2);
              const line1 =
                node.label.length > 18 ? words.slice(0, mid).join(" ") : node.label;
              const line2 =
                node.label.length > 18 ? words.slice(mid).join(" ") : "";

              return (
                <g key={node.id}>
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
                    y={line2 ? node.y + 18 : node.y + 26}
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
                      y={node.y + 32}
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
            })}
          </g>
        ))}

        {/* Arrows */}
        {edgePaths.map((d, idx) => (
          <path
            key={idx}
            data-aws-edge
            d={d}
            fill="none"
            stroke="var(--text-secondary)"
            strokeWidth="1.5"
            markerEnd="url(#aws-arrow)"
          />
        ))}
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

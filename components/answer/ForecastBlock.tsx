"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Block } from "@/content/types";
import styles from "./visualBlocks.module.css";

type ForecastBlockData = Extract<Block, { type: "forecast" }>;

export function ForecastBlock({ block }: { block: ForecastBlockData }) {
  const rootRef = useRef<HTMLDivElement>(null);

  const svgW = 680;
  const svgH = 210;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 30;
  const padBottom = 38;
  const plotW = svgW - padLeft - padRight;
  const plotH = svgH - padTop - padBottom;
  const baselineY = padTop + plotH;

  const maxVal = Math.max(...block.high, ...block.values, ...block.baseline, 1);
  const yMax = Math.ceil(maxVal * 1.08);
  const yFor = (v: number) => padTop + plotH - (v / yMax) * plotH;

  const slotW = plotW / Math.max(block.months.length, 1);
  const barW = Math.min(28, slotW * 0.56);

  const baselinePoints = block.baseline
    .map((val, idx) => {
      const cx = padLeft + idx * slotW + slotW / 2;
      return `${cx},${yFor(val)}`;
    })
    .join(" ");

  useEffect(() => {
    if (!rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-forecast-bar]",
        { scaleY: 0, transformOrigin: "50% 100%" },
        {
          scaleY: 1,
          duration: 0.4,
          stagger: 0.04,
          ease: "power3.out",
        }
      );
      gsap.fromTo(
        "[data-forecast-whisker]",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.3,
          delay: 0.35,
          ease: "power3.out",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [block]);

  return (
    <div ref={rootRef} className={styles.diagramCard}>
      <span className={styles.forecastSticker}>XGBOOST</span>

      <div className={styles.forecastScroll}>
        <svg
          className={`${styles.diagramSvg} ${styles.forecastSvg}`}
          viewBox={`0 0 ${svgW} ${svgH}`}
          role="img"
          aria-label="12-month sales forecast bar chart with confidence ranges and seasonal-naive baseline"
        >
        {/* Horizontal axis */}
        <line
          x1={padLeft}
          y1={baselineY}
          x2={svgW - padRight}
          y2={baselineY}
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />

        {/* Bars + whiskers + month labels */}
        {block.months.map((month, idx) => {
          const val = block.values[idx] ?? 0;
          const low = block.low[idx] ?? val;
          const high = block.high[idx] ?? val;

          const cx = padLeft + idx * slotW + slotW / 2;
          const barX = cx - barW / 2;
          const barTop = yFor(val);
          const barH = Math.max(baselineY - barTop, 0);

          const lowY = yFor(low);
          const highY = yFor(high);

          return (
            <g key={month}>
              <rect
                data-forecast-bar
                x={barX}
                y={barTop}
                width={barW}
                height={barH}
                rx="4"
                fill="var(--blue)"
                fillOpacity="0.85"
              />

              <g data-forecast-whisker>
                <line
                  x1={cx}
                  y1={highY}
                  x2={cx}
                  y2={lowY}
                  stroke="var(--text-secondary)"
                  strokeWidth="1.5"
                />
                <line
                  x1={cx - 4}
                  y1={highY}
                  x2={cx + 4}
                  y2={highY}
                  stroke="var(--text-secondary)"
                  strokeWidth="1.5"
                />
                <line
                  x1={cx - 4}
                  y1={lowY}
                  x2={cx + 4}
                  y2={lowY}
                  stroke="var(--text-secondary)"
                  strokeWidth="1.5"
                />
              </g>

              <text
                x={cx}
                y={baselineY + 18}
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="11"
                fontFamily="var(--font-code)"
              >
                {month}
              </text>
            </g>
          );
        })}

        {/* Dashed baseline */}
        <polyline
          points={baselinePoints}
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="1.75"
          strokeDasharray="5 4"
        />
        </svg>
      </div>

      <p className={styles.diagramCaption}>
        {block.note} Solid blue bars: forecast · Whiskers: confidence range ·
        Dashed line: seasonal-naive baseline.
      </p>

      <table className={styles.srOnly}>
        <caption>Monthly sales forecast</caption>
        <thead>
          <tr>
            <th>Month</th>
            <th>Forecast</th>
            <th>Range</th>
            <th>Baseline</th>
          </tr>
        </thead>
        <tbody>
          {block.months.map((m, idx) => (
            <tr key={m}>
              <td>{m}</td>
              <td>{block.values[idx]}</td>
              <td>
                {block.low[idx]} to {block.high[idx]}
              </td>
              <td>{block.baseline[idx]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

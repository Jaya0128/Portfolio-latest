"use client";

import { useState } from "react";
import type { Block } from "@/content/types";
import { assetPath } from "@/lib/assets";
import styles from "./blocks.module.css";

type ContactBlockData = Extract<Block, { type: "contact" }>;

const DEFAULT_SUBJECT = "Applied AI role at [your company]";
const DEFAULT_BODY = "Hi Jaya, I saw your site and…";

export function ContactBlock({ block }: { block: ContactBlockData }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(block.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${block.email}?subject=${encodeURIComponent(
    DEFAULT_SUBJECT
  )}&body=${encodeURIComponent(DEFAULT_BODY)}`;

  return (
    <div className={styles.contactCard}>
      <div className={styles.contactHeader}>
        <span className={styles.contactHeaderLabel}>Composed message</span>
        {copied && (
          <span className={styles.copiedStamp} role="status">
            COPIED
          </span>
        )}
      </div>

      <div className={styles.contactFields}>
        <div className={styles.contactRow}>
          <span className={styles.contactKey}>To</span>
          <span>{block.email}</span>
        </div>
        <div className={styles.contactRow}>
          <span className={styles.contactKey}>Subject</span>
          <span>{DEFAULT_SUBJECT}</span>
        </div>
        <div className={styles.contactRow}>
          <span className={styles.contactKey}>Body</span>
          <span>{DEFAULT_BODY}</span>
        </div>
      </div>

      <div className={styles.contactActions}>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
          onClick={handleCopy}
        >
          Copy email
        </button>
        <a className={styles.actionBtn} href={mailtoHref}>
          Open in mail
        </a>
      </div>

      <div className={styles.contactLinks}>
        {block.links.map((link) => {
          const isTodo = link.href.startsWith("TODO:");
          if (isTodo) {
            return (
              <span key={link.label} className={styles.todoLink}>
                {link.label}: {link.href}
              </span>
            );
          }

          if (link.href.startsWith("tel:") || link.href.startsWith("mailto:")) {
            return (
              <a
                key={link.label}
                className={styles.contactLink}
                href={link.href}
              >
                {link.label}
              </a>
            );
          }

          return (
            <a
              key={link.label}
              className={styles.contactLink}
              href={assetPath(link.href)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}

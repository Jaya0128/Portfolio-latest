import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS } from "@/content/projects";
import { assetPath } from "@/lib/assets";
import styles from "./projects.module.css";

export const metadata: Metadata = {
  title: "Projects | Jaya Prabha",
  description: "Project case studies and applied AI demos by Jaya Prabha.",
};

export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          <Link href="/" className={styles.navLink}>
            ← Back to home
          </Link>
          <Link href="/" className={styles.brand}>
            Jaya Prabha
          </Link>
        </div>

        <a
          className={styles.navLink}
          href={assetPath("/Jaya-Prabha-Resume.pdf")}
          target="_blank"
          rel="noopener noreferrer"
        >
          Résumé PDF
        </a>
      </header>

      <main className={styles.container}>
        <div>
          <p className={styles.eyebrow}>Projects Showcase</p>
          <h1 className={styles.title}>Selected Work & Case Studies</h1>
          <p className={styles.subtitle}>
            Deep-dive walkthroughs of what I&apos;ve built, how the models work,
            and the business outcomes they target.
          </p>
        </div>

        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={project.href}
              className={styles.card}
            >
              <div className={styles.cardBadges}>
                <span className={styles.badgeShipped}>{project.status}</span>
                <span className={styles.badgeModel}>{project.model}</span>
              </div>

              <h2 className={styles.cardTitle}>{project.title}</h2>
              <p className={styles.cardSummary}>{project.summary}</p>

              <div className={styles.outcomeChips}>
                {project.outcomes.map((o) => (
                  <span key={o} className={styles.outcomeChip}>
                    {o}
                  </span>
                ))}
              </div>

              <span className={styles.cardCta}>Open case study →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

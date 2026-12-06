import { HeroTransition } from "@/components/HeroTransition";
import { ANSWERS } from "@/content/answers";
import { QUESTIONS } from "@/content/questions";
import type { Block } from "@/content/types";

function blockToPlainText(block: Block): string {
  switch (block.type) {
    case "lead":
    case "prose":
      return block.text;
    case "timeline":
      return block.items
        .map((i) => `${i.when}: ${i.title} (${i.note})`)
        .join("; ");
    case "metrics":
      return block.items.map((i) => `${i.value} ${i.label}`).join("; ");
    case "cards":
      return block.items.map((i) => `${i.title}: ${i.body}`).join("; ");
    case "agentFlow":
      return `${block.nodes.join(" -> ")}. ${block.caption}`;
    case "logReplay":
      return `${block.lines.map((l) => `${l.t} ${l.text}`).join("; ")}. Outcome: ${block.outcome}`;
    case "forecast":
      return `${block.months
        .map((m, idx) => `${m}: ${block.values[idx]}`)
        .join(", ")}. ${block.note}`;
    case "awsDiagram":
      return `${block.nodes
        .map((n) => `${n.group}: ${n.label}`)
        .join("; ")}. ${block.caption}`;
    case "skillsMap":
      return block.groups
        .map((g) => `${g.name}: ${g.skills.map((s) => s.name).join(", ")}`)
        .join("; ");
    case "compare":
      return `${block.left.title}: ${block.left.points.join(", ")} | ${block.right.title}: ${block.right.points.join(", ")}`;
    case "credentials":
      return block.items
        .map((i) => `${i.title} — ${i.org} (${i.when})`)
        .join("; ");
    case "contact":
      return `${block.email} (${block.links.map((l) => l.label).join(", ")})`;
  }
}

export default function HomePage() {
  return (
    <main>
      <HeroTransition />

      {/* Crawlable plain-HTML index of all 14 questions and answers */}
      <section className="srOnly" aria-hidden="true">
        <h2>Questions and Answers</h2>
        {QUESTIONS.map((q) => {
          const ans = ANSWERS[q.id];
          if (!ans) return null;
          return (
            <article key={q.id}>
              <h3>{q.text}</h3>
              <p>{ans.simple.map(blockToPlainText).join(" ")}</p>
              <p>{ans.deep.map(blockToPlainText).join(" ")}</p>
            </article>
          );
        })}
      </section>
    </main>
  );
}

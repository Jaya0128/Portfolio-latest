import type { Metadata } from "next";
import { ProjectStoryView } from "@/components/projects/ProjectStoryView";
import { CONCIERGE_PROJECT } from "@/content/projects";

export const metadata: Metadata = {
  title: "Concierge AI Travel Assistant | Jaya Prabha",
  description:
    "AI-powered travel assistant using LLMs, RAG, and multi-agent workflows.",
};

export default function ConciergeProjectPage() {
  return <ProjectStoryView project={CONCIERGE_PROJECT} />;
}

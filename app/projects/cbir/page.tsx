import type { Metadata } from "next";
import { ProjectStoryView } from "@/components/projects/ProjectStoryView";
import { CBIR_PROJECT } from "@/content/projects";

export const metadata: Metadata = {
  title: "CBIR White Blood Cell Retrieval | Jaya Prabha",
  description:
    "Content-Based Image Retrieval system for White Blood Cell images using VGG16, HOG, Gabor, SIFT, K-Means, Flask, and SQLite.",
};

export default function CbirProjectPage() {
  return <ProjectStoryView project={CBIR_PROJECT} />;
}

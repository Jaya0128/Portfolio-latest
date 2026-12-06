export type Audience = "hiring" | "engineer";
export type Ink = "red" | "marigold" | "teal" | "pink" | "blue" | "green";

export interface Question {
  id: string; // also the deep-link slug
  text: string; // what the chip says
  audience: Audience;
  aliases: string[]; // extra phrasings for fuzzy search
  next: string[]; // ids of 2-3 follow-up questions
}

export interface Answer {
  questionId: string;
  ink: Ink;
  simple: Block[]; // recruiter depth
  deep: Block[]; // engineer depth
  sources?: { label: string; href: string }[];
}

export type Block =
  | { type: "lead"; text: string }
  | { type: "prose"; text: string }
  | { type: "timeline"; items: { when: string; title: string; note: string }[] }
  | { type: "metrics"; items: { value: string; label: string }[] }
  | {
      type: "cards";
      items: {
        title: string;
        tag?: "SHIPPED" | "IN PROGRESS" | "COURSE PROJECT";
        body: string;
        href?: string;
      }[];
    }
  | {
      type: "agentFlow";
      nodes: string[];
      edges: [string, string][];
      caption: string;
    }
  | {
      type: "logReplay";
      lines: { t: string; text: string; flag?: "cause" | "fix" }[];
      outcome: string;
    }
  | {
      type: "forecast";
      months: string[];
      values: number[];
      low: number[];
      high: number[];
      baseline: number[];
      note: string;
    }
  | {
      type: "awsDiagram";
      nodes: { id: string; label: string; group: string }[];
      edges: [string, string][];
      caption: string;
    }
  | {
      type: "skillsMap";
      groups: {
        name: string;
        skills: { name: string; depth: "shipped" | "built" | "studied" }[];
      }[];
    }
  | {
      type: "compare";
      left: { title: string; points: string[] };
      right: { title: string; points: string[] };
    }
  | {
      type: "credentials";
      items: { title: string; org: string; when: string; badge?: string }[];
    }
  | { type: "contact"; email: string; links: { label: string; href: string }[] };

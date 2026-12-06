import { describe, expect, it } from "vitest";
import { QUESTIONS } from "./questions";
import { ANSWERS } from "./answers";
import type { Block, Ink } from "./types";

const VALID_INKS = new Set<Ink>([
  "red",
  "marigold",
  "teal",
  "pink",
  "blue",
  "green",
]);

function getInksUsedInBlocks(blocks: Block[], primaryInk: Ink): Set<Ink> {
  const inks = new Set<Ink>([primaryInk]);

  for (const block of blocks) {
    if (block.type === "agentFlow") {
      // Per DESIGN.md: a marigold dot travels the path
      inks.add("marigold");
    } else if (block.type === "logReplay") {
      // Per DESIGN.md: cause gets a red marker swipe, fix gets green
      for (const line of block.lines) {
        if (line.flag === "cause") inks.add("red");
        if (line.flag === "fix") inks.add("green");
      }
    }
  }

  return inks;
}

describe("Question bank and answers", () => {
  const questionIds = new Set(QUESTIONS.map((q) => q.id));

  it("contains all 12 questions (6 hiring, 6 engineer) with unique ids", () => {
    expect(QUESTIONS).toHaveLength(12);
    expect(questionIds.size).toBe(12);
    expect(QUESTIONS.filter((q) => q.audience === "hiring")).toHaveLength(6);
    expect(QUESTIONS.filter((q) => q.audience === "engineer")).toHaveLength(6);
  });

  it("checks every question has an answer with both simple and deep variants", () => {
    for (const question of QUESTIONS) {
      const answer = ANSWERS[question.id];
      expect(answer, `Missing answer for "${question.id}"`).toBeDefined();
      expect(answer.questionId).toBe(question.id);
      expect(VALID_INKS.has(answer.ink)).toBe(true);
      expect(answer.simple.length).toBeGreaterThan(0);
      expect(answer.deep.length).toBeGreaterThan(0);
    }
  });

  it("checks every question has 3-4 aliases and 2-3 valid 'next' follow-up ids", () => {
    for (const question of QUESTIONS) {
      expect(question.aliases.length).toBeGreaterThanOrEqual(3);
      expect(question.aliases.length).toBeLessThanOrEqual(4);

      expect(question.next.length).toBeGreaterThanOrEqual(2);
      expect(question.next.length).toBeLessThanOrEqual(3);

      for (const nextId of question.next) {
        expect(
          questionIds.has(nextId),
          `Question "${question.id}" references unknown next id "${nextId}"`
        ).toBe(true);
      }
    }
  });

  it("checks no answer uses more than two inks", () => {
    for (const answer of Object.values(ANSWERS)) {
      const simpleInks = getInksUsedInBlocks(answer.simple, answer.ink);
      const deepInks = getInksUsedInBlocks(answer.deep, answer.ink);
      const allInks = new Set([...simpleInks, ...deepInks]);

      expect(
        allInks.size,
        `Answer "${answer.questionId}" uses ${allInks.size} inks (${[...allInks].join(", ")})`
      ).toBeLessThanOrEqual(2);
    }
  });

  it("checks all 14 answers use only supported block types at both depths", () => {
    const supportedTypes = new Set<Block["type"]>([
      "lead",
      "prose",
      "timeline",
      "metrics",
      "cards",
      "agentFlow",
      "logReplay",
      "forecast",
      "awsDiagram",
      "skillsMap",
      "compare",
      "credentials",
      "contact",
    ]);

    for (const answer of Object.values(ANSWERS)) {
      for (const block of [...answer.simple, ...answer.deep]) {
        expect(supportedTypes.has(block.type)).toBe(true);
      }
    }
  });
});

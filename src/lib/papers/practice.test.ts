import { describe, expect, it } from "vitest";
import { practiceHref, questionAt, sharedPaper } from "./practice";
import { speaking2026Papers } from "./speaking-2026";

describe("practice links", () => {
  it("preserves every shared prompt without sending a non-UUID to the database", () => {
    for (const paper of speaking2026Papers) {
      const shared = sharedPaper(paper.id);
      expect(shared?.id).toBeUndefined();
      expect(shared?.part_a_title).toBe(paper.starter);
      expect(practiceHref(paper.id)).toContain("group-discussion");
      expect(paper.hints.length).toBe(paper.partBQuestions.length);
      paper.partBQuestions.forEach((question, index) => {
        const url = new URL(practiceHref(paper.id, index), "https://example.org");
        const params = url.searchParams;
        expect(params.get("paperId")).toBe(paper.id);
        expect(shared?.hints[index]).toBe(paper.hints[index]);
        expect(questionAt(shared?.part_b_questions, params.get("question")!)).toBe(question);
      });
    }
  });
  it("accepts archived text and object questions and never substitutes a different question", () => {
    const list = ["A", { text: "B" }];
    expect(questionAt(list)).toBe("A");
    expect(questionAt(list, "1")).toBe("B");
    for (const invalid of ["-1", "2", "1x", ""]) expect(questionAt(list, invalid)).toBeUndefined();
    expect(sharedPaper("2025-1.1")).toBeUndefined();
  });
});

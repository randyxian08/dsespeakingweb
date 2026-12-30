import { speaking2026Papers } from "./speaking-2026";

export function practiceHref(id: string, question?: number) {
  const query = new URLSearchParams({ paperId: id });
  if (question === undefined) return `/practice/group-discussion/session?${query}`;
  query.set("question", String(question));
  return `/practice/individual-response/session?${query}`;
}

export function sharedPaper(id: string) {
  const paper = speaking2026Papers.find((entry) => entry.id === id);
  return paper && {
    id: undefined,
    paper_id: paper.id,
    paper_number: paper.paperNumber,
    year: 2026,
    topic: paper.topic,
    part_a_title: paper.starter,
    part_a_discussion_points: paper.partADiscussionPoints,
    part_b_questions: paper.partBQuestions,
    hints: paper.hints,
  };
}

export function questionAt(questions: unknown, index = "0") {
  if (!Array.isArray(questions) || !/^(0|[1-9]\d*)$/.test(index)) return;
  const question = questions[Number(index)];
  const text = typeof question === "string" ? question : question?.text;
  if (typeof text === "string" && text.trim()) return text.trim();
}

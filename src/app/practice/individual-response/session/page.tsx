import { notFound } from "next/navigation";
import { sharedPaper, questionAt } from "@/lib/papers/practice";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { IndividualResponseSession } from "@/features/practice/individual-response-session";
import { getLesson, irLessons } from "@/lib/learning/content";
import { createPublicClient } from "@/lib/supabase/public-server";
import type { Lesson } from "@/lib/learning/types";

function lessonForQuestion(question: string) {
  const value = question.trim().toLowerCase();
  if (/^(which|would you prefer|do you prefer)/.test(value)) return irLessons[0];
  if (/^(how (can|could|should|would you improve)|what can|what should)/.test(value)) return irLessons[1];
  if (/^(describe|tell us about|have you|when did|what was|how do you|how did you)/.test(value)) return irLessons[2];
  if (/^why/.test(value)) return irLessons[3];
  return irLessons[4];
}

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function IndividualResponseSessionPage({ searchParams }: { searchParams: Promise<{ type?: string; paperId?: string; question?: string }> }) {
  const { type, paperId, question } = await searchParams;
  let lesson: Lesson = (type && getLesson("individual-response", type)) || irLessons[0];
  let databasePaperId: string | undefined;
  let returnHref: string | undefined;
  let returnLabel: string | undefined;

  if (paperId !== undefined) {
    if (typeof paperId !== "string" || !paperId || paperId.length > 100) notFound();
    const shared = sharedPaper(paperId);
    const { data: paper, error } = shared ? { data: shared, error: null } : await createPublicClient()
      .from("pastpaper_papers")
      .select("id,paper_id,paper_number,year,topic,part_b_questions")
      .eq("paper_id", paperId)
      .maybeSingle();
    if (error) throw new Error("Unable to load paper");
    if (!paper) notFound();
    const questionText = questionAt(paper.part_b_questions, question);
    if (!questionText) notFound();
    const questionIndex = Number(question ?? "0");
    const baseLesson = lessonForQuestion(questionText);
    const hint = shared?.hints[questionIndex];
    lesson = {
      ...baseLesson,
      steps: hint ? ["先直接回答題目", hint, "用一句話連回問題"] : baseLesson.steps,
      slug: `paper-${paper.paper_id}-${questionIndex + 1}`,
      title: "真題個人回應",
      englishTitle: `${paper.year} ${paper.paper_number} · Part B Question ${questionIndex + 1}`,
      summary: `${paper.topic} 真題練習`,
      prompt: questionText.trim(),
    };
    databasePaperId = paper.id;
    returnHref = shared ? `/papers/2026-speaking#${paper.paper_id}` : `/papers/${paper.paper_id}`;
    returnLabel = "返回這份真題";
  }

  return <div className="min-h-screen"><Navbar /><IndividualResponseSession key={lesson.slug} lesson={lesson} paperId={databasePaperId} returnHref={returnHref} returnLabel={returnLabel} /></div>;
}

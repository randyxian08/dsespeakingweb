import Link from "next/link";
import { ArrowLeft, Mic } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { speaking2026Papers } from "@/lib/papers/speaking-2026";
import { practiceHref } from "@/lib/papers/practice";
import { buildPageMetadata } from "@/lib/seo";
import { PaperOpenTracker } from "@/components/analytics/paper-open-tracker";

export const metadata = buildPageMetadata({
  title: "2026 DSE Speaking 題目整理與口試練習",
  description: "2026 DSE English Paper 4 考生分享題目，附 Part A 模擬開場、Part B 逐題錄音、答題提示和英文示範。",
  path: "/papers/2026-speaking",
});

export default function Speaking2026Page() {
  return (
    <div className="min-h-screen bg-[#f3efe4] text-[#172019]">
      <PaperOpenTracker contentId="2026-speaking" />
      <Navbar />
      <main id="main-content" className="mx-auto max-w-5xl px-4 pb-20 pt-5 sm:px-8">
        <Link href="/papers" className="inline-flex min-h-11 items-center gap-2 text-sm"><ArrowLeft size={16} />返回真題庫</Link>
        <header className="mt-5">
          <p className="eyebrow text-[#ad3f29]">Paper 4 · 考生分享</p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-6xl">2026 DSE Speaking</h1>
          <p className="mt-3 text-sm leading-6 text-[#59594e]">題目按考生回憶整理，並非官方試卷。模擬開場、提示和示範由本站編寫。免登入即可錄音及回聽。</p>
          <nav aria-label="選擇題組" className="mt-5 flex flex-wrap gap-2">
            {speaking2026Papers.map((p) => <a key={p.id} href={`#${p.id}`} className="inline-flex min-h-11 items-center rounded-full border border-[#bdb3a2] px-4 text-sm hover:bg-white">{p.paperNumber} · {p.topic}</a>)}
          </nav>
        </header>
        {speaking2026Papers.map((paper) => (
          <article id={paper.id} key={paper.id} className="mt-9 scroll-mt-20 border-t border-[#48634c]">
            <header className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div>
                <p className="font-mono text-xs text-[#665f55]">{paper.date} {paper.time} · Paper {paper.paperNumber}</p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl">{paper.topic}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link prefetch={false} href={practiceHref(paper.id)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#48634c] px-5 text-sm font-semibold text-white hover:bg-[#263a29]"><Mic size={16}/>練 Part A · 45 秒</Link>
                <Link prefetch={false} href={practiceHref(paper.id, 0)} className="inline-flex min-h-11 items-center rounded-full border border-[#48634c] px-4 text-sm font-semibold">練 Part B · 60 秒</Link>
              </div>
            </header>
            <section className="border border-[#c9c0b1] bg-[#faf7ef] p-5 sm:p-7">
              <h3 className="eyebrow text-[#48634c]">Part A · Group Interaction</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 leading-7">{paper.partADiscussionPoints.map(point => <li key={point}>{point}</li>)}</ul>
              <details className="mt-3 border-t border-[#d7cebd]"><summary className="cursor-pointer py-3 text-sm font-semibold">看看模擬組員怎樣開場</summary><p lang="en" className="font-serif text-xl">{paper.starter}</p></details>
            </section>
            <section className="mt-7">
              <h3 className="eyebrow text-[#ad3f29]">Part B · Individual Response</h3>
              <ol className="mt-3 divide-y divide-[#c9c0b1]">
                {paper.partBQuestions.map((q, index) => (
                  <li key={q} className="grid gap-3 py-5 sm:grid-cols-[1fr_auto] sm:items-start">
                    <div>
                      <p className="font-mono text-xs text-[#ad3f29]">Q{index + 1}</p>
                      <p lang="en" className="mt-1 font-serif text-2xl leading-tight">{q}</p>
                      <details className="mt-1 text-sm leading-7 text-[#465844]">
                        <summary className="cursor-pointer py-2 font-semibold">答題提示{index === 0 ? "與兩個示範" : ""}</summary>
                        <p>{paper.hints[index]}</p>
                        {index === 0 && paper.examples.map((example, i) => <div key={example} className="mt-3 border-l-2 border-[#48634c] pl-4"><b>{i ? "加入細節" : "簡短回答"}</b><p lang="en">{example}</p></div>)}
                      </details>
                    </div>
                    <Link prefetch={false} href={practiceHref(paper.id, index)} aria-label={`練習 ${paper.paperNumber} 第 ${index + 1} 題`} className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#172019] px-5 text-sm text-white hover:bg-[#48634c]"><Mic size={16}/>練這題 · 60 秒</Link>
                  </li>
                ))}
              </ol>
            </section>
          </article>
        ))}
        <Link href="/forum" className="inline-block py-3 underline underline-offset-4">到論壇分享其他題目</Link>
      </main>
    </div>
  );
}

import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { buildPageMetadata } from "@/lib/seo";
import { practiceHref } from "@/lib/papers/practice";
import { WeeklyPlan } from "./weekly-plan";

export const metadata = buildPageMetadata({
  title: "2027 DSE Speaking 備試｜七天口試練習計劃",
  description: "用歷屆題目每天練習一項 Paper 4 技巧，從個人回應、接話到重錄比較。附七天自我檢查表。",
  path: "/learn/2027-speaking",
});

const days = [
  ["用一件小事開場", "兩餸飯", "先回答有沒有吃過，再說你選了甚麼。回聽時留意第一句有沒有直接答題。", practiceHref("2026-1-1", 0)],
  ["說明一個選擇", "價錢與質素", "選一個你更重視的因素，舉出一個讓你改變決定的例外。", practiceHref("2026-1-1", 3)],
  ["接住組員的觀點", "記帳習慣", "先重述組員建議，再說出一個實行難處，最後邀請另一個人提出方法。", practiceHref("2026-1-2")],
  ["用數字解釋原因", "一千元怎樣分配", "說出儲蓄金額、目標和餘款用途。回聽時確認數字加起來合理。", practiceHref("2026-1-2", 1)],
  ["禮貌地提出異議", "社交媒體修圖", "先說出你接受的改動，再舉一個可能誤導別人的例子。", practiceHref("2026-1-3")],
  ["比較兩個情況", "AI 代寫與誠信", "分別討論文法修正和代寫經歷，用一句話說明自己的界線。", practiceHref("2026-1-3", 6)],
  ["重錄並比較", "回到第一題", "先錄一次，聽完選一處可改善的地方。按「再說一次」，比較兩次錄音中的細節。", practiceHref("2026-1-1", 0)],
];

export default function ExamPlan() {
  return <div className="min-h-screen bg-[#f3efe4]">
    <Navbar />
    <main id="main-content" className="mx-auto max-w-3xl px-5 py-10">
      <p className="eyebrow text-[#ad3f29]">2027 DSE Speaking · Paper 4</p>
      <h1 className="mt-4 font-serif text-4xl sm:text-5xl">七天口試練習計劃</h1>
      <p className="mt-4 leading-7 text-[#665f55]">每天預留十分鐘，錄音、回聽，再試一次。練習採用 <Link href="/papers/2026-speaking" className="underline">2026 考生分享題目</Link>，並非 2027 試題或預測。</p>
      <WeeklyPlan days={days} />
    </main>
  </div>;
}

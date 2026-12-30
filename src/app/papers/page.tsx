import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { PaperCard } from "@/components/papers/paper-card";
import { fetchPaperCatalog } from "@/lib/forum/server";
import { speaking2026Papers } from "@/lib/papers/speaking-2026";
import { Search, LibraryBig, ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "DSE Speaking Past Paper 歷屆口試真題",
  description:
    "瀏覽 HKDSE English Paper 4 歷屆 Speaking Past Paper，查看 Part A Group Discussion 和 Part B Individual Response 題目並直接練習。",
  path: "/papers",
});

type SearchParams = Promise<{
  q?: string;
  year?: string;
  sort?: "latest" | "trending";
  page?: string;
}>;

export default async function PapersPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const keyword = params.q?.trim().toLowerCase() ?? "";
  const shared = (!params.year || params.year === "all" || params.year === "2026") ? speaking2026Papers.filter(paper =>
    [paper.topic, paper.paperNumber, "2026", ...paper.partBQuestions, ...paper.partADiscussionPoints]
      .some(text => text.toLowerCase().includes(keyword))
  ) : [];
  const sort = params.sort ?? "latest";
  const requestedPage = Number.parseInt(params.page ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const catalog = await fetchPaperCatalog({
    query: params.q,
    year: params.year,
    sort,
    page,
    pageSize: 24,
  });

  const totalPages = Math.max(1, Math.ceil(catalog.total / catalog.pageSize));
  const firstResult = catalog.total === 0 ? 0 : (catalog.page - 1) * catalog.pageSize + 1;
  const lastResult = Math.min(catalog.total, catalog.page * catalog.pageSize);
  const pageHref = (nextPage: number) => {
    const query = new URLSearchParams();
    if (params.q) query.set("q", params.q);
    if (params.year && params.year !== "all") query.set("year", params.year);
    if (sort !== "latest") query.set("sort", sort);
    if (nextPage > 1) query.set("page", String(nextPage));
    const value = query.toString();
    return value ? `/papers?${value}` : "/papers";
  };

  return (
    <div className="min-h-screen bg-[#f3efe4]">
      <Navbar />

      <main id="main-content">
      <section className="border-b border-[#bdb3a2] bg-[#48634c] text-[#faf7ef]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-9">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="eyebrow text-[#dce3dc]">English Paper 4</p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl">歷屆口試真題</h1>
            </div>
            <Link href="/learn/2027-speaking" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">2027 備試週計劃 <ArrowRight size={15}/></Link>
          </div>
          <form className="mt-4 grid grid-cols-2 gap-2 text-[#172019] sm:grid-cols-[1.6fr_0.8fr_0.8fr_auto]">
            <div className="relative col-span-2 sm:col-span-1">
              <label htmlFor="paper-search" className="sr-only">搜尋真題</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-300" />
              <input
                id="paper-search"
                type="search"
                name="q"
                defaultValue={params.q ?? ""}
                placeholder="搜尋年份、卷號或主題"
                className="h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-white pl-11 pr-4 text-[14px] text-neutral-700 outline-none transition focus:border-neutral-300"
              />
            </div>
            <label htmlFor="paper-year" className="sr-only">按年份篩選</label>
            <select
              id="paper-year"
              name="year"
              defaultValue={params.year ?? "all"}
              className="h-12 min-w-0 rounded-xl border border-neutral-200 bg-white px-4 text-[14px] text-neutral-600 outline-none"
            >
              <option value="all">全部年份</option>
              <option value="2026">2026（考生分享）</option>
              {catalog.years.filter(year => year !== 2026).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <label htmlFor="paper-sort" className="sr-only">真題排序方式</label>
            <select
              id="paper-sort"
              name="sort"
              defaultValue={sort}
              className="h-12 min-w-0 rounded-xl border border-neutral-200 bg-white px-4 text-[14px] text-neutral-600 outline-none"
            >
              <option value="latest">按年份排序</option>
              <option value="trending">按討論熱度排序</option>
            </select>
            <Button
              type="submit"
              className="col-span-2 h-12 rounded-xl bg-neutral-900 sm:col-span-1 px-6 text-[14px] text-white hover:bg-neutral-800"
            >
              篩選
            </Button>
          </form>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {page === 1 && shared.length > 0 && (
          <section className="mb-7 border-l-4 border-[#ad3f29] bg-[#faf7ef] px-5 py-4">
            <Link href="/papers/2026-speaking" className="inline-flex min-h-11 items-center gap-3 font-serif text-2xl font-semibold">
              2026 DSE Speaking <ArrowRight size={20}/>
            </Link>
            <p className="mb-2 text-sm text-[#665f55]">考生分享 · 附模擬開場、逐題錄音和答題示範</p>
            <div className="flex flex-wrap gap-2">
              {shared.map(paper => (
                <Link key={paper.id} href={`/papers/2026-speaking#${paper.id}`} className="inline-flex min-h-11 items-center rounded-full border border-[#bdb3a2] px-4 text-sm font-medium hover:bg-[#eee7da]">{paper.paperNumber} · {paper.topic}</Link>
              ))}
            </div>
          </section>
        )}
        {catalog.papers.length === 0 ? (page === 1 && shared.length > 0 ? null :
          <div className="rounded-[28px] border border-neutral-200/80 bg-white px-6 py-16 text-center">
            <LibraryBig className="mx-auto h-8 w-8 text-neutral-300" />
            <h2 className="mt-4 font-serif text-[28px] text-neutral-950">
              沒有找到符合條件的真題
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[14px] leading-7 text-neutral-500">
              可以試試改搜年份或 topic，或清除篩選查看全部真題。
            </p>
            <Button asChild className="mt-6 rounded-full bg-neutral-900 px-5 text-white hover:bg-neutral-800">
              <Link href="/papers">
                清除篩選
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#665f55]">
              <p>顯示第 {firstResult}–{lastResult} 份，共 {catalog.total} 份真題</p>
              <p className="font-mono text-xs">PAGE {catalog.page} / {totalPages}</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              {catalog.papers.map((paper) => (
                <PaperCard key={paper.id} paper={paper} />
              ))}
            </div>
            {totalPages > 1 ? (
              <nav aria-label="真題分頁" className="mt-8 flex items-center justify-between gap-4 border-t border-[#bdb3a2] pt-6">
                {catalog.page > 1 ? <Link href={pageHref(catalog.page - 1)} rel="prev" className="inline-flex min-h-11 items-center rounded-full border border-[#9f9687] px-5 text-sm font-semibold">上一頁</Link> : <span />}
                <span className="text-sm text-[#665f55]">第 {catalog.page} / {totalPages} 頁</span>
                {catalog.page < totalPages ? <Link href={pageHref(catalog.page + 1)} rel="next" className="inline-flex min-h-11 items-center rounded-full bg-[#172019] px-5 text-sm font-semibold text-white">下一頁</Link> : <span />}
              </nav>
            ) : null}
          </>
        )}
      </div>
      </main>
    </div>
  );
}

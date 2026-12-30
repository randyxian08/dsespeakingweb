"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const KEY = "dse-speaking:2027-week:v1";
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(KEY, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(KEY, notify);
  };
}
let memoryOnly: number | undefined;
function read() {
  if (memoryOnly !== undefined) return memoryOnly;
  try { return Number(localStorage.getItem(KEY)) & 127; } catch { return 0; }
}
function save(value: number) {
  try { localStorage.setItem(KEY, String(value)); memoryOnly = undefined; } catch { memoryOnly = value; }
  window.dispatchEvent(new Event(KEY));
}

export function WeeklyPlan({ days }: { days: string[][] }) {
  const flags = useSyncExternalStore(subscribe, read, () => 0);
  const done = days.filter((_, i) => flags & (1 << i)).length;
  return <>
    <p className="my-6 text-sm text-[#48634c]" aria-live="polite">已勾選 {done} / {days.length} 天 · {memoryOnly === undefined ? "只記在此瀏覽器" : "未能儲存，只供本頁使用"}</p>
    <ol className="space-y-4">
      {days.map(([skill, topic, tip, href], i) => (
        <li key={skill} className="border border-[#bdb3a2] bg-[#faf7ef] p-5">
          <p className="eyebrow text-[#ad3f29]">Day 0{i + 1} · {topic}</p>
          <h2 className="mt-2 font-serif text-2xl">{skill}</h2>
          <p className="mt-2 text-sm leading-7 text-[#665f55]">{tip}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Link prefetch={false} href={href} className="inline-flex min-h-11 items-center rounded-full bg-[#172019] px-5 text-sm text-white">開始練習 Part {href.includes("group-discussion") ? "A" : "B"}</Link>
            <label className="inline-flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(flags & (1 << i))} onChange={() => save(flags ^ (1 << i))} className="size-5 accent-[#48634c]"/>完成第 {i + 1} 天</label>
          </div>
        </li>
      ))}
    </ol>
    {done === days.length && <button onClick={() => save(0)} className="mt-4 min-h-11 underline">清除勾選，再練一週</button>}
  </>;
}

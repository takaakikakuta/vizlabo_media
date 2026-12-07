"use client";

import { useEffect, useState } from "react";

/* 提供元向けのピックアップ枠（事例セレクション）。
   掲載通知で提供元に送る URL（/articles/<slug>?v=<提供元ドメイン>）で開いたときだけ、題字のすぐ下（扉の前）に
   その提供元の事例を先に見せる。
   枠の頭には「掲載元」としてロゴと会社名を出す（「提供」とは書かない。事例は各社の公開情報を編集部が選んだもの）。本文の並びと番号は動かさない（本文が「05と同じく」のように番号や順番で
   ほかの事例に触れているため）。枠から本文の該当箇所（#itemN）へ飛べるようにし、本文側の見出しにも印を付ける。
   ?v= が無い・該当する提供元が無いときは何も出さない。静的生成のままにするため、クエリは画面側で読む。 */

export type PickItem = {
  vendor: string;      // 提供元ドメイン
  vendorName?: string; // 会社名（data/vendors.json の name → vendor_contacts.json の company の順。どちらも無ければドメインで代用する）
  logo?: string;       // 提供元ロゴのURL（無い・読み込めないときは出さない）
  pos: number;         // 本文での番号（1始まり）
  headline: string;
  label?: string;
  customer?: string;   // 導入企業名（非公開なら空）
  stat?: { metric: string; head: string; verb?: string };
};

export default function VendorPick({ items }: { items: PickItem[] }) {
  const [picked, setPicked] = useState<PickItem[]>([]);

  useEffect(() => {
    const v = (new URLSearchParams(location.search).get("v") ?? "").toLowerCase().replace(/^www\./, "");
    if (!v) return;
    const hit = items.filter((it) => it.vendor.toLowerCase() === v);
    if (hit.length === 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- クエリは画面でしか読めない（ページは静的生成）
    setPicked(hit);
    const marked = hit.map((it) => document.getElementById(`item${it.pos}`)).filter((el) => el !== null);
    marked.forEach((el) => el.setAttribute("data-pick", ""));
    return () => marked.forEach((el) => el.removeAttribute("data-pick"));
  }, [items]);

  if (picked.length === 0) return null;
  const { vendor, vendorName, logo } = picked[0];
  return (
    <aside className="mt-6 border-2 border-brand bg-brand-soft/60" aria-label="掲載元のピックアップ">
      <p className="flex items-center gap-3 border-b border-brand/25 bg-white/70 px-4 py-3 sm:px-5">
        <span className="shrink-0 rounded-[2px] bg-brand px-1.5 py-[2px] text-[10px] font-bold tracking-[.08em] text-white">掲載元</span>
        {logo && (
          // eslint-disable-next-line @next/next/no-img-element -- 提供元サイト上のロゴ（VendorLogo と同じ扱い）
          <img src={logo} alt="" className="h-7 w-7 shrink-0 rounded-[3px] border border-line bg-white object-contain p-0.5"
            onError={(e) => { e.currentTarget.style.display = "none"; }} />
        )}
        <span className="min-w-0 truncate text-[15px] font-bold text-ink">{vendorName ?? vendor}</span>
        {vendorName && <span className="num ml-auto hidden shrink-0 text-[11px] text-muted sm:block">{vendor}</span>}
      </p>
      <div className="px-4 py-4 sm:px-5">
      <p className="label text-brand">この記事の掲載事例{picked.length > 1 ? `　${picked.length}件` : ""}</p>
      <ul className="mt-1 list-none p-0">
        {picked.map((it) => (
          <li key={it.pos} className="mt-3 border-t border-brand/25 pt-3 first:border-t-0 first:pt-0">
            <a href={`#item${it.pos}`} className="group block no-underline">
              <span className="flex items-baseline gap-3">
                <span className="num shrink-0 text-[18px] leading-none text-brand">{String(it.pos).padStart(2, "0")}</span>
                <span className="font-display text-[17px] leading-[1.5] text-ink group-hover:text-brand">{it.headline}</span>
              </span>
              <span className="mt-2 ml-8 flex flex-wrap items-baseline gap-x-4 gap-y-1.5 text-[12px] text-muted">
                {it.label && <span className="border border-ink px-1.5 py-0.5 text-[11px] font-bold text-ink">{it.label}</span>}
                {it.customer && <span>{it.customer}</span>}
                {it.stat && (
                  <span className="flex items-baseline gap-1.5">
                    <span>{it.stat.metric}</span>
                    <span className="num text-[15px] leading-none text-accent">{it.stat.head}</span>
                    {it.stat.verb && <span className="text-[11px] font-bold text-accent/70">{it.stat.verb}</span>}
                  </span>
                )}
              </span>
              <span className="mt-2 ml-8 block text-[12.5px] font-bold text-brand group-hover:underline">本文で読む ↓</span>
            </a>
          </li>
        ))}
      </ul>
      </div>
    </aside>
  );
}

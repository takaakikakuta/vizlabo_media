import Link from "next/link";

/* 事例制作代行のバナー。事例セレクションの一覧と各記事ページの一番上に置く */

/* いまは非表示。出すときは true にする */
export const SHOW_PRODUCE_BANNER = false;

export default function ProduceBanner({ className = "" }: { className?: string }) {
  if (!SHOW_PRODUCE_BANNER) return null;
  return (
    <Link href="/produce"
      className={`group flex flex-col gap-4 border border-ink bg-ink px-6 py-6 text-white no-underline sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${className}`}>
      <div className="min-w-0">
        <p className="label text-white/50">事例制作代行</p>
        <p className="font-display mt-2 text-[17px] leading-[1.6] sm:text-[19px]">
          自社の事例を、この事例セレクションに載せませんか
        </p>
        <p className="mt-2 text-[12.5px] leading-[1.9] text-white/60">
          取材・執筆から事例セレクションへの掲載、営業メール用のURLと文面までお渡しします。<span className="whitespace-nowrap">1本15万円。</span>
        </p>
      </div>
      <span className="shrink-0 self-start border border-white bg-white px-5 py-2.5 text-[13px] font-bold text-ink transition group-hover:bg-transparent group-hover:text-white sm:self-auto">
        詳しく見る →
      </span>
    </Link>
  );
}

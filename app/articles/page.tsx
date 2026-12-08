import Link from "next/link";
import { allArticles, articleThumb } from "../../lib/articles";
import { siteStats } from "../../lib/cases";
import CoverImg from "../../components/CoverImg";
import { ListHead } from "../../components/CaseGrid";

/* 記事は公開日（publishedAt）の当日から並ぶので、1時間ごとに作り直す */
export const revalidate = 3600;

export const metadata = {
  title: "事例セレクション",
  description: "事例の集積からしか書けないオリジナル連載。課題を解体し、分かれ道の理由と悩みの記録を書く。",
};

export default function ArticlesPage() {
  const articles = allArticles();
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      {/* 事例制作代行のバナー。一覧の一番上に置く */}
      <Link href="/produce"
        className="group mb-10 flex flex-col gap-4 border border-ink bg-ink px-6 py-6 text-white no-underline sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <p className="label text-white/50">事例制作代行</p>
          <p className="font-display mt-2 text-[17px] leading-[1.6] sm:text-[19px]">
            自社の事例を、この事例セレクションに載せませんか
          </p>
          <p className="mt-2 text-[12.5px] leading-[1.9] text-white/60">
            取材・執筆から事例セレクションへの掲載、営業メール用のURLと文面までお渡しします。1本15万円。
          </p>
        </div>
        <span className="shrink-0 self-start border border-white bg-white px-5 py-2.5 text-[13px] font-bold text-ink transition group-hover:bg-transparent group-hover:text-white sm:self-auto">
          詳しく見る →
        </span>
      </Link>
      <ListHead eyebrow="連載" title="事例セレクション"
        sub={`1本の事例では分からないことを、${siteStats().total.toLocaleString()}件の横断から解体して書く連載。`} count={articles.length} />
      <div className="border-t border-line">
        {articles.map((a) => (
          <Link key={a.slug} href={`/articles/${a.slug}`}
            className="row group flex flex-col gap-4 border-b border-line2 px-2 py-6 no-underline sm:flex-row sm:gap-5">
            {/* サムネイル（thumbnail 指定 > 記事内事例の画像 > 号数タイル）。スマホは本文の上に全幅、sm以上は左に並べる */}
            <div className="relative aspect-[5/3] w-full shrink-0 self-start overflow-hidden rounded-[3px] border border-line2 bg-soft sm:w-40">
              {articleThumb(a)
                ? <CoverImg src={articleThumb(a)!} />
                : <span className="num absolute inset-0 grid place-items-center text-[22px] text-muted sm:text-[15px]">#{String(a.no).padStart(3, "0")}</span>}
            </div>
            <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[11.5px] text-muted">
              <span className="num text-[12px] text-ink">#{String(a.no).padStart(3, "0")}</span>
              {a.sponsored && (
                <span className="border border-line px-1.5 py-0.5 text-[9px] font-bold tracking-widest">Sponsored</span>
              )}
              <span className="num ml-auto">{a.publishedAt.replace(/-/g, ".")}</span>
            </div>
            <h2 className="font-display mt-2 text-[19px] leading-[1.5] text-ink group-hover:text-brand">
              {a.title.join("")}
            </h2>
            <p className="mt-2.5 line-clamp-2 text-[12.5px] leading-[1.9] text-muted">{a.lead}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

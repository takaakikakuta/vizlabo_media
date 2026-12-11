import { notFound } from "next/navigation";
import ViewBeacon from "../../../components/ViewBeacon";
import type { Metadata } from "next";
import { publishedArticles, getArticle, articleSocial } from "../../../lib/articles";
import Yougo from "../../../components/articles/Yougo";
import { termJsonLd, jsonLdString } from "../../../lib/jsonld";

/* 「事例でわかる技術用語」の記事ページ。事例セレクション（/articles/[slug]）とは別の連載。
   記事を1本増やす＝ content/articles/ に format: "yougo" のJSONを1つ置く、だけ。 */

export function generateStaticParams() {
  return publishedArticles().filter((a) => a.format === "yougo").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle(decodeURIComponent((await params).slug));
  if (!a || a.format !== "yougo") return {};
  const title = `${a.title.join("")}｜${a.series}`;
  const description = a.description;  // 書き下ろしの meta description（120字以内）
  return { title, description, ...articleSocial(a, title, description, `/terms/${a.slug}`) };
}

export default async function TermPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle(decodeURIComponent((await params).slug));
  if (!a || a.format !== "yougo") notFound();
  return <>
    {/* 記事の閲覧数の計測（/admin/views とベンダーのダッシュボードで見る） */}
    <ViewBeacon id={a.slug} kind="article" />
    {/* 構造化データ（パンくず・記事）。中身は画面の表示と一致させる（lib/jsonld.ts） */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(termJsonLd(a)) }} />
    <Yougo article={a} />
  </>;
}

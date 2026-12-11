import type { YougoArticle } from "./articles";
import { articleThumb } from "./articles";

/* 構造化データ（JSON-LD）。画面に出している内容と必ず一致させる。
   - BreadcrumbList：記事上部に表示しているパンくず（ホーム → コーナー名 → 記事）と同じ並び・同じ名前
   - Article：headline は h1、datePublished／dateModified は題字の日付、author は題字の「文：事例マニア編集部」、image は記事の扉画像
   FAQPage は出さない（Google の検索結果での表示が 2026年5月に終了したため）。 */

export const SITE = "https://vizlabo.com";
export const SITE_NAME = "事例マニア";
export const AUTHOR_NAME = "事例マニア編集部";
export const TERMS_CORNER = { name: "事例でわかる技術用語", path: "/terms" };

const abs = (u: string) => (u.startsWith("http") ? u : `${SITE}${u.startsWith("/") ? "" : "/"}${u}`);
/** 題字に出している日付（日本時間の日付）を、時刻つきの ISO 8601 にする */
const jstDate = (d: string) => `${d}T00:00:00+09:00`;

export function termBreadcrumbs(a: YougoArticle) {
  return [
    { name: "ホーム", path: "/" },
    { name: TERMS_CORNER.name, path: TERMS_CORNER.path },
    { name: a.title.join(""), path: `/terms/${a.slug}` },
  ];
}

export function termJsonLd(a: YougoArticle) {
  const url = `${SITE}/terms/${a.slug}`;
  const thumb = articleThumb(a);
  const crumbs = termBreadcrumbs(a);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: a.title.join(""),
        description: a.description,
        datePublished: jstDate(a.publishedAt),
        dateModified: jstDate(a.updatedAt ?? a.publishedAt),
        author: { "@type": "Organization", name: AUTHOR_NAME, url: `${SITE}/` },
        publisher: {
          "@type": "Organization", name: SITE_NAME, url: `${SITE}/`,
          logo: { "@type": "ImageObject", url: `${SITE}/logo-header.png`, width: 216, height: 72 },
        },
        ...(thumb ? { image: [abs(thumb)] } : {}),
        inLanguage: "ja",
      },
    ],
  };
}

/** <script type="application/ld+json"> に入れる文字列。< をエスケープして XSS を防ぐ（Next.js の JSON-LD ガイドどおり） */
export function jsonLdString(obj: unknown) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

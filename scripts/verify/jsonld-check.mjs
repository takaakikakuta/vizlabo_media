#!/usr/bin/env node
/* ビルド後の技術用語ページ（.next/server/app/terms/*.html）の構造化データを点検する。npm run build の後に実行する。
 *   node scripts/verify/jsonld-check.mjs
 * NG（終了コード 1）
 *   - <script type="application/ld+json"> が無い、または JSON として読めない
 *   - BreadcrumbList の並び・名前が、画面のパンくず（nav[aria-label=パンくずリスト]）と一致しない
 *   - Article の headline が h1、datePublished が題字の日付、author が題字の「文：〜」と一致しない
 *   - Article の image のパスが、ページの中に出ていない
 *   - FAQPage が入っている（入れない方針）
 *   - よくある質問の回答に、事例ページ（/cases/）へのリンクが無い */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const dir = path.join(root, ".next/server/app/terms");
if (!fs.existsSync(dir)) { console.error("先に npm run build を実行する"); process.exit(2); }
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".html"));
const text = (h) => h.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
let ng = 0, pages = 0, faqPages = 0, faqItems = 0;
for (const f of files) {
  const h = fs.readFileSync(path.join(dir, f), "utf8");
  const out = [];
  pages++;
  const scripts = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (!scripts.length) out.push("JSON-LD がない");
  let data;
  try { data = scripts.map((s) => JSON.parse(s)); } catch (e) { out.push(`JSON として読めない: ${e.message}`); }
  if (data) {
    const graph = data.flatMap((d) => d["@graph"] ?? [d]);
    const types = graph.map((g) => g["@type"]);
    if (types.includes("FAQPage")) out.push("FAQPage が入っている");
    const bc = graph.find((g) => g["@type"] === "BreadcrumbList");
    const art = graph.find((g) => g["@type"] === "Article");
    if (!bc) out.push("BreadcrumbList がない");
    if (!art) out.push("Article がない");
    const nav = (h.match(/<nav aria-label="パンくずリスト"[\s\S]*?<\/nav>/) || [""])[0];
    const visible = [...nav.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => text(m[1]).replace(/^›\s*/, ""));
    if (!nav) out.push("画面にパンくずがない");
    if (bc) {
      const names = bc.itemListElement.map((x) => x.name);
      if (JSON.stringify(names) !== JSON.stringify(visible)) out.push(`パンくずが画面と違う: JSON-LD ${JSON.stringify(names)} / 画面 ${JSON.stringify(visible)}`);
      bc.itemListElement.forEach((x, i) => { if (x.position !== i + 1 || !/^https:\/\/vizlabo\.com\//.test(x.item)) out.push(`パンくず ${i + 1} の position か URL が不正`); });
    }
    if (art) {
      const h1 = text((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || ["", ""])[1]);
      if (art.headline !== h1) out.push(`headline が h1 と違う: ${art.headline} / ${h1}`);
      const shown = art.datePublished.slice(0, 10).replace(/-/g, ".");
      if (!h.includes(`>${shown}<`)) out.push(`datePublished ${shown} が題字に出ていない`);
      const mod = art.dateModified.slice(0, 10).replace(/-/g, ".");
      if (mod !== shown && !text(h).includes(`更新 ${mod}`)) out.push(`dateModified ${mod} が画面に出ていない`);
      if (!text(h).includes(`文：${art.author?.name}`)) out.push(`author ${art.author?.name} が画面に出ていない`);
      for (const img of art.image ?? []) {
        const p = img.replace("https://vizlabo.com", "");
        if (!h.includes(p) && !h.includes(encodeURI(p)) && !h.includes(img)) out.push(`image ${img} がページに出ていない`);
      }
      for (const k of ["headline", "datePublished", "dateModified", "author", "publisher"]) if (!art[k]) out.push(`Article の ${k} がない`);
    }
  }
  const faq = (h.match(/<section id="faq"[\s\S]*?<\/section>/) || [""])[0];
  if (faq) {
    faqPages++;
    const qs = [...faq.matchAll(/<h3[\s\S]*?<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/g)];
    faqItems += qs.length;
    qs.forEach((m, i) => { if (!/href="\/cases\//.test(m[1])) out.push(`FAQ Q${i + 1} の回答に事例リンクがない`); });
  }
  if (out.length) { ng += out.length; console.log(`\n## ${f}`); out.forEach((l) => console.log("  NG " + l)); }
}
console.log(`\n技術用語 ${pages} ページ：JSON-LD を点検。FAQ あり ${faqPages} ページ・${faqItems} 問。NG ${ng} 件`);
process.exit(ng ? 1 : 0);

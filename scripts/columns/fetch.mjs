#!/usr/bin/env node
/* note（note.com/vizlabo）の連載本文を取ってきて Markdown で保存する。
   新しい回を書く前に、過去回と論点・事例がかぶらないか確認するための控え。
     column … 「事例コラム」→ content/columns/（「今週の事例マニア／事例ナビ」と「この事例がスゴイ！」を除いた回）
     sugoi  … 「この事例がスゴイ！」→ content/sugoi/
   使い方: node scripts/columns/fetch.mjs [column|sugoi]   … 未保存の回だけ取る（省略時は両方）
           --all を付けると全回を取り直す（note 側で本文を直したとき）
   書き出すもの: <dir>/YYYY-MM-DD-<key>.md（本文） と <dir>/index.json（一覧）。
   要約（<dir>/INDEX.md）は手で書く。新しい回を取ったら INDEX.md にも1行足す。 */
import fs from "node:fs";
import path from "node:path";

const USER = "vizlabo";
const ALL = process.argv.includes("--all");
const SERIES = {
  column: { dir: "columns", label: "事例コラム", match: (name) => !/今週の事例|この事例がスゴイ/.test(name) },
  sugoi: { dir: "sugoi", label: "この事例がスゴイ！", match: (name) => /この事例がスゴイ/.test(name) },
};
const want = process.argv.slice(2).filter((a) => !a.startsWith("--"));
for (const w of want) if (!SERIES[w]) { console.error(`不明な連載: ${w}（column か sugoi）`); process.exit(1); }
const UA = { "User-Agent": "Mozilla/5.0 (compatible; vizlabo-site/1.0)" };

async function json(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

function decode(s) {
  return s.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d))).replace(/&amp;/g, "&");
}

/* note の本文 HTML を素朴な Markdown に。見出し・段落・箇条書き・表・引用・太字・リンクが残れば足りる */
function toMarkdown(html) {
  let s = html;
  s = s.replace(/<figure[^>]*>[\s\S]*?<img[^>]*src="([^"]+)"[^>]*>[\s\S]*?<\/figure>/g, (_, src) => `\n\n![](${src})\n\n`);
  s = s.replace(/<figure[^>]*embedded-service[^>]*>[\s\S]*?<\/figure>/g, "");
  s = s.replace(/<table[^>]*>([\s\S]*?)<\/table>/g, (_, t) => {
    const rows = [...t.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) =>
      [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1].replace(/<[^>]+>/g, "").replace(/\|/g, "｜").trim()));
    if (!rows.length) return "";
    const head = `| ${rows[0].join(" | ")} |\n|${rows[0].map(() => "---").join("|")}|`;
    return `\n\n${head}\n${rows.slice(1).map((r) => `| ${r.join(" | ")} |`).join("\n")}\n\n`;
  });
  s = s.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, "\n\n## $1\n\n").replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, "\n\n### $1\n\n");
  s = s.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/g, (_, q) =>
    `\n\n${q.replace(/<br\s*\/?>/g, "\n").replace(/<\/p>/g, "\n").replace(/<[^>]+>/g, "").trim().split("\n").map((l) => `> ${l}`).join("\n")}\n\n`);
  s = s.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/g, (_, l) => { let i = 0; return `\n\n${l.replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_, x) => `${++i}. ${x.replace(/<\/?p[^>]*>/g, "").trim()}\n`)}\n`; });
  s = s.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/g, (_, l) => `\n\n${l.replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_, x) => `- ${x.replace(/<\/?p[^>]*>/g, "").trim()}\n`)}\n`);
  s = s.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/g, (_, c) => `\n\n\`\`\`\n${c.replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "")}\n\`\`\`\n\n`);
  s = s.replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, "**$2**").replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, "[$2]($1)");
  s = s.replace(/<br\s*\/?>/g, "\n").replace(/<\/p>/g, "\n\n").replace(/<hr[^>]*>/g, "\n\n---\n\n").replace(/<[^>]+>/g, "");
  return decode(s).replace(/\*\*\s*\*\*/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

const list = [];
for (let page = 1; page < 100; page++) {
  const d = (await json(`https://note.com/api/v2/creators/${USER}/contents?kind=note&page=${page}`)).data;
  list.push(...d.contents);
  if (d.isLastPage) break;
}
for (const [id, se] of Object.entries(SERIES)) {
  if (want.length && !want.includes(id)) continue;
  const OUT = path.join(process.cwd(), "content", se.dir);
  const cols = list.filter((n) => se.match(n.name)).sort((a, b) => a.publishAt.localeCompare(b.publishAt));
  fs.mkdirSync(OUT, { recursive: true });
  const index = [];
  let fetched = 0;
  for (const n of cols) {
    const date = n.publishAt.slice(0, 10);
    const file = `${date}-${n.key}.md`;
    const title = n.name.trim();
    const url = `https://note.com/${USER}/n/${n.key}`;
    index.push({ date, key: n.key, title, url, file });
    if (!ALL && fs.existsSync(path.join(OUT, file))) continue;
    const d = (await json(`https://note.com/api/v3/notes/${n.key}`)).data;
    const tags = (d.hashtag_notes ?? []).map((h) => h.hashtag?.name).filter(Boolean).join(" ");
    const md = `# ${title}\n\n- 公開日: ${date}\n- URL: ${url}\n${tags ? `- ハッシュタグ: ${tags}\n` : ""}\n---\n\n${toMarkdown(d.body ?? "")}\n`;
    fs.writeFileSync(path.join(OUT, file), md);
    fetched++;
    console.log(`取得 ${se.dir}/${file}  ${title}`);
  }
  fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify({
    _note: `note の「${se.label}」一覧（scripts/columns/fetch.mjs が生成）。本文は file の Markdown。要約は INDEX.md。`,
    posts: index,
  }, null, 2) + "\n");
  console.log(`${se.label} ${cols.length} 本（今回取得 ${fetched} 本）`);
}

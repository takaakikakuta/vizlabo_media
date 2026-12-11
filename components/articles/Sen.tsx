import Link from "next/link";
import { getCase, getLinkOnlyCase } from "../../lib/cases";
import { getArticle, articleThumb, articleHref } from "../../lib/articles";
import { industryLabel } from "../../lib/taxonomy";
import { parseStat } from "../../lib/stat";
import CoverImg from "../CoverImg";
import VendorLogo from "../VendorLogo";
import { vendorLogo } from "../../lib/vendors";
import type { SenArticle } from "../../lib/articles";
import Toc from "./Toc";
import FeaturedServices from "./FeaturedServices";
import SuggestForm from "../SuggestForm";
import { SUGGEST_ENABLED } from "../../lib/flags";
import LinkOnlyCard from "../LinkOnlyCard";
import SlotTracker from "../SlotTracker";
import { slotItem, slotLink } from "../../lib/slotAttrs";
import VideoBadge, { PlayMark } from "../VideoBadge";
import { hasVideo } from "../../lib/video";
import { withUtm } from "../../lib/source";
import { ExternalLink } from "lucide-react";
import { introSourceName } from "../../lib/introSources";
import { vendorCompany } from "../../lib/vendorNames";
import VendorPick, { type PickItem } from "./VendorPick";

/* 「選」テンプレート（課題別の事例10選・5選）。順位ではなく並列の選として組む。
   trivia（背景の知識）と compare（比べる表）は旧記事（旧3選・旧5選）向けで、新しい記事では使わない。
   各項目は〈書き下ろしの見出し＋選んだ理由（あらすじは書かない）〉＋〈事例データから自動で出すカルテと成果数字〉＋〈事例ページと元記事へのリンク〉。
   事例ページ（サイト内）と元記事（提供元の外部サイト）は取り違えないよう、上下の段に分け、元記事の段だけ色・「外部サイト」の印・ドメインで外へ出ることを示す。
   事例が linkOnly（掲載元から取り下げ依頼）なら、企業名・規模・数字・画像を出さず、
   item.linkOnly の短い紹介と提供元ロゴつきの元記事リンクだけにする（番号と本数は崩さない）。
   元記事に YouTube 動画がある事例（video あり）は、カルテ行に「動画あり」の印、カードの画像に再生マークを出す。 */

export default function Sen({ article }: { article: SenArticle }) {
  const entries = article.items
    .map((it, i) => {
      const c = getCase(it.caseId);
      if (c) return { ...it, i, c, linkOnly: false };
      const lc = getLinkOnlyCase(it.caseId);
      if (!lc) return undefined;
      return { ...it, i, c: lc, linkOnly: true, headline: it.linkOnly?.headline ?? it.headline, body: it.linkOnly?.body ?? "" };
    })
    .filter((e) => e !== undefined);
  /* 提供元向けのピックアップ枠（?v=<提供元ドメイン> で開いたときだけ出る）。linkOnly の事例は載せない */
  const picks: PickItem[] = entries.filter((e) => !e.linkOnly).map((e) => {
    const r = (e.c.results ?? [])[0];
    const st = r ? parseStat(r.value) : undefined;
    return {
      vendor: e.c.vendor, vendorName: vendorCompany(e.c.vendor), logo: vendorLogo(e.c.vendor), pos: e.i + 1, headline: e.headline, label: e.label,
      customer: /非公開/.test(e.c.customer.name ?? "") ? "" : e.c.customer.name ?? "",
      stat: r && st ? { metric: r.metric, head: st.head, verb: st.verb } : undefined,
    };
  });
  const compare = article.compare && article.compare.rows.length > 0 ? article.compare : undefined;
  /* 内訳（任意）。リンクのみの事例は業種・規模を出さない決まりなので数えない */
  const shown = entries.filter((e) => !e.linkOnly);
  const breakdown = article.breakdown && shown.length > 0
    ? { n: shown.length, industry: tally(shown.map((e) => industryLabel(e.c.customer.industry))), size: tally(shown.map((e) => sizeBand(e.c.customer.size)), SIZE_BANDS) }
    : undefined;
  /* この選に入らなかった事例（任意）。getCase はリンクのみ・非表示の事例を返さないので、依頼が来たら自動で消える */
  const inArticle = new Set(article.items.map((it) => it.caseId));
  const moreCases = (article.more?.caseIds ?? []).filter((id) => !inArticle.has(id)).map((id) => getCase(id)).filter((c) => c !== undefined);
  const moreGroups = groupBy(moreCases, (c) => industryLabel(c.customer.industry));

  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      {/* 枠の表示・クリックの計測（広告枠の販売根拠。/admin/slots で見る） */}
      <SlotTracker slug={article.slug} />
      {/* ── 題字 ── */}
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="font-display border-b-2 border-ink pb-1 text-[15px] tracking-[.24em] text-ink">{article.series}</span>
          <span className="num text-[13px] text-muted">#{String(article.no).padStart(3, "0")}</span>
        </div>
        <div className="flex items-baseline gap-3">
          {article.sponsored && (
            <span className="border border-line px-2 py-0.5 text-[10px] font-bold tracking-widest text-muted">Sponsored</span>
          )}
          <span className="num text-[11px] text-muted">{article.publishedAt.replace(/-/g, ".")}</span>
        </div>
      </div>

      {/* 提供元向けの URL で開いたときは、扉より前にその提供元の事例を出す（開いてすぐ見える位置） */}
      <VendorPick items={picks} />

      {/* ── 扉（サムネイルは記事トップに置く） ── */}
      {articleThumb(article) && (
        <figure className="mt-6">
          <div className="relative aspect-[5/3] w-full overflow-hidden border border-line bg-soft">
            <CoverImg src={articleThumb(article)!} />
          </div>
        </figure>
      )}

      <header className="mt-6">
        <h1 className="font-display mt-5 text-[27px] leading-[1.45] text-ink sm:text-[34px]">
          {article.title.map((line, i) => (
            <span key={i}>{line}{i < article.title.length - 1 && <br />}</span>
          ))}
        </h1>
        <p className="mt-6 text-[14px] leading-[2.1] text-body">{article.lead}</p>
      </header>

      {/* ── この◯件の内訳（任意）。読者が「自社に近い会社が入っているか」を先に確かめる帯 ── */}
      {breakdown && (
        <aside className="mt-8 border border-line2 px-4 py-3.5 sm:px-5">
          <p className="label mb-2.5">この{breakdown.n}件の内訳</p>
          <dl className="space-y-1.5 text-[12.5px] leading-[1.9] text-body">
            <div className="flex gap-3">
              <dt className="w-10 shrink-0 font-bold text-ink2">業種</dt>
              <dd>{breakdown.industry.map(([k, n]) => `${k} ${n}`).join("・")}</dd>
            </div>
            {/* 規模は自由記述から読むので、読めない事例が半分を超える記事では出さない */}
            {(breakdown.size.find(([k]) => k === SIZE_BANDS[3])?.[1] ?? 0) * 2 <= breakdown.n && (
              <div className="flex gap-3">
                <dt className="w-10 shrink-0 font-bold text-ink2">規模</dt>
                <dd>{breakdown.size.map(([k, n]) => `${k} ${n}`).join("・")}</dd>
              </div>
            )}
          </dl>
          {breakdown.n < entries.length && (
            <p className="mt-2 text-[11px] text-muted">掲載元の意向で企業の情報を出していない{entries.length - breakdown.n}件は、数に入れていません。</p>
          )}
        </aside>
      )}

      {/* ── 背景の知識（任意）。事例に入る前に、制度や技術など事例の外にある前提を押さえる ── */}
      {article.trivia && (
        <aside id="trivia" className="mt-10 scroll-mt-20 border border-line bg-soft/40 px-5 py-5 sm:px-6">
          <p className="label mb-2">この話の背景</p>
          <h2 className="font-display text-[18px] leading-snug text-ink">{article.trivia.title}</h2>
          <p className="mt-3 whitespace-pre-line text-[13.5px] leading-[2.1] text-body">{article.trivia.body}</p>
        </aside>
      )}

      {/* 一括問い合わせへの早い導線（詳細は記事末尾の一覧から個別選択も可能） */}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link href={`/inquiry?a=${encodeURIComponent(article.slug)}`}
          className="border border-ink bg-ink px-6 py-3 text-[13.5px] font-bold text-white no-underline transition hover:bg-white hover:text-ink">
          この記事のサービスすべてに問い合わせる
        </Link>
        <p className="text-[11px] leading-relaxed text-muted">
          登場サービスの提供企業へ、編集部がまとめてお取り次ぎします（次の画面で選択を外せます）。
        </p>
      </div>

      <Toc items={[
        ...(article.trivia ? [{ id: "trivia", no: "序", label: article.trivia.title }] : []),
        ...entries.map((e) => ({
          id: `item${e.i + 1}`, no: String(e.i + 1).padStart(2, "0"), label: e.headline,
        })),
        ...(compare ? [{ id: "compare", no: "比", label: compare.title ?? `${entries.length}社を比べる` }] : []),
        ...(moreCases.length > 0 ? [{ id: "more", no: "他", label: `この選に入らなかった事例（${moreCases.length}件）` }] : []),
      ]} />

      {/* ── 10本（5選なら5本） ── */}
      <div className="mt-4">
        {entries.map((e) => {
          const c = e.c;
          if (e.linkOnly) {
            return (
              <section key={e.caseId} id={`item${e.i + 1}`} className="mt-12 scroll-mt-20" {...slotItem(e.i + 1, c)}>
                <h2 className="flex items-baseline gap-4 border-t-2 border-ink pt-5">
                  <span className="num shrink-0 text-[22px] leading-none text-muted">{String(e.i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[20px] leading-[1.5] text-ink">{e.headline}</span>
                </h2>
                <p className="mt-2.5 ml-10 text-[12px] text-muted">
                  {e.label && <span className="mr-2.5 border border-ink px-1.5 py-0.5 text-[11px] font-bold text-ink">{e.label}</span>}
                  {hasVideo(c) && <span className="mr-2.5"><VideoBadge /></span>}
                  {industryLabel(c.customer.industry)}
                </p>
                {e.body && <p className="mt-3.5 ml-10 text-[13.5px] leading-[2.1] text-body">{e.body}</p>}
                <div className="mt-4 ml-10"><LinkOnlyCard c={c} campaign="article" content={article.slug} slot={e.i + 1} /></div>
              </section>
            );
          }
          const results = (c.results ?? []).slice(0, 2);
          return (
            <section key={e.caseId} id={`item${e.i + 1}`} className="mt-12 scroll-mt-20" {...slotItem(e.i + 1, c)}>
              <h2 className="flex items-baseline gap-4 border-t-2 border-ink pt-5">
                <span className="num shrink-0 text-[22px] leading-none text-muted">{String(e.i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[20px] leading-[1.5] text-ink">{e.headline}</span>
              </h2>
              <p className="mt-2.5 ml-10 text-[12px] text-muted">
                {/* 一言ラベル（仕事の名前）→ 動画ありの印 → 社名・業種・規模。技術用語（Yougo.tsx）と同じ並び */}
                {e.label && <span className="mr-2.5 border border-ink px-1.5 py-0.5 text-[11px] font-bold text-ink">{e.label}</span>}
                {hasVideo(c) && <span className="mr-2.5"><VideoBadge /></span>}
                {/* 社名は 2026-11-28 から出さない（事例カードの題名と事例ページに任せる）。残すのは業種と規模＝自社と重ねる材料 */}
                {industryLabel(c.customer.industry)}
                {c.customer.size && ` ・ ${c.customer.size}`}
              </p>
              <p className="mt-3.5 ml-10 text-[13.5px] leading-[2.1] text-body">{e.body}</p>
              {results.length > 0 && (
                <div className="mt-4 ml-10 flex flex-wrap gap-x-8 gap-y-3 border-y border-line py-3.5">
                  {results.map((r, j) => {
                    const st = parseStat(r.value);
                    return (
                      <div key={j} className="min-w-0">
                        <div className="label">{r.metric}</div>
                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="num max-w-[260px] truncate text-[19px] leading-none text-accent" title={r.value}>{st.head}</span>
                          {st.verb && <span className="text-[11.5px] font-bold text-accent/70">{st.verb}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              {/* 事例への導線＝その事例の画像（無ければ提供元ロゴ）つきのカード。
                  物語を読む場所は提供元の元記事なので、元記事への直リンクと、サイト内の事例ページへのリンクを並べる
                  （事例ページは経由必須にしない。検索の着地先と関連事例の回遊のために残す） */}
              <div className="mt-4 ml-10 border border-line2">
                {/* 上段：サイト内の事例ページ（画像・タイトルつき。成果の数字と関連事例を見る場所） */}
                <Link href={`/cases/${c.id}`} {...slotLink(e.i + 1, c, "case")}
                  className="row group flex items-center gap-4 p-2.5 no-underline sm:p-3">
                  <span className="relative block h-16 w-24 shrink-0 overflow-hidden rounded-[3px] border border-line2 bg-soft sm:h-20 sm:w-32">
                    {c.image
                      ? <CoverImg src={c.image} />
                      : (vendorLogo(c.vendor) && <VendorLogo src={vendorLogo(c.vendor)!} size={34} />)}
                    {hasVideo(c) && <PlayMark className="bottom-1.5 left-1.5" />}
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-[12px] leading-[1.6] text-muted sm:line-clamp-1">{c.title}</span>
                    <span className="mt-1.5 block text-[13px] font-bold text-ink group-hover:text-brand">
                      事例ページで要約を見る →
                    </span>
                    <span className="mt-0.5 block text-[11px] text-muted">事例マニア内・課題と成果のまとめ、関連する事例</span>
                  </span>
                </Link>
                {/* 下段：提供元の元記事（外部サイト。物語を読む場所）。外へ出ることが一目で分かるよう、色と印を変える */}
                <a href={withUtm(c.sourceUrl, "article", article.slug)} target="_blank" rel="noopener" data-case-src={c.id} {...slotLink(e.i + 1, c, "src")}
                  className="group flex items-center gap-3 border-t border-brand/25 bg-brand-soft px-3 py-2.5 no-underline transition-colors hover:bg-brand/10 sm:px-3.5">
                  <span className="shrink-0 rounded-[2px] bg-brand px-1.5 py-[1px] text-[10px] font-bold tracking-[.08em] text-white">外部サイト</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1 text-[13px] font-bold text-brand group-hover:underline">
                      元記事で詳しく読む
                      <ExternalLink size={13} strokeWidth={2.25} aria-hidden className="shrink-0" />
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-[1.6] text-muted sm:truncate">
                      {introSourceName(c.vendor) ? `${introSourceName(c.vendor)}の事例紹介ページ` : "掲載元のサイト"}（{sourceHost(c)}）に移動します
                    </span>
                  </span>
                </a>
              </div>
            </section>
          );
        })}
      </div>

      {/* ── 比べる（任意。5選で、読者が自社の位置を見つけるための表） ── */}
      {compare && (
        <section id="compare" className="mt-14 scroll-mt-20 border-t-2 border-ink pt-6">
          <h2 className="font-display text-[20px] leading-snug text-ink">{compare.title ?? `${entries.length}社を比べる`}</h2>
          {compare.intro && <p className="mt-4 text-[13.5px] leading-[2.1] text-body">{compare.intro}</p>}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th className="label py-2.5 pr-3 font-normal"> </th>
                  {entries.map((e) => (
                    <th key={e.caseId} className="py-2.5 pr-3 align-bottom">
                      <a href={`#item${e.i + 1}`} className="no-underline">
                        <span className="num block text-[11px] text-muted">{String(e.i + 1).padStart(2, "0")}</span>
                        <span className="label mt-1 block normal-case tracking-normal text-ink">{e.linkOnly ? "導入企業" : e.c.customer.name || "導入企業（非公開）"}</span>
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((row, i) => (
                  <tr key={i} className="border-b border-line2 align-top">
                    <th className="w-28 py-3.5 pr-3 text-[12px] font-bold leading-relaxed text-ink2">{row.label}</th>
                    {entries.map((e, j) => (
                      <td key={e.caseId} className="py-3.5 pr-3 text-[12.5px] leading-[1.9] text-body">{row.values[j] ?? "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {compare.fit && (
            <div className="mt-6 border border-line2 px-4 py-3.5">
              <p className="label mb-2">自社に近いのは</p>
              <p className="text-[13.5px] leading-[2.1] text-body">{compare.fit}</p>
            </div>
          )}
          {compare.note && <p className="mt-5 text-[11.5px] leading-[1.9] text-muted">{compare.note}</p>}
        </section>
      )}

      {/* ── まとめ ── */}
      <section className="mt-14 border-t-2 border-ink pt-6">
        <h2 className="font-display text-[20px] leading-snug text-ink">{article.outroTitle}</h2>
        <p className="mt-4 whitespace-pre-line text-[13.5px] leading-[2.1] text-body">{article.outro}</p>
        {(article.relatedSlugs ?? []).length > 0 && (
          <div className="mt-9 border-t border-line pt-6">
            <p className="label mb-4 flex items-center gap-2.5"><span className="h-px w-5 bg-ink" />あわせて読む</p>
            <div className="grid gap-5 sm:grid-cols-2">
              {(article.relatedSlugs ?? []).map((s) => {
                const a = getArticle(s);
                if (!a) return null;
                return (
                  <Link key={s} href={articleHref(a)}
                    className="row group block border border-line2 p-3 no-underline transition hover:border-ink">
                    <div className="relative mb-3 aspect-[5/3] w-full overflow-hidden rounded-[3px] border border-line2 bg-soft">
                      {articleThumb(a)
                        ? <CoverImg src={articleThumb(a)!} />
                        : <span className="num absolute inset-0 grid place-items-center text-[20px] text-muted">#{String(a.no).padStart(3, "0")}</span>}
                    </div>
                    <span className="num text-[11px] text-muted">#{String(a.no).padStart(3, "0")}</span>
                    <span className="font-display mt-1 block text-[15px] leading-[1.55] text-ink group-hover:text-brand">
                      {a.title.join("")}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ── この選に入らなかった事例（任意）。同じテーマの事例を件数ごと見せ、事例ページへ送る ── */}
      {moreCases.length > 0 && (
        <section id="more" className="mt-14 scroll-mt-20 border-t-2 border-ink pt-6">
          <h2 className="font-display text-[20px] leading-snug text-ink">この選に入らなかった事例</h2>
          <p className="mt-4 text-[13.5px] leading-[2.1] text-body">
            同じテーマの事例は、上の{entries.length}件のほかに{moreCases.length}件あります。業種ごとに並べました。
          </p>
          <div className="mt-6 space-y-6">
            {moreGroups.map(([industry, list]) => (
              <div key={industry}>
                <p className="label mb-2 flex items-center gap-2.5"><span className="h-px w-5 bg-ink" />{industry}（{list.length}件）</p>
                <ul className="divide-y divide-line2 border-y border-line2">
                  {list.slice(0, MORE_HEAD).map((c) => <MoreRow key={c.id} c={c} />)}
                </ul>
                {list.length > MORE_HEAD && (
                  <details className="group/more">
                    <summary className="cursor-pointer list-none py-2.5 text-[12px] font-bold text-ink hover:text-brand group-open/more:hidden [&::-webkit-details-marker]:hidden">
                      残り{list.length - MORE_HEAD}件を開く ＋
                    </summary>
                    <ul className="divide-y divide-line2 border-b border-line2">
                      {list.slice(MORE_HEAD).map((c) => <MoreRow key={c.id} c={c} />)}
                    </ul>
                  </details>
                )}
              </div>
            ))}
          </div>
          {article.more?.query && (
            <p className="mt-6 text-[12.5px]">
              <Link href={`/cases?q=${encodeURIComponent(article.more.query)}`} className="border-b border-line pb-0.5 text-ink no-underline hover:border-ink">
                「{article.more.query}」で事例を探す →
              </Link>
            </p>
          )}
        </section>
      )}

      {/* 読み終わりの読者に、自社ごと化してもらう仕掛け（メール獲得を兼ねる） */}
      {SUGGEST_ENABLED && (
        <div className="mt-12">
          <SuggestForm source={`article:${article.slug}`} />
        </div>
      )}

      <FeaturedServices article={article} />

      {/* ── ポリシー表記 ── */}
      <footer className="mt-14 border-t border-line pt-5">
        <p className="text-[11px] leading-[1.9] text-muted">
          {article.sponsored
            ? <>本記事はタイアップ広告です。編集ポリシー：掲載の数字はすべて各事例の公開情報に基づきます。
              本記事は順位ではなく並列の「選」であり、選定は冒頭の基準による編集部の判断です。製品の優劣や市場の代表性を示すものではありません。</>
            : <>本記事は編集記事です（広告ではありません）。
              掲載の数字はすべて各事例の公開情報に基づきます。本記事は順位ではなく並列の「選」であり、
              選定は冒頭の基準による編集部の判断です。製品の優劣や市場の代表性を示すものではありません。</>}
        </p>
        <p className="mt-4 text-[12px]">
          <Link href="/contact" className="border-b border-line pb-0.5 text-ink no-underline hover:border-ink">
            自社製品の事例で「{article.series}」を制作したい方はこちら →
          </Link>
        </p>
      </footer>
    </article>
  );
}

/** 「この選に入らなかった事例」で、業種ごとに最初から見せる件数。残りは「残り◯件を開く」（details。JS なしで開く）に畳む */
const MORE_HEAD = 3;

function MoreRow({ c }: { c: { id: string; title: string; results?: { metric: string; value: string }[] } }) {
  const r = (c.results ?? [])[0];
  return (
    <li>
      <Link href={`/cases/${c.id}`} className="group block py-2.5 no-underline">
        <span className="block text-[13px] leading-[1.7] text-ink group-hover:text-brand">{c.title}</span>
        {r && <span className="mt-0.5 block text-[11.5px] leading-[1.7] text-muted">{r.metric}：{r.value}</span>}
      </Link>
    </li>
  );
}

/** 規模の帯。customer.size は自由記述（「従業員約750名」「大企業」「8店舗展開」など）なので、人数が読めるものだけ人数で分ける */
const SIZE_BANDS = ["100名以下", "101〜1,000名", "1,001名以上・大企業", "記載なし"];
function sizeBand(size?: string): string {
  const s = (size ?? "").replace(/[,，]/g, "");
  const man = s.match(/(\d+(?:\.\d+)?)\s*万\s*[名人]/);
  const m = s.match(/(\d+)\s*[名人]/g);
  /* 「従業員101〜300名」「200名未満」は大きいほうの数で分ける */
  const n = man ? Number(man[1]) * 10000 : m ? Math.max(...m.map((x) => Number(x.replace(/[^\d]/g, "")))) : undefined;
  if (n !== undefined) return n <= 100 ? SIZE_BANDS[0] : n <= 1000 ? SIZE_BANDS[1] : SIZE_BANDS[2];
  if (/大企業|大規模|上場/.test(s)) return SIZE_BANDS[2];
  return SIZE_BANDS[3];
}

/** 値ごとの件数。order があればその順、なければ多い順（同数は出てきた順） */
function tally(values: string[], order?: string[]): [string, number][] {
  const m = new Map<string, number>();
  for (const v of values) m.set(v, (m.get(v) ?? 0) + 1);
  const rows = [...m.entries()];
  return order ? rows.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])) : rows.sort((a, b) => b[1] - a[1]);
}

/** キーごとにまとめる。件数の多い組から並べる（同数は出てきた順） */
function groupBy<T>(list: T[], key: (x: T) => string): [string, T[]][] {
  const m = new Map<string, T[]>();
  for (const x of list) m.set(key(x), [...(m.get(key(x)) ?? []), x]);
  return [...m.entries()].sort((a, b) => b[1].length - a[1].length);
}

/** 元記事のドメイン（表示用。www. は外す） */
function sourceHost(c: { sourceUrl: string; vendor: string }): string {
  try { return new URL(c.sourceUrl).host.replace(/^www\./, ""); } catch { return c.vendor; }
}

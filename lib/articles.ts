import fs from "node:fs";
import path from "node:path";
import { isIntroSource } from "./introSources";
import { hasPublicFile } from "./publicFiles";

/* オリジナル記事の読み込み。
   記事＝「型テンプレート（components/articles/*）」×「編集データ（content/articles/*.json）」。
   ここに保存するのは“書かれた部分”だけ。件数・引用・分布などの“計算される部分”は
   テンプレートが cases.json からビルド時に組み立てる（事例が増えれば記事も追随する）。 */

/* ── 型1：分かれ道（事例セレクション） ── */
export type WakaremichiSide = {
  id: string;           // 事例ID（引用・数字はここから引く）
  path: string;         // 選んだ道の名前（例: 読む機械）
  pathNote: string;
  decisionLabel: string;
};

export type WakaremichiArticle = {
  format: "wakaremichi";
  sponsored?: boolean;  // タイアップ（PR）記事か。未指定＝編集記事
  thumbnail?: string;   // 一覧・トップで使うサムネイル（未設定なら記事内の事例画像に自動フォールバック）
  slug: string;
  no: number;
  series: string;
  publishedAt: string;
  title: string[];      // 行ごと（改行位置は編集判断なので配列で持つ）
  lead: string;
  caseA: WakaremichiSide;
  caseB: WakaremichiSide;
  sharedNote: string;
  readings: { title: string; body: string }[];
  verification: { caseId: string; intro: string; outro: string };
  questions: { q: string; a: string }[];
  pathLists: { title: string; categories: string[]; tags: string[] }[];
  closing: string;
  ctaTag: string;
};

/* ── 型2：導入の現場から（1事例を事例群と照らし、特徴と参考になる条件を読む） ── */
export type GenbaArticle = {
  format: "genba";
  sponsored?: boolean;  // タイアップ（PR）記事か。未指定＝編集記事
  thumbnail?: string;   // 一覧・トップで使うサムネイル（未設定なら記事内事例の画像に自動フォールバック）
  slug: string;
  no: number;
  series: string;
  publishedAt: string;
  axisId: string;         // 軸事例のID。カルテ・分布・関連事例はここから計算
  title: string[];
  subtitle: string;
  lead: string;           // 事例群から生まれた「問い」で締める（全文書き下ろし）
  paths: { label: string; body: string; caseIds?: string[] }[];  // 一 同じ課題への、いくつかの道
  pathsNote?: string;     // 一の締め（任意）
  axisNote: string;       // 二 軸事例の紹介（問いに必要な範囲）
  features: { title: string; body: string }[];   // 三 特徴の読み（論点数は根拠に合わせる）
  fitIntro: string;       // 四 導入文
  fitConditions: { label: string; body: string }[];  // 四 参考になる条件
  fitCaution: string;     // 四 追加確認・公開情報の限界
  checklist: string[];    // 五 自社と照らす点検項目
  closing: string;        // 結び＝冒頭の問いへの答え
};

/* ── 型3：アンソロジー（導入前の日本） ── */
export type DounyumaeQuote = {
  caseId: string;   // 出典事例。業種・規模・リンクはここから描画する
  text: string;     // 引用本文。speech / article は原典と照合済みの実文を原文のまま入れる
  kind: "speech" | "article" | "summary";  // 当事者の発言 / 原典記事の記述 / 当サイトの課題要約
};

export type DounyumaeArticle = {
  format: "dounyumae";
  sponsored?: boolean;  // タイアップ（PR）記事か。未指定＝編集記事
  thumbnail?: string;   // 一覧・トップで使うサムネイル（未設定なら記事内の事例画像に自動フォールバック）
  slug: string;
  no: number;
  series: string;
  publishedAt: string;
  axisTag: string;        // 対象の困りごとタグ。該当件数・業種数・分布・導線はここから計算
  title: string[];
  lead: string;
  sourceNote: string;     // 素材の性質の明示（扉直下の枠。公開事例の課題パートである旨など）
  baselineNote: string;   // 対象範囲の節に出す編集メモ（集計基準日・読んだ件数・照合の経緯）
  phrases?: { label: string; pattern: string }[];  // 任意。当サイトの課題要約に表現を含む「事例数」で集計
  types: { title: string; body: string; quotes: DounyumaeQuote[] }[];
  spreadBody?: string;    // 任意。「業種・規模を越えた記述の重なり」の本文
  exitsIntro: string;     // 「各社が変えたこと」の導入文
  exits: { label: string; body: string; caseIds: string[] }[];  // 変更内容を入口にした出口（施策確認済み）
  closingLines: string[]; // 結び（行ごと）
};

/* ── 型4：課題の攻略地図（1つの悩みタグに対する「手の入れ方」の全体像） ── */
export type ChizuArticle = {
  format: "chizu";
  sponsored?: boolean;  // タイアップ（PR）記事か。未指定＝編集記事
  thumbnail?: string;   // 一覧・トップで使うサムネイル（chizu型は事例画像への自動フォールバックなし）
  slug: string;
  no: number;
  series: string;
  publishedAt: string;
  axisTag: string;        // 対象の困りごとタグ。該当件数・業種数・分布・一覧導線はここから計算
  title: string[];
  lead: string;
  scopeNote: string;      // 一 この記事で扱う悩みの輪郭（タグの中で対象を絞る場合の断りを含む）
  routes: { label: string; body: string; caseIds: string[] }[];  // 二 手の入れ方の地図（業務のどこを変える道か＋代表事例）
  routesNote?: string;    // 二の締め（併用可能・網羅でないことの断り）
  startPoints: { label: string; body: string }[];  // 三 自社ではどこから調べるか
  closing: string;
};

/* ── 型5：業界を越える事例（一見遠い2つの現場を、共通する仕事の構造でつなぐ） ── */
export type EkkyouScene = {
  id: string;           // 事例ID（カルテ・課題文の引用はここから引く）
  sceneLabel: string;   // 現場の呼び名（例: 建設の現場）
  sceneNote: string;    // その現場で何が起きていたか（書き下ろしの要約）
};

export type EkkyouArticle = {
  format: "ekkyou";
  sponsored?: boolean;  // タイアップ（PR）記事か。未指定＝編集記事
  thumbnail?: string;   // 一覧・トップで使うサムネイル（未設定なら記事内の事例画像に自動フォールバック）
  slug: string;
  no: number;
  series: string;
  publishedAt: string;
  title: string[];
  lead: string;
  caseA: EkkyouScene;
  caseB: EkkyouScene;
  structureIntro: string;   // 二 共通する仕事の構造の導入文
  structure: { label: string; a: string; b: string }[];  // 構造の対応表（誰から誰へ／何を／いつ／途切れる場所）
  structureNote?: string;   // 対応表の締め（比較上の重要な違いの断りなど）
  borrows: { title: string; body: string }[];  // 三 異業種から借りられる工夫
  limits: { label: string; body: string }[];   // 四 そのまま持ち込めない条件
  closing: string;
};

/* ── 型6：導入の舞台裏（事例群の導入・定着の記述を横断し、実行の備えを渡す） ── */
export type ButaiuraArticle = {
  format: "butaiura";
  sponsored?: boolean;  // タイアップ（PR）記事か。未指定＝編集記事
  thumbnail?: string;   // 一覧・トップで使うサムネイル（butaiura型は事例画像への自動フォールバックなし）
  slug: string;
  no: number;
  series: string;
  publishedAt: string;
  title: string[];
  lead: string;
  scopeNote: string;    // どの事例群の、どの記述を読んだか（対象範囲の明示）
  walls: { label: string; body: string; caseIds?: string[] }[];       // 一 導入時にぶつかった壁
  approaches: { label: string; body: string; caseIds: string[] }[];   // 二 各社が取った対応（選択肢として）
  conditions: { label: string; body: string }[];  // 三 対応が違った条件（読める範囲で）
  conditionsNote?: string;  // 三の締め（限界の断り）
  prep: { label: string; body: string }[];        // 四 自社で準備すること
  closing: string;
};

/* ── 型7：選（課題別の事例10選・5選。順位ではなく並列の「選」） ── */
export type SenArticle = {
  format: "sen";
  sponsored?: boolean;  // タイアップ（PR）記事か。未指定＝編集記事
  thumbnail?: string;   // 一覧・トップで使うサムネイル（未設定なら先頭事例の画像に自動フォールバック）
  slug: string;
  no: number;
  series: string;
  publishedAt: string;
  title: string[];
  lead: string;
  items: {
    caseId: string;
    label?: string;       // 事例の一言ラベル（4〜8字。仕事の名前。例: 請求書の読み取り）。技術用語の label と同じで、読者が本文を読まずに自分に近い事例を選べるように。見出しの下の行に枠付きで出る
    headline: string;     // 見出し
    body: string;         // 選んだ理由と、ほかの項目との違い（2〜3文・80〜130字）
    linkOnly?: {          // 事例が linkOnly（取り下げ依頼でリンクのみ）になったときの差し替え。企業名・規模など会社が分かる情報は書かない
      headline?: string;  // 見出しに会社が分かる情報があるときだけ（無ければ headline をそのまま使う）
      body: string;       // 事例の中身を1〜2文で。未設定なら紹介文は出さない
    };
  }[];  // 10本・5本
  trivia?: { title: string; body: string };  // 旧記事のみ（旧3選）。扉の後に置く「背景の知識」。新しい記事では使わない
  compare?: {             // 旧記事のみ（旧5選）。「比べる」パート（items と同じ順に並べて、読者が自社の位置を判定する表）。新しい記事では使わない
    title?: string;       // 見出し（既定「3社を比べる」）
    intro?: string;       // 表の前の導入（何を軸に並べたか）
    rows: { label: string; values: string[] }[];  // 行＝条件（規模・予算・現場の制約・選んだ手・成果など）。values は items と同順
    fit?: string;         // 表の後の「自社に近いのはどれか」の判定の手がかり
    note?: string;        // 限界の断り（3本の範囲でしか言えないこと）
  };
  outroTitle: string;     // まとめの見出し
  outro: string;          // まとめ本文（並べて見えたこと・次の一歩）
  breakdown?: boolean;    // 「この◯件の内訳」（業種・規模）を扉の下に出すか。数は事例データから自動で数える（リンクのみの事例は数えない）
  more?: {                // 「この選に入らなかった事例」。同じテーマで選に入れなかった事例を、まとめの後に業種別で並べる
    caseIds: string[];    // 編集部が同じテーマと確かめた事例の id（キーワードの自動一致は別の意味の語を拾うので、手で選ぶ）。リンクのみ・非表示の事例は自動で外れる
    query?: string;       // 事例検索へのリンクに使う語（例: シフト）
  };
  relatedSlugs?: string[]; // 関連する解体新書記事
};

/* ── 型8：事例でわかる技術用語（「〇〇とは」で検索した人に、用語の説明と、その用語で課題を解いた事例を1記事で渡す） ── */
export type YougoArticle = {
  format: "yougo";
  sponsored?: boolean;  // タイアップ（PR）記事か。未指定＝編集記事
  thumbnail?: string;   // 一覧・トップで使うサムネイル（未設定なら public/thumbnail/yougo-<no>.jpg → 記事内事例の画像の順に自動）
  slug: string;
  no: number;           // 連載内の連番（事例セレクションとは別に数える）
  series: string;       // "事例でわかる技術用語"
  publishedAt: string;
  term: string;         // 用語（検索語そのもの。例: RFID）
  title: string[];      // 「{用語}とは｜{N}つの事例でわかる」
  lead: string;         // 2〜3文。検索した人の疑問に最初の3行で答える
  description: string;  // meta description（120字以内）
  thumbLine: string;    // サムネ用の一行要約（SNS・一覧の補助。表には出さない）
  definition: string;   // 「{用語}とは」本文（300字程度・1段落。専門用語を使わず、何を解決するためのものかを中心に）
  fitNote: string;      // 向いている仕事・向かない仕事を1〜2文で（箇条書きにしない）
  figure?: { src: string; alt: string; width: number; height: number };  // 「一」の末尾に置く解説図（public/terms/yougo-<no>.webp）。alt には図の要点を文で書く
  items: {
    caseId: string;
    label: string;      // 事例の一言ラベル（4〜8字。例: 店舗の棚卸）。読者が本文を読まずに自分に近い事例を選べるように
    headline: string;   // 見出し。事例セレクションと同じく、数字か出来事の文（2026-11-28 までは「社名 × サービス名」が自動で出ていた）
    service?: string;   // 旧: 見出しの「× サービス名」の上書き。見出しが headline になったので表示には使わない（互換のため残す）
    body: string;       // 用語の中でのこの事例の位置づけと、ほかの項目との違い（2〜3文・80〜130字）
    hitokoto: string;   // 読者が自社に当てはめられる一言（言い切り）。2026-11-28 から試験的に非表示
    linkOnly?: { headline?: string; body: string };  // 事例が linkOnly になったときの差し替え（企業名・規模・数字を書かない。headline は見出しに会社が分かる情報があるときだけ）
  }[];
  relatedTerms: { label: string; href: string }[];  // 関連する用語（用語記事があればそのURL、無ければ困りごとタグ・製品カテゴリのページ）
  relatedSlugs?: string[];  // 関連する事例セレクション
  /* よくある質問（任意・3〜5問）。「関連する用語・事例セレクション」の直前に h2「よくある質問」、各問を h3 で出す。
     問いは事例ではなく用語について（〇〇とは／〇〇と△△の違い／向く会社／効き目は何で決まるか など）。回答は2〜4文で、
     記事の「〇〇とは」と向き不向きに書いた範囲で答え、裏付けの事例ページへのリンクを [表示名](/cases/<id>) の形で最低1本入れる。
     用語記事へのリンク [表示名](/terms/<slug>) も使える。記事に書いていないこと（費用の相場など）を聞く問いは作らない。
     リンクのみ（linkOnly）・非表示・掲載禁止の事例は使わない。
     data/term_case_sets/ にその用語の事例一覧（slug が同じもの）を置くと、サイト全体の事例から集めた件数（「事例マニアで集めた〇〇の事例34社（2026年12月時点）のうち…」）
     で答え、一覧の事例へ「詳しくは〇〇の事例」とリンクできる。件数は一覧の counts に書き、yougo-check が数え直す。掲載禁止の事例は件数にも数えない。構造化データ（FAQPage）は出さない（検索結果での表示が終了したため）。 */
  faq?: { q: string; a: string }[];
  updatedAt?: string;  // 公開後に中身を足した日（YYYY-MM-DD）。題字に「更新」として出し、構造化データの dateModified にも使う
};

/* 全型共通の任意フィールド。
   hidden: true … 退役した旧記事の非公開（データは残す）
   draft: true  … 公開前の下書き。公開するときはこの行を消して（または false にして）push する。
                  あわせて publishedAt を公開日に更新すると、一覧の並びと題字の日付が正しくなる
   hideFromTop: true … トップページには出さない（一覧・サイトマップ・記事ページには出る）。
                  同じ用語の業種違いが続くときなど、トップの枠を埋めたくない記事に付ける */
type ArticleCommon = { hidden?: boolean; draft?: boolean; hideFromTop?: boolean };

export type Article = (
  | WakaremichiArticle
  | GenbaArticle
  | DounyumaeArticle
  | ChizuArticle
  | EkkyouArticle
  | ButaiuraArticle
  | SenArticle
  | YougoArticle
) & ArticleCommon;

const DIR = path.join(process.cwd(), "content", "articles");

/** URL で開ける記事（hidden・draft 以外）。公開日前でも記事ページは存在する（宣伝ポストの準備用） */
export function publishedArticles(): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf-8")) as Article)
    .filter((a) => !a.hidden && !a.draft)  // hidden・draft は公開面から完全に外す
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.no - a.no);
}

/** 一覧・トップ・サイトマップに並べる事例セレクション。publishedAt（日本時間）の当日から並ぶ。
    使うページは revalidate=3600 なので、公開日になってから最大1時間で並ぶ。
    「事例でわかる技術用語」（yougo）は別の連載なので含めない（allTermArticles） */
export function allArticles(): Article[] {
  const today = todayJST();
  return publishedArticles().filter((a) => a.format !== "yougo" && a.publishedAt <= today);
}

/** 「事例でわかる技術用語」の一覧（/terms）。公開日の当日から並ぶ */
export function allTermArticles(): (YougoArticle & ArticleCommon)[] {
  const today = todayJST();
  return publishedArticles().filter((a): a is YougoArticle & ArticleCommon => a.format === "yougo" && a.publishedAt <= today);
}

/** 記事のURL。事例セレクションは /articles/<slug>、事例でわかる技術用語は /terms/<slug> */
export function articleHref(a: Pick<Article, "format" | "slug">): string {
  return a.format === "yougo" ? `/terms/${a.slug}` : `/articles/${a.slug}`;
}

function todayJST(): string {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function getArticle(slug: string): Article | undefined {
  return publishedArticles().find((a) => a.slug === slug);
}

import { getCase } from "./cases";

/** 記事で取り上げた事例のID（型ごとの掲載順・重複なし）。末尾のサービス紹介と一括問い合わせが使う。 */
export function articleCaseIds(a: Article): string[] {
  let ids: string[] = [];
  switch (a.format) {
    case "wakaremichi":
      ids = [a.caseA.id, a.caseB.id, a.verification.caseId];
      break;
    case "genba":
      ids = [a.axisId, ...a.paths.flatMap((p) => p.caseIds ?? [])];
      break;
    case "dounyumae":
      ids = [...a.types.flatMap((t) => t.quotes.map((q) => q.caseId)), ...a.exits.flatMap((x) => x.caseIds)];
      break;
    case "chizu":
      ids = a.routes.flatMap((r) => r.caseIds);
      break;
    case "ekkyou":
      ids = [a.caseA.id, a.caseB.id];
      break;
    case "butaiura":
      ids = [...a.walls.flatMap((w) => w.caseIds ?? []), ...a.approaches.flatMap((x) => x.caseIds)];
      break;
    case "sen":
      ids = a.items.map((x) => x.caseId);
      break;
    case "yougo":
      ids = a.items.map((x) => x.caseId);
      break;
  }
  return [...new Set(ids)].filter(Boolean);
}

/** 記事の番号ラベル（事例セレクション "#036"、事例でわかる技術用語 "用語#003"） */
export function articleLabel(a: Pick<Article, "format" | "no">): string {
  return (a.format === "yougo" ? "用語" : "") + "#" + String(a.no).padStart(3, "0");
}

/** 公開日を迎えた記事のうち、caseIds のどれかを取り上げた記事（ベンダーのダッシュボード用）。新しい順 */
export function articlesFeaturing(caseIds: Set<string>): { article: Article; caseIds: string[] }[] {
  const today = todayJST();
  return publishedArticles()
    .filter((a) => a.publishedAt <= today)
    .map((a) => ({ article: a, caseIds: articleCaseIds(a).filter((id) => caseIds.has(id)) }))
    .filter((x) => x.caseIds.length > 0);
}

/** 記事に登場したサービス（製品×提供元で重複を除いたもの）。紹介は掲載データの範囲で行う。 */
export type ArticleService = {
  name: string;      // サービス名（productが無い事例はベンダードメイン表記）
  vendor: string;    // ベンダードメイン
  category: string;  // productCategory
  caseId: string;    // 記事内の代表事例（初出）
};

export function articleServices(a: Article): ArticleService[] {
  const out: ArticleService[] = [];
  const seen = new Set<string>();
  for (const id of articleCaseIds(a)) {
    const c = getCase(id);
    if (!c || isIntroSource(c.vendor)) continue;  // 紹介元は提供企業ではないので取り次がない
    const name = (c.product || c.vendor).split(/[（(]/)[0].trim();
    const key = `${c.vendor}｜${name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ name, vendor: c.vendor, category: c.productCategory, caseId: c.id });
  }
  return out;
}

/** SNS に貼ったときのカード（og:image / Twitterカード）。自前のサムネイル（/thumbnail/…）があれば大きい画像つき、
    無ければ画像なしの小さいカード。提供元サイトの画像（自動フォールバック分）は自社のカードには使わない。 */
export function articleSocial(a: Article, title: string, description: string, urlPath: string) {
  const thumb = articleThumb(a);
  const img = thumb?.startsWith("/") ? thumb : undefined;
  return {
    openGraph: {
      title, description, type: "article" as const, url: urlPath, siteName: "事例マニア", locale: "ja_JP",
      publishedTime: a.publishedAt,
      ...(img ? { images: [{ url: img, alt: title }] } : {}),
    },
    twitter: { card: img ? ("summary_large_image" as const) : ("summary" as const), title, description },
  };
}

/** 記事のサムネイル。明示指定 > public/thumbnail/<連番>.jpg|.png（置くだけで反映） > 記事内の主要事例の og:image。
    ビルド容量の制約（Amplify 220MB）があるので、画像は幅1400px程度のJPEG推奨。 */
export function articleThumb(a: Article): string | undefined {
  if (a.thumbnail === "none") return undefined;  // 番号連動の自動取得も使わない明示指定
  if (a.thumbnail) return a.thumbnail;
  for (const ext of ["jpg", "png"]) {
    // 用語記事は連番が事例セレクションと別なので、ファイル名に接頭辞を付けて衝突を避ける
    const file = `${a.format === "yougo" ? "yougo-" : ""}${String(a.no).padStart(3, "0")}.${ext}`;
    if (hasPublicFile(`thumbnail/${file}`)) return `/thumbnail/${file}`;
  }
  if (a.format === "wakaremichi") return getCase(a.caseA.id)?.image ?? getCase(a.caseB.id)?.image;
  if (a.format === "genba") return getCase(a.axisId)?.image;
  if (a.format === "ekkyou") return getCase(a.caseA.id)?.image ?? getCase(a.caseB.id)?.image;
  if (a.format === "sen") return a.items.map((x) => getCase(x.caseId)?.image).find(Boolean);
  if (a.format === "yougo") return a.items.map((x) => getCase(x.caseId)?.image).find(Boolean);
  return undefined;
}

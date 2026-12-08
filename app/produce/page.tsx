import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "事例制作代行・事例リバイバルパック",
  description:
    "約5,000件の事例データベースをもとに企画し、オンライン取材・執筆から事例セレクション掲載、営業メール用のURLと文面までお渡しする事例制作代行。公開済みの事例1本を、営業が今日から使える形に作り変える事例リバイバルパックもご用意しています。",
};

/* 事例制作代行（新しく作る）と事例リバイバルパック（すでにある事例を使う）を1枚にまとめたLP。
   色はこのページだけの配色（紺＋橙）。サイト全体のトークンには足していない。
   ・リバイバルパックの価格と動画は未確定のため載せない（決まったら REVIVAL_ITEMS と料金欄に足す）
   ・制作代行の 15万円 は税別・税込が未確定。決まったら PRICE_NOTE を書き換える */

const NAVY = "#14213D";
const ORANGE = "#C2410C";

const PRICE_NOTE = "";

const STATS = [
  ["料金（制作代行）", "1本 15万円"],
  ["打ち合わせ", "1回 30〜45分"],
  ["取材", "オンライン 60分"],
  ["企画の土台", "事例 約5,000件"],
];

const FITS = [
  ["事例が1〜3本で止まっている", "一度は作ったものの、次を作る担当も段取りも決まっていない。"],
  ["最後の公開から1年以上たっている", "製品も顧客層も変わったのに、事例ページだけ古いまま。"],
  ["作った事例を営業が使っていない", "サイトに置いてあるだけで、商談やメールで送られていない。"],
];

const PRODUCE_ITEMS = [
  "事例データベースをもとにした企画と質問設計",
  "オンライン取材（60分）",
  "原稿の執筆（2,000〜3,000字）と確認対応",
  "事例セレクションへの掲載と、最上段に表示される専用URL",
  "営業メールに貼れる文面",
];

const REVIVAL_ITEMS = [
  "営業メールに貼れる文面",
  "HTMLメルマガ文面 3パターン",
  "事例セレクションへの掲載と、最上段に表示される専用URL",
];

const SCENES = [
  ["個別に送る", "営業が個別に送るメール", "商談のあと、提案の前、しばらく連絡が途絶えた相手へ。営業がそのまま貼って送れる文面と、御社の事例が最上段に出る専用URLをお渡しします。"],
  ["一斉に送る", "リストに一斉に送るメルマガ", "お持ちの顧客・見込み客リストに向けたHTMLメルマガの文面を3パターン。切り口を変えて、同じ事例を3回届けられます。"],
  ["見つけてもらう", "課題から探す人に届く事例セレクション", "同じ課題の事例が並ぶ事例セレクションに掲載します。製品名ではなく、課題で探している人の目に触れます。"],
];

const STEPS = [
  ["事前ヒアリングシート", "対象の顧客、読ませたい相手、出せない情報をご記入いただきます。"],
  ["キックオフ", "オンラインで30〜45分。同じ課題の他社事例と比べ、切り口を決めます。"],
  ["オンライン取材", "導入先のご担当者に60分。質問票は事前にお送りします。"],
  ["執筆と確認", "初稿をお送りし、修正は2回まで対応します。"],
  ["納品と掲載", "原稿を納品し、事例セレクションに掲載。専用URLと文面をお渡しします。"],
];

const WE_DO = [
  "企画、質問設計、取材依頼文のテンプレート作成",
  "オンライン取材と執筆",
  "御社と導入先からの修正の反映",
  "事例セレクションへの掲載（最上段表示は納品から3か月）",
  "専用URLと営業メール文面の作成",
];

const YOU_DO = [
  "導入先への取材の打診と日程調整",
  "写真、ロゴ、製品画像のご提供",
  "自社サイトへの掲載作業",
];

const REASONS = [
  ["他社の事例と比べて企画する", "同じ課題、同じ業界の事例をデータベースから引き、御社の事例で何を立てると差が出るかを先に決めます。"],
  ["買う側の目線で聞く", "BtoB営業を15年続けてきた担当者が取材します。検討中の相手が商談で確かめたがる点を聞きます。"],
  ["作って終わりにしない", "同じ課題の事例が並ぶセレクションに掲載し、営業がそのまま送れるURLと文面を添えて納品します。"],
];

export default function ProducePage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#14213D]">
      {/* 扉 */}
      <section style={{ background: NAVY }} className="text-white">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-7 px-6 pt-20 pb-16 sm:pt-[88px] sm:pb-[72px]">
          <p className="text-[14px] font-bold tracking-[0.12em] text-[#FDBA74]">事例制作代行 / 事例リバイバルパック</p>
          <h1 className="text-[34px] leading-[1.3] font-black [text-wrap:balance] sm:text-[52px]">
            事例を作って、<br />営業が送れる形で届ける。
          </h1>
          <p className="max-w-[680px] text-[16px] leading-[1.9] text-[#E2E8F0] sm:text-[18px]">
            約5,000件の事例データベースをもとに企画し、オンラインで取材して執筆します。
            完成した事例は、同じ課題の事例セレクションに掲載し、営業メールに貼れるURLと文面までお渡しします。
          </p>
          <div className="flex flex-wrap gap-4">
            <Btn href="#apply" solid>事例制作を相談する</Btn>
            <a href="#menu"
              className="inline-flex min-h-[52px] items-center rounded border border-[#94A3B8] px-7 text-[16px] font-bold text-white no-underline hover:bg-white/10 hover:text-white">
              メニューと料金を見る
            </a>
          </div>
          <ul className="mt-5 flex flex-wrap border-t border-[#3B4A6B]">
            {STATS.map(([k, v]) => (
              <li key={k} className="flex-[1_1_200px] pt-5 pr-4">
                <div className="text-[13px] text-[#CBD5E1]">{k}</div>
                <div className="text-[24px] font-black sm:text-[26px]">{v}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 向いている会社 */}
      <Sec title="こんな状態の会社に向いています">
        <ul className="flex flex-wrap gap-5">
          {FITS.map(([t, d]) => (
            <li key={t} className="flex flex-[1_1_280px] flex-col gap-2 rounded-md border border-[#D9DEE8] p-6">
              <h3 className="text-[18px] font-bold">{t}</h3>
              <p className="text-[15px] leading-[1.8] text-[#3D4A63]">{d}</p>
            </li>
          ))}
        </ul>
      </Sec>

      {/* メニュー */}
      <Sec id="menu" title="メニューは2つです" gray>
        <div className="flex flex-wrap items-stretch gap-6">
          <Menu
            tag="新しく作る" name="事例制作代行" featured
            lead="導入先への取材から原稿の完成、事例セレクションへの掲載までを1本単位でお受けします。"
            price="15万円" unit={`/ 1本${PRICE_NOTE ? ` ${PRICE_NOTE}` : ""}`}
            items={PRODUCE_ITEMS} cta="事例制作代行を相談する"
          />
          <Menu
            tag="すでにある事例を使う" name="事例リバイバルパック"
            lead="1本の事例を、3回使う。ホームページに載せたきりの事例を、営業が個別に送る、一斉に送る、見つけてもらう、の3つの場面で使える形に作り直します。新しい取材も撮影も要りません。"
            price="お見積り" unit="/ 事例1本"
            items={REVIVAL_ITEMS} cta="リバイバルパックを相談する"
          />
        </div>
      </Sec>

      {/* リバイバルパック：3つの場面 */}
      <Sec id="revival" title="リバイバルパック：1本の事例を、3回使う"
        lead="導入事例の多くは、ホームページに載せたところで役目を終えています。けれど事例は、待って読まれるだけの資料ではなく、こちらから客先に届けられる営業の道具です。お持ちの事例1本を、次の3つの場面で使える形に仕立て直します。">
        <ol className="flex flex-wrap gap-5">
          {SCENES.map(([verb, t, d], i) => (
            <li key={t} className="flex flex-[1_1_280px] flex-col gap-2 rounded-md border border-[#D9DEE8] p-6">
              <span className="text-[13px] font-bold" style={{ color: ORANGE }}>{i + 1}回目　{verb}</span>
              <h3 className="text-[18px] font-bold">{t}</h3>
              <p className="text-[15px] leading-[1.8] text-[#3D4A63]">{d}</p>
            </li>
          ))}
        </ol>
        <p className="text-[14px] text-[#4A5568]">
          用意していただくのは、公開済みの事例のURL1本だけです。導入先への取材も、撮影もありません。
        </p>
      </Sec>

      {/* 制作代行の進め方 */}
      <Sec title="事例制作代行の進め方" gray
        lead="会議はキックオフの1回だけです。それ以降はメールと原稿へのコメントで進めます。">
        <ol className="flex flex-wrap gap-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="flex flex-[1_1_180px] flex-col gap-1.5 border-t-[3px] pt-4" style={{ borderColor: NAVY }}>
              <span className="text-[13px] font-bold" style={{ color: ORANGE }}>STEP {i + 1}</span>
              <h3 className="text-[17px] font-bold">{t}</h3>
              <p className="text-[14px] leading-[1.8] text-[#3D4A63]">{d}</p>
            </li>
          ))}
        </ol>
      </Sec>

      {/* 担当範囲 */}
      <Sec title="事例制作代行の担当範囲">
        <div className="flex flex-wrap gap-6">
          <Scope title="こちらで行うこと" items={WE_DO} />
          <Scope title="御社にお願いすること" items={YOU_DO} note="訪問取材と撮影は行っていません。" />
        </div>
      </Sec>

      {/* 理由 */}
      <Sec title="事例マニアが作る理由" gray>
        <ul className="flex flex-wrap gap-8">
          {REASONS.map(([t, d]) => (
            <li key={t} className="flex flex-[1_1_280px] flex-col gap-2">
              <h3 className="text-[18px] font-bold">{t}</h3>
              <p className="text-[15px] leading-[1.8] text-[#3D4A63]">{d}</p>
            </li>
          ))}
        </ul>
      </Sec>

      {/* 申し込み */}
      <section id="apply" className="scroll-mt-20 text-white" style={{ background: NAVY }}>
        <div className="mx-auto flex max-w-[1080px] flex-col gap-6 px-6 py-20 sm:py-[88px]">
          <h2 className="text-[28px] leading-[1.4] font-black [text-wrap:balance] sm:text-[34px]">
            まずは、対象にしたい顧客を1社教えてください。
          </h2>
          <p className="max-w-[640px] text-[16px] leading-[1.9] text-[#E2E8F0]">
            制作代行なら、その顧客の事例をどの切り口で書くとよいか、同じ課題の他社事例と並べた企画案をお返しします。
            リバイバルパックなら、仕立て直したい事例のURLを「事例ページのURL」欄に入れてお送りください。
            通常2〜3営業日以内にご連絡します。
          </p>
          <div className="mt-2 rounded-md bg-white px-5 pb-8 text-ink sm:px-8">
            <ContactForm topic="produce" />
          </div>
        </div>
      </section>
    </div>
  );
}

/* ── 部品 ── */

function Sec({ id, title, lead, gray, children }: {
  id?: string; title: string; lead?: string; gray?: boolean; children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 ${gray ? "bg-[#F3F5F9]" : "bg-white"}`}>
      <div className="mx-auto flex max-w-[1080px] flex-col gap-8 px-6 py-16 sm:py-20">
        <div className="flex flex-col gap-3">
          <Mark />
          <h2 className="text-[26px] leading-[1.4] font-black sm:text-[30px]">{title}</h2>
          {lead && <p className="max-w-[760px] text-[15px] leading-[1.9] text-[#3D4A63]">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/* 見出しの上の印（両端の立った横線） */
function Mark() {
  return (
    <div aria-hidden="true" className="relative h-[10px] w-[72px] border-x-2" style={{ borderColor: ORANGE }}>
      <div className="absolute top-1 right-0 left-0 border-t-2" style={{ borderColor: ORANGE }} />
    </div>
  );
}

function Btn({ href, solid, children }: { href: string; solid?: boolean; children: React.ReactNode }) {
  return (
    <a href={href}
      className={`inline-flex min-h-[52px] items-center rounded px-7 text-[16px] font-bold no-underline transition hover:opacity-90 ${solid ? "text-white hover:text-white" : ""}`}
      style={solid ? { background: ORANGE } : undefined}>
      {children}
    </a>
  );
}

function Menu({ tag, name, lead, price, unit, items, cta, featured }: {
  tag: string; name: string; lead: string; price: string; unit: string;
  items: string[]; cta: string; featured?: boolean;
}) {
  return (
    <article
      className={`flex flex-[1_1_380px] flex-col gap-5 rounded-md bg-white p-7 sm:p-8 ${featured ? "border-2" : "border border-[#D9DEE8]"}`}
      style={featured ? { borderColor: NAVY } : undefined}>
      <p className="text-[13px] font-bold tracking-[0.08em]" style={{ color: ORANGE }}>{tag}</p>
      <h3 className="text-[26px] leading-[1.4] font-black">{name}</h3>
      <p className="text-[15px] leading-[1.8] text-[#3D4A63]">{lead}</p>
      <div className="flex items-baseline gap-2 border-y border-[#D9DEE8] py-4">
        <span className="text-[36px] leading-[1.2] font-black sm:text-[40px]">{price}</span>
        <span className="text-[15px] text-[#3D4A63]">{unit}</span>
      </div>
      <ul className="flex flex-col gap-2.5 text-[15px]">
        {items.map((t) => (
          <li key={t} className="relative pl-5">
            <span aria-hidden="true" className="absolute top-[11px] left-0 h-[2px] w-[10px]" style={{ background: ORANGE }} />
            {t}
          </li>
        ))}
      </ul>
      <a href="#apply"
        className={`mt-auto inline-flex min-h-[48px] items-center justify-center rounded px-6 text-[15px] font-bold no-underline transition ${featured ? "text-white hover:text-white hover:opacity-90" : "border-2 border-[#14213D] text-[#14213D] hover:bg-[#14213D] hover:text-white"}`}
        style={featured ? { background: ORANGE } : undefined}>
        {cta}
      </a>
    </article>
  );
}

function Scope({ title, items, note }: { title: string; items: string[]; note?: string }) {
  return (
    <div className="flex flex-[1_1_380px] flex-col gap-3.5 rounded-md border border-[#D9DEE8] bg-white p-7">
      <h3 className="text-[18px] font-bold">{title}</h3>
      <ul className="flex flex-col gap-2 text-[15px] leading-[1.8] text-[#3D4A63]">
        {items.map((t) => <li key={t}>・{t}</li>)}
      </ul>
      {note && <p className="border-t border-[#D9DEE8] pt-3 text-[14px] text-[#4A5568]">{note}</p>}
    </div>
  );
}

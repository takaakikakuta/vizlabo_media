import Link from "next/link";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "事例リバイバルパック",
  description:
    "作って終わりになっている導入事例を、営業が今日から使える形に作り変えます。お持ちの事例1本を、個別メール・メルマガ・事例セレクションの3つの場面で使える形に。新しい取材も撮影も要りません。",
};

const CONTACT = "#apply";

/* 3回使う＝3つの場面。順番は「個別に送る → 一斉に送る → 見つけてもらう」で固定。 */
const SCENES = [
  {
    no: "1",
    verb: "個別に送る",
    title: "営業が個別に送るメール",
    body: "商談のあと、提案の前、しばらく連絡が途絶えた相手へ。営業がそのまま貼って送れるメール文面を用意します。リンク先は、開くと御社の事例が最上段に出る専用URLです。",
  },
  {
    no: "2",
    verb: "一斉に送る",
    title: "リストに一斉に送るメルマガ",
    body: "お持ちの顧客・見込み客リストに向けて、HTMLメルマガの文面を3パターン用意します。切り口を変えて、同じ事例を3回届けられます。",
  },
  {
    no: "3",
    verb: "見つけてもらう",
    title: "課題から探す人に届く事例セレクション",
    body: "事例マニアの「事例セレクション」で、同じ課題の事例が並ぶ記事に御社の事例を掲載します。製品名ではなく、課題で探している人の目に触れます。",
  },
];

/* 納品物。価格・動画は未確定のため載せない（決まったらここに足す）。 */
const DELIVERABLES = [
  "営業メールに貼れる文面",
  "HTMLメルマガ文面 3パターン",
  "事例セレクションへの掲載",
  "御社の事例が最上段に表示される専用URL",
];

export default function RevivalPage() {
  return (
    <div>
      {/* 扉 */}
      <section className="border-b border-ink">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center">
          <p className="label flex items-center justify-center gap-2.5">
            <span className="h-px w-6 bg-ink" />事例リバイバルパック
          </p>
          <h1 className="font-display mt-6 text-[30px] leading-[1.45] text-ink sm:text-[42px] sm:leading-[1.4]">
            1本の事例を、3回使う。
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[14.5px] leading-[2] text-body">
            作って終わりになっている導入事例を、営業が今日から使える形に作り変えるパックです。
            <br className="hidden sm:inline" />
            新しい取材も撮影も要りません。
          </p>
          <Link href={CONTACT}
            className="mt-9 inline-block border border-ink bg-ink px-7 py-3 text-[14px] font-bold text-white no-underline transition hover:bg-white hover:text-ink">
            事例1本で相談する
          </Link>
        </div>
      </section>

      {/* 載せたきりの事例 */}
      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-display border-b border-ink pb-4 text-[22px] leading-[1.6] text-ink">
          その事例、ホームページに載せたところで<br className="hidden sm:inline" />止まっていませんか
        </h2>
        <div className="mt-6 space-y-5 text-[14px] leading-[2.05] text-body">
          <p>
            導入事例の多くは、ホームページに載せたところで役目を終えています。
            取材をして、原稿を整えて、お客様の確認をもらって、やっと公開した1本。
            それが、事例一覧のページで誰かが訪ねてくるのを待っています。
          </p>
          <p>
            けれど事例は、待って読まれるだけの資料ではありません。
            <b className="text-ink">こちらから客先に届けられる、営業の道具</b>です。
          </p>
        </div>

        {/* 待つ資料 → 当てに行く資料 */}
        <div className="mt-10 grid grid-cols-1 border-2 border-ink sm:grid-cols-[1fr_auto_1fr]">
          <div className="bg-soft px-6 py-6">
            <p className="label">いまの事例</p>
            <p className="font-display mt-3 text-[20px] text-muted">待つ資料</p>
            <p className="mt-3 text-[13px] leading-[1.9] text-body">
              事例一覧に載り、見つけてもらえるのを待っている。
            </p>
          </div>
          <div className="flex items-center justify-center border-y-2 border-ink px-4 py-3 text-[20px] text-ink sm:border-x-2 sm:border-y-0">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </div>
          <div className="px-6 py-6">
            <p className="label">リバイバル後</p>
            <p className="font-display mt-3 text-[20px] text-ink">当てに行く資料</p>
            <p className="mt-3 text-[13px] leading-[1.9] text-body">
              営業が、届けたい相手を選んで、こちらから届ける。
            </p>
          </div>
        </div>
      </section>

      {/* 3つの場面 */}
      <section className="border-y border-line bg-soft">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="font-display border-b border-ink pb-4 text-[22px] text-ink">
            3回使う、3つの場面
          </h2>
          <p className="mt-5 text-[13.5px] leading-[2] text-body">
            お持ちの事例1本を、次の3つの場面で使える形に仕立て直します。
          </p>
          <ol className="mt-6 border-t border-line">
            {SCENES.map((s) => (
              <li key={s.no} className="flex gap-5 border-b border-line2 py-6">
                <span className="num shrink-0 pt-0.5 text-[26px] leading-none text-ink">{s.no}</span>
                <div>
                  <p className="label">{s.verb}</p>
                  <div className="font-display mt-1.5 text-[17px] text-ink">{s.title}</div>
                  <p className="mt-2 text-[13.5px] leading-[1.95] text-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[12.5px] leading-[1.9] text-muted">
            事例セレクションの実際の記事は
            <Link href="/articles" className="mx-1 border-b border-line pb-0.5 text-ink no-underline hover:border-ink">
              こちら
            </Link>
            からご覧いただけます。
          </p>
        </div>
      </section>

      {/* お渡しするもの */}
      <section className="mx-auto max-w-3xl px-5 pt-16">
        <h2 className="font-display border-b border-ink pb-4 text-[22px] text-ink">お渡しするもの</h2>
        <ul className="mt-2 border-t border-line">
          {DELIVERABLES.map((t, i) => (
            <li key={t} className="flex gap-5 border-b border-line2 py-4">
              <span className="num shrink-0 pt-0.5 text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[14.5px] text-ink">{t}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[12.5px] leading-[1.9] text-muted">対象は、すでに公開している事例1本です。</p>
      </section>

      {/* 頼みやすさ */}
      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-display border-b border-ink pb-4 text-[22px] text-ink">
          新しく作らない。今あるものだけで始める
        </h2>
        <div className="mt-2 border-t border-line">
          {[
            ["取材は要りません", "導入先にもう一度時間をもらう必要はありません。公開済みの事例に書かれていることだけで仕立て直します。"],
            ["撮影も要りません", "写真を新しく撮る必要はありません。訪問も撮影も行いません。"],
            ["用意するのは事例1本", "ホームページに載っている事例のURLを1本お送りいただければ始められます。"],
          ].map(([t, d], i) => (
            <div key={t} className="flex gap-5 border-b border-line2 py-5">
              <span className="num shrink-0 pt-1 text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <div className="font-display text-[16.5px] text-ink">{t}</div>
                <p className="mt-2 text-[13.5px] leading-[1.95] text-body">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 事例マニアが手がける理由 */}
      <section className="border-t border-line bg-soft">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="font-display border-b border-ink pb-4 text-[22px] text-ink">事例マニアが手がける理由</h2>
          <div className="mt-2 border-t border-line">
            {[
              ["他社の事例と並べて切り口を決める", "約5,000件の事例データベースから同じ課題・同じ業界の事例を引き、御社の事例のどこを立てると届くかを先に決めます。"],
              ["買う側の目線で書く", "BtoB営業を15年続けてきた担当者が、検討中の相手が確かめたがる点から文面を組み立てます。"],
              ["置き場所を持っている", "課題ごとに事例が並ぶ「事例セレクション」を運営しているので、事例を見つけてもらう場所まで用意できます。"],
            ].map(([t, d], i) => (
              <div key={t} className="flex gap-5 border-b border-line2 py-5">
                <span className="num shrink-0 pt-1 text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="font-display text-[16.5px] text-ink">{t}</div>
                  <p className="mt-2 text-[13.5px] leading-[1.95] text-body">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* こんな会社に */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="font-display border-b border-ink pb-4 text-[22px] text-ink">こんな会社に向いています</h2>
          <ul className="mt-6 space-y-3 text-[14px] leading-[1.95] text-body">
            {[
              "導入事例はあるが、ホームページに載せたきりになっている",
              "作った事例を、営業が商談やメールで送っていない",
              "新しく事例を作る余裕はないが、今ある事例はもっと活かしたい",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-[11px] h-px w-3 shrink-0 bg-ink" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[13px] leading-[1.95] text-muted">
            事例を新しく作りたい場合は、
            <Link href="/produce" className="border-b border-line pb-0.5 text-ink no-underline hover:border-ink">
              事例制作代行
            </Link>
            をご覧ください。
          </p>
        </div>
      </section>

      {/* 申し込み */}
      <section id="apply" className="scroll-mt-20 border-t border-ink bg-soft">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="font-display text-[24px] leading-[1.5] text-ink">事例リバイバルパックの相談・お申し込み</h2>
          <p className="mt-4 max-w-xl text-[13.5px] leading-[2] text-body">
            仕立て直したい事例のURLを「事例ページのURL」欄に入れてお送りください。
            内容を確認のうえ、通常2〜3営業日以内にご連絡します。
          </p>
          <div className="mt-8">
            <ContactForm topic="revival" />
          </div>
        </div>
      </section>
    </div>
  );
}

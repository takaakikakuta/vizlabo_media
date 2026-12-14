import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { INDUSTRIES, INDUSTRY_MAP } from "../../../lib/taxonomy";
import { casesByIndustry } from "../../../lib/cases";
import { CappedCaseGrid, ListHead } from "../../../components/CaseGrid";

/* ビルド出力の肥大化対策（Amplifyの220MB制限）:
   事前生成をやめ、初回アクセス時に生成してキャッシュするオンデマンドISRにする。
   一度生成したページは次のデプロイまで保持する（毎日の再生成はSSR費用になるだけなので、2026-10 に 24時間→無期限へ変更）。 */
export const revalidate = false; // 次のデプロイまでキャッシュ（データはデプロイでしか変わらない）
export const dynamicParams = true;

export function generateStaticParams() {
  return []; // ビルド時は生成しない（オンデマンドで生成）
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = INDUSTRY_MAP[slug];
  if (!t) return {};
  return {
    title: `${t.label}の導入事例`,
    description: `${t.label}の課題解決・導入事例をまとめています。成果の数字つきで、近い業種の実例を探せます。`,
    alternates: { canonical: `/industry/${slug}` },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = INDUSTRY_MAP[slug];
  if (!t) notFound();
  const cases = casesByIndustry(slug);
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <ListHead eyebrow="業種から探す" title={`${t.label}の導入事例`}
        sub={`${t.label}での課題解決の実例。自社と近い業種の事例から、何でどう解決したかを探せます。`}
        count={cases.length} />
      <CappedCaseGrid cases={cases} moreHref={`/cases?ind=${slug}&p=2`} />
    </div>
  );
}

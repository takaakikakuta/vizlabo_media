import { defineBackend } from "@aws-amplify/backend";
import { RemovalPolicy, CfnOutput, Duration } from "aws-cdk-lib";
import { AttributeType, BillingMode, Table } from "aws-cdk-lib/aws-dynamodb";
import { Rule, Schedule } from "aws-cdk-lib/aws-events";
import { LambdaFunction } from "aws-cdk-lib/aws-events-targets";
import { ManagedPolicy, PolicyStatement, User } from "aws-cdk-lib/aws-iam";
import { Code, Function as LambdaFn, Runtime } from "aws-cdk-lib/aws-lambda";

/* Amplify Gen2 バックエンド定義。
   フォーム送信は lib/notify.ts（メール）、事例データは data/*.json のまま。
   DB は事例ページの閲覧数（lib/views.ts）だけ。 */
const backend = defineBackend({});

/* 事例ページの閲覧数（日別 × 事例）。
   - PK day = JST の日付 "YYYY-MM-DD"、SK caseId、属性 views(数値) / vendor(掲載ベンダー名)
   - 管理画面（/admin/views）は日付ごとに Query して集計する
   - テーブル名はブランチごとに固定（next.config.ts が同じ規則で VIEWS_TABLE を焼き込む）
   - SSR からは Bedrock と同じ IAM ユーザー（APP_AWS_*）で読み書きする。
     そのユーザーに下の管理ポリシーをアタッチすること（VIEWS_IAM_USER を設定すれば自動でアタッチ）
   - 計測データなので、スタックを消してもテーブルは残す */
const branch = process.env.AWS_BRANCH || "sandbox";
const stack = backend.createStack("caseViews");

const table = new Table(stack, "CaseViews", {
  tableName: `jirei-mania-views-${branch}`,
  partitionKey: { name: "day", type: AttributeType.STRING },
  sortKey: { name: "caseId", type: AttributeType.STRING },
  billingMode: BillingMode.PAY_PER_REQUEST,
  removalPolicy: RemovalPolicy.RETAIN,
});

/* ベンダー会員（lib/accounts.ts）。登録者・ログインコード・招待・申し込み・契約を pk 1本で持つ。
   ログインコードは ttl で自動削除。会員情報なのでスタックを消しても残す */
const accounts = new Table(stack, "VendorAccounts", {
  tableName: `jirei-mania-accounts-${branch}`,
  partitionKey: { name: "pk", type: AttributeType.STRING },
  billingMode: BillingMode.PAY_PER_REQUEST,
  timeToLiveAttribute: "ttl",
  removalPolicy: RemovalPolicy.RETAIN,
});

/* 事例プランナーで作ったプラン（lib/plannerStore.ts）。pk は推測できないランダムなID。
   始めた日から30日で失効し、ttl で DynamoDB が自動削除する（利用者にもそう案内している）。
   一時的なデータなので、スタックを消すときはテーブルごと消す */
const plans = new Table(stack, "PlannerPlans", {
  tableName: `jirei-mania-plans-${branch}`,
  partitionKey: { name: "pk", type: AttributeType.STRING },
  billingMode: BillingMode.PAY_PER_REQUEST,
  timeToLiveAttribute: "ttl",
  removalPolicy: RemovalPolicy.DESTROY,
});

/* 流入元（lib/sources.ts）。UTM つきで来た訪問と、そこからのメルマガ登録を「日 × 流入元 × 着地ページ」で数える。
   - PK day = JST の日付、SK src = "utm_source|utm_medium|utm_campaign|パス"、属性 visits / signups（数値）
   - 運営画面（/admin/sources）は日付ごとに Query して集計する
   - 計測データなので、スタックを消してもテーブルは残す */
const sources = new Table(stack, "TrafficSources", {
  tableName: `jirei-mania-sources-${branch}`,
  partitionKey: { name: "day", type: AttributeType.STRING },
  sortKey: { name: "src", type: AttributeType.STRING },
  billingMode: BillingMode.PAY_PER_REQUEST,
  removalPolicy: RemovalPolicy.RETAIN,
});

/* 事例セレクション・用語記事の「枠」の計測（lib/slots.ts）。広告枠の販売根拠（月間PV・枠位置別の遷移率）を貯める。
   - PK day = JST の日付、SK k = "slot|記事slug|枠位置|事例ID"（表示・遷移・事例ページへ・元記事へ・経由、vendor）
     または "ref|記事slug|流入元"（流入元別の閲覧 pv）。個人を特定する値は持たない
   - 運営画面（/admin/slots）と CSV は日付ごとに Query して集計する
   - 計測データなので、スタックを消してもテーブルは残す */
const slots = new Table(stack, "ArticleSlots", {
  tableName: `jirei-mania-slots-${branch}`,
  partitionKey: { name: "day", type: AttributeType.STRING },
  sortKey: { name: "k", type: AttributeType.STRING },
  billingMode: BillingMode.PAY_PER_REQUEST,
  removalPolicy: RemovalPolicy.RETAIN,
});

const policy = new ManagedPolicy(stack, "CaseViewsAccess", {
  managedPolicyName: `jirei-mania-views-${branch}-rw`,
  // 説明文は変えない（IAM の管理ポリシーは説明を変えると作り直しになり、固定名のため失敗する）。会員テーブルの権限もここに足している
  description: "事例マニアの閲覧数テーブルの読み書き（SSR 用 IAM ユーザーにアタッチする）",
  statements: [
    new PolicyStatement({
      actions: ["dynamodb:UpdateItem", "dynamodb:Query"],
      resources: [table.tableArn],
    }),
    new PolicyStatement({
      actions: ["dynamodb:GetItem", "dynamodb:PutItem", "dynamodb:DeleteItem", "dynamodb:Scan"],
      resources: [accounts.tableArn],
    }),
    new PolicyStatement({
      actions: ["dynamodb:GetItem", "dynamodb:PutItem"],
      resources: [plans.tableArn],
    }),
    new PolicyStatement({
      actions: ["dynamodb:UpdateItem", "dynamodb:Query"],
      resources: [sources.tableArn],
    }),
    new PolicyStatement({
      actions: ["dynamodb:UpdateItem", "dynamodb:Query"],
      resources: [slots.tableArn],
    }),
  ],
});

const iamUser = process.env.VIEWS_IAM_USER;
if (iamUser) policy.attachToUser(User.fromUserName(stack, "SsrUser", iamUser));

/* 前日のまとめメール（lib/dailyReport.ts）。毎朝6時（JST）に本番サイトの POST /api/daily-report を叩く小さな Lambda と、
   その時刻の EventBridge ルール。集計と送信はサイト側（SSR）がやるので、Lambda は URL を1回呼ぶだけ。
   - 本番ブランチ（main）だけに作る。他のブランチの環境から毎朝メールが飛ばないようにするため
   - 認証トークンは掲載通知 API と同じ NOTIFY_API_TOKEN（Amplify コンソールの環境変数。未設定なら作らない）。
     Lambda の環境変数に入るので CloudFormation 上は平文になる。運営専用 API を叩くだけのトークンなので許容している
   - 6時に SSR のコールドスタートが重なることがあるので、タイムアウトは長めにし、失敗時は EventBridge が1回だけやり直す */
const reportToken = process.env.NOTIFY_API_TOKEN;
if (branch === "main" && reportToken) {
  const reporter = new LambdaFn(stack, "DailyReport", {
    functionName: `jirei-mania-daily-report-${branch}`,
    runtime: Runtime.NODEJS_22_X,
    handler: "index.handler",
    timeout: Duration.seconds(90),
    memorySize: 128,
    environment: { REPORT_URL: "https://vizlabo.com/api/daily-report", REPORT_TOKEN: reportToken },
    code: Code.fromInline(`
exports.handler = async () => {
  const res = await fetch(process.env.REPORT_URL, {
    method: "POST",
    headers: { authorization: "Bearer " + process.env.REPORT_TOKEN, "content-type": "application/json" },
    body: "{}",
  });
  const text = await res.text();
  if (!res.ok) throw new Error("daily-report " + res.status + ": " + text.slice(0, 500));
  console.log(text.slice(0, 500));
  return text.slice(0, 500);
};
`),
  });
  new Rule(stack, "DailyReportSchedule", {
    ruleName: `jirei-mania-daily-report-${branch}`,
    description: "事例マニア 前日のまとめメール（毎朝6:00 JST = 21:00 UTC）",
    schedule: Schedule.cron({ minute: "0", hour: "21" }),
    targets: [new LambdaFunction(reporter, { retryAttempts: 1, maxEventAge: Duration.minutes(30) })],
  });
  new CfnOutput(stack, "DailyReportFunctionName", { value: reporter.functionName });
}

/* 毎日の再ビルド。公開日を迎えた記事・記念日ページを一覧とトップに並べるため、日本時間 0:05 に本番ブランチのビルドを起こす。
   - 一覧とトップは revalidate=3600 の ISR だが、Amplify 上では作り直されず、最後のビルド時点の並びのまま止まる
   - 以前は GitHub Actions の定時実行（.github/workflows/daily-redeploy.yml）で空コミットを push していたが、
     GitHub の定時実行は半日以上遅れることがあり（2026-12-15・16 は 0:05 の予定が昼〜夜まで走らなかった）、当日朝に出なかった。
     EventBridge は時刻どおりに動くので、こちらを主にして、GitHub 側は遅れて走ったときの予備に回した
   - Amplify の StartJob（RELEASE）で main の最新コミットをそのままビルドし直す。空コミットは作らない
   - 記念日ページは毎日あるので、公開物の有無は見ずに毎日ビルドする（費用は1日1回分） */
const appId = process.env.AWS_APP_ID;
if (branch === "main" && appId) {
  const rebuilder = new LambdaFn(stack, "DailyRebuild", {
    functionName: `jirei-mania-daily-rebuild-${branch}`,
    runtime: Runtime.NODEJS_22_X,
    handler: "index.handler",
    timeout: Duration.seconds(30),
    memorySize: 128,
    environment: { APP_ID: appId, BRANCH: branch },
    code: Code.fromInline(`
const { AmplifyClient, StartJobCommand } = require("@aws-sdk/client-amplify");
exports.handler = async () => {
  const res = await new AmplifyClient({}).send(new StartJobCommand({
    appId: process.env.APP_ID,
    branchName: process.env.BRANCH,
    jobType: "RELEASE",
    jobReason: "毎日の再ビルド（公開日を迎えた記事・記念日ページを一覧・トップに反映）",
  }));
  console.log("started job", res.jobSummary && res.jobSummary.jobId);
  return res.jobSummary && res.jobSummary.jobId;
};
`),
  });
  rebuilder.addToRolePolicy(new PolicyStatement({
    actions: ["amplify:StartJob"],
    resources: [stack.formatArn({ service: "amplify", resource: "apps", resourceName: `${appId}/branches/${branch}/jobs/*` })],
  }));
  new Rule(stack, "DailyRebuildSchedule", {
    ruleName: `jirei-mania-daily-rebuild-${branch}`,
    description: "事例マニア 毎日の再ビルド（0:05 JST = 15:05 UTC）",
    schedule: Schedule.cron({ minute: "5", hour: "15" }),
    targets: [new LambdaFunction(rebuilder, { retryAttempts: 2, maxEventAge: Duration.minutes(30) })],
  });
  new CfnOutput(stack, "DailyRebuildFunctionName", { value: rebuilder.functionName });
}

new CfnOutput(stack, "CaseViewsTableName", { value: table.tableName });
new CfnOutput(stack, "VendorAccountsTableName", { value: accounts.tableName });
new CfnOutput(stack, "PlannerPlansTableName", { value: plans.tableName });
new CfnOutput(stack, "TrafficSourcesTableName", { value: sources.tableName });
new CfnOutput(stack, "ArticleSlotsTableName", { value: slots.tableName });
new CfnOutput(stack, "CaseViewsPolicyArn", { value: policy.managedPolicyArn });

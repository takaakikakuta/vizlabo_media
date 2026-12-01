#!/usr/bin/env bash
# Amplify のビルド（amplify.yml の backend フェーズ）から呼ぶ。
# バックエンドの定義が前回デプロイ時から変わっていなければ ampx pipeline-deploy（CDK のデプロイ、数分かかる）を飛ばす。
#
# 「変わったか」は次の指紋で判定する:
#   - amplify/ 配下の全ファイル
#   - package-lock.json（aws-cdk-lib などのバージョン）
#   - amplify/backend.ts が読む環境変数（AWS_BRANCH / VIEWS_IAM_USER / NOTIFY_API_TOKEN。値はハッシュにするだけで出力しない）
# 前回の指紋は Amplify のビルドキャッシュ（.backend-deploy/）に置く。キャッシュが無い・壊れているときはデプロイする側に倒す。
# 必ずデプロイしたいときは、Amplify コンソールの環境変数 FORCE_BACKEND_DEPLOY=1 を付けて再ビルドする。
set -euo pipefail

state_dir=".backend-deploy"
state_file="$state_dir/fingerprint"

fingerprint=$(
  {
    find amplify -type f -not -path "*/node_modules/*" -print0 | sort -z | xargs -0 sha256sum
    sha256sum package-lock.json
    printf 'AWS_BRANCH=%s\n' "${AWS_BRANCH:-}"
    printf 'VIEWS_IAM_USER=%s\n' "${VIEWS_IAM_USER:-}"
    printf 'NOTIFY_API_TOKEN=%s\n' "${NOTIFY_API_TOKEN:-}"
  } | sha256sum | cut -d' ' -f1
)

previous=""
[ -f "$state_file" ] && previous=$(cat "$state_file")

if [ "${FORCE_BACKEND_DEPLOY:-}" != "1" ] && [ -n "$previous" ] && [ "$previous" = "$fingerprint" ]; then
  echo "[backend] amplify/ に変更がないため pipeline-deploy をスキップ（fingerprint ${fingerprint:0:12}）"
  exit 0
fi

echo "[backend] pipeline-deploy を実行（前回 ${previous:0:12} → 今回 ${fingerprint:0:12}）"
npx ampx pipeline-deploy --branch "$AWS_BRANCH" --app-id "$AWS_APP_ID"

# デプロイが成功したときだけ指紋を残す（失敗したら次のビルドでまたデプロイする）
mkdir -p "$state_dir"
echo "$fingerprint" > "$state_file"

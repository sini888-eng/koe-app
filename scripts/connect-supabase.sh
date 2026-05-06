#!/bin/bash
# Supabase DBをVercelに接続してマイグレーション実行
# 使い方: DATABASE_URL="postgresql://..." bash scripts/connect-supabase.sh

set -e
cd "$(dirname "$0")/.."

if [ -z "$DATABASE_URL" ]; then
  echo "❌ DATABASE_URL が未設定です"
  echo ""
  echo "使い方:"
  echo '  DATABASE_URL="postgresql://postgres:PASSWORD@db.xxxx.supabase.co:5432/postgres?sslmode=require" bash scripts/connect-supabase.sh'
  exit 1
fi

echo ">>> DATABASE_URL を .env.local に書き込み中..."
if [ -f .env.local ]; then
  # 既存の行を置換
  sed -i.bak "s|^DATABASE_URL=.*|DATABASE_URL=\"${DATABASE_URL}\"|" .env.local
else
  echo "DATABASE_URL=\"${DATABASE_URL}\"" >> .env.local
fi

echo ">>> Vercel環境変数を更新中..."
echo "${DATABASE_URL}" | vercel env rm DATABASE_URL production --yes 2>/dev/null || true
echo "${DATABASE_URL}" | vercel env add DATABASE_URL production

echo ">>> prisma migrate deploy を実行中..."
npx prisma migrate deploy

echo ""
echo "✅ Supabase接続完了！"
echo "次: Vercel 本番をリデプロイしてください:"
echo "  vercel --prod"

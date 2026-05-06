#!/bin/bash
# Koe — 環境変数セットアップスクリプト
# 使い方: bash scripts/setup-env.sh
# 各サービスでキーを取得してから実行してください

set -e
cd "$(dirname "$0")/.."

echo ""
echo "=== Koe 環境変数セットアップ ==="
echo ""

# ── Supabase ────────────────────────────────────────────
echo "【1/3】Supabase PostgreSQL"
echo "  supabase.com → New project → Settings → Database → Connection string (URI)"
echo "  例: postgresql://postgres:PASSWORD@db.xxxx.supabase.co:5432/postgres"
echo ""
read -rp "DATABASE_URL を入力: " DATABASE_URL

# ── Resend ──────────────────────────────────────────────
echo ""
echo "【2/3】Resend（メール送信）"
echo "  resend.com → API Keys → Create API Key"
echo ""
read -rp "Resend API Key (re_xxx): " RESEND_KEY
read -rp "送信元メールアドレス (例: no-reply@yourdomain.com): " EMAIL_FROM

# ── Stripe ──────────────────────────────────────────────
echo ""
echo "【3/3】Stripe"
echo "  dashboard.stripe.com/test/apikeys → Secret key & Publishable key"
echo "  Products → 「スターター ¥980/月」と「プロ ¥3,980/月」を作成 → Price ID"
echo ""
read -rp "Stripe Secret Key (sk_test_xxx): " STRIPE_SECRET
read -rp "Stripe Publishable Key (pk_test_xxx): " STRIPE_PK
read -rp "スターター Price ID (price_xxx): " PRICE_STARTER
read -rp "プロ Price ID (price_xxx): " PRICE_PRO

echo ""
echo ">>> .env.local を更新中..."

cat > .env.local <<EOF
DATABASE_URL="${DATABASE_URL}"
NEXTAUTH_URL="http://localhost:3001"
NEXTAUTH_SECRET="$(openssl rand -base64 32)"
EMAIL_SERVER_HOST="smtp.resend.com"
EMAIL_SERVER_PORT="465"
EMAIL_SERVER_USER="resend"
EMAIL_SERVER_PASSWORD="${RESEND_KEY}"
EMAIL_FROM="${EMAIL_FROM}"
STRIPE_SECRET_KEY="${STRIPE_SECRET}"
STRIPE_WEBHOOK_SECRET="whsec_placeholder"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="${STRIPE_PK}"
STRIPE_PRICE_STARTER="${PRICE_STARTER}"
STRIPE_PRICE_PRO="${PRICE_PRO}"
NEXT_PUBLIC_APP_URL="http://localhost:3001"
EOF

echo ">>> .env.local 更新完了"
echo ""
echo ">>> Vercel 環境変数を更新中..."

echo "${DATABASE_URL}" | vercel env add DATABASE_URL production --force --yes 2>/dev/null || \
  printf '%s' "${DATABASE_URL}" | vercel env rm DATABASE_URL production --yes 2>/dev/null; echo "${DATABASE_URL}" | vercel env add DATABASE_URL production

echo "${RESEND_KEY}" | vercel env add EMAIL_SERVER_PASSWORD production --force
echo "${EMAIL_FROM}" | vercel env add EMAIL_FROM production --force
echo "${STRIPE_SECRET}" | vercel env add STRIPE_SECRET_KEY production --force
echo "${STRIPE_PK}" | vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY production --force
echo "${PRICE_STARTER}" | vercel env add STRIPE_PRICE_STARTER production --force
echo "${PRICE_PRO}" | vercel env add STRIPE_PRICE_PRO production --force

echo ""
echo ">>> マイグレーション実行中..."
npx prisma migrate deploy

echo ""
echo "=============================="
echo "✅ セットアップ完了！"
echo ""
echo "次のステップ:"
echo "  1. npm run dev  → localhost:3001 で動作確認"
echo "  2. vercel --prod → 本番デプロイ（Vercel側でリトライ）"
echo "=============================="

import Link from "next/link";
import { Star, Code2, Zap, Shield } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "田中 優子",
    role: "ライフコーチ",
    content: "以前はGoogleフォームでお客様の声を集めてスクショを貼っていましたが、Koeに変えてから5分でサイトに埋め込めるように。お客様からの反応も上々です。",
    rating: 5,
  },
  {
    name: "鈴木 健太",
    role: "税理士",
    content: "士業サイトに口コミを自然に表示できるツールを探していました。Koeは日本語UIで操作も直感的。承認機能もあるので安心して使えます。",
    rating: 5,
  },
  {
    name: "山本 美咲",
    role: "ヘアサロン経営者",
    content: "QRコードからお客様に直接フォームを送れるのが便利。施術後にその場でスマホで回答してもらえます。1ヶ月で20件の口コミが集まりました。",
    rating: 5,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* ナビゲーション */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm">声</span>
            <span className="font-bold text-gray-900 text-lg">Koe</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">料金</Link>
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-700">
              ログイン
            </Link>
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              無料で始める
            </Link>
          </div>
        </div>
      </header>

      {/* ヒーロー */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium mb-6">
          🇯🇵 日本初・国産テスティモニアルSaaS
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          お客様の声を集めて、
          <br />
          <span className="text-indigo-600">5分でサイトに埋め込む</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
          URLを送るだけで口コミを収集。承認したものだけをiframeで自社サイトに自動表示。
          <br />
          コーチ・士業・サロン・フリーランスに特化した日本語SaaS。
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/login"
            className="px-8 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            無料で始める（クレカ不要）
          </Link>
          <Link
            href="#how"
            className="px-8 py-3.5 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
          >
            使い方を見る →
          </Link>
        </div>
        <p className="text-xs text-gray-400 mt-4">
          無料プランで口コミ10件まで。クレジットカード不要。
        </p>
      </section>

      {/* 使い方 */}
      <section id="how" className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            たった3ステップで完成
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                icon: "📋",
                title: "フォームを作成",
                desc: "ブランドカラーやロゴを設定して、収集フォームURLを発行します。",
              },
              {
                step: "2",
                icon: "📩",
                title: "お客様に送る",
                desc: "LINE・メール・QRコードでURLを共有。ログイン不要で回答できます。",
              },
              {
                step: "3",
                icon: "🎨",
                title: "サイトに埋め込む",
                desc: "承認した口コミがiframeでリアルタイム反映。コピペ1行で設置完了。",
              },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="text-3xl mb-4">{item.icon}</div>
                <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold mb-2">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 特徴 */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Googleフォーム+手作りより、圧倒的に楽
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: <Zap className="w-5 h-5 text-indigo-600" />,
              title: "承認フロー",
              desc: "投稿された口コミを確認してから公開。ネガティブな声を非表示にできます。",
            },
            {
              icon: <Code2 className="w-5 h-5 text-indigo-600" />,
              title: "コピペ1行で埋め込み",
              desc: "WordPress・STUDIO・Wix・Squarespace・自作サイト全対応。iframeを貼るだけ。",
            },
            {
              icon: <Star className="w-5 h-5 text-indigo-600" />,
              title: "星評価＋カスタムデザイン",
              desc: "1〜5の星評価、ライト/ダークテーマ、アクセントカラーを自由に設定。",
            },
            {
              icon: <Shield className="w-5 h-5 text-indigo-600" />,
              title: "完全日本語UI",
              desc: "フォームも管理画面も日本語。お客様が迷わず回答できます。",
            },
          ].map((f) => (
            <div key={f.title} className="flex gap-4 p-5 rounded-xl border border-gray-100 hover:border-indigo-200 transition-colors">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                {f.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* デモ口コミ */}
      <section className="bg-gradient-to-br from-indigo-50 to-purple-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            こんな口コミページが作れます
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${s <= t.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 料金 */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          シンプルな料金プラン
        </h2>
        <p className="text-center text-gray-500 mb-12 text-sm">
          まず無料で試して、必要になったらアップグレード
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "フリー",
              price: "¥0",
              period: "永久無料",
              features: ["口コミ10件まで", "収集フォーム1個", "ウィジェット1個", "Koeブランディングあり"],
              cta: "無料で始める",
              highlight: false,
            },
            {
              name: "スターター",
              price: "¥980",
              period: "/月",
              features: ["口コミ100件", "収集フォーム3個", "ウィジェット5個", "ブランディング非表示"],
              cta: "7日間無料トライアル",
              highlight: true,
            },
            {
              name: "プロ",
              price: "¥3,980",
              period: "/月",
              features: ["口コミ無制限", "フォーム・ウィジェット無制限", "写真アップロード", "優先サポート"],
              cta: "7日間無料トライアル",
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 border ${
                plan.highlight
                  ? "border-indigo-500 shadow-lg shadow-indigo-100 relative"
                  : "border-gray-200"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-full">
                  人気
                </span>
              )}
              <p className="font-bold text-gray-900 mb-1">{plan.name}</p>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-extrabold text-gray-900">{plan.price}</span>
                <span className="text-sm text-gray-400">{plan.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-green-500">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className={`block w-full text-center py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  plan.highlight
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            今すぐ無料で始めよう
          </h2>
          <p className="text-indigo-100 mb-8 text-sm">
            クレジットカード不要。1分で登録完了。
          </p>
          <Link
            href="/login"
            className="inline-flex items-center px-8 py-3.5 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
          >
            無料でアカウント作成 →
          </Link>
        </div>
      </section>

      {/* フッター */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-indigo-600 text-white font-bold text-xs">声</span>
            <span className="text-sm font-semibold text-gray-900">Koe</span>
          </div>
          <div className="flex gap-6 text-xs text-gray-400">
            <Link href="/privacy" className="hover:text-gray-600">プライバシーポリシー</Link>
            <Link href="/terms" className="hover:text-gray-600">利用規約</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const PLANS = [
  {
    key: "starter",
    name: "スターター",
    price: "¥980",
    period: "/月",
    features: [
      "口コミ 100件",
      "収集フォーム 3個",
      "ウィジェット 5個",
      "ブランディング非表示",
      "7日間無料トライアル",
    ],
    highlight: true,
  },
  {
    key: "pro",
    name: "プロ",
    price: "¥3,980",
    period: "/月",
    features: [
      "口コミ 無制限",
      "フォーム・ウィジェット 無制限",
      "写真アップロード",
      "優先サポート",
      "7日間無料トライアル",
    ],
    highlight: false,
  },
];

export default function UpgradePage() {
  const [loading, setLoading] = useState<string | null>(null);

  const checkout = async (planKey: string) => {
    setLoading(planKey);
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planKey }),
    });
    if (res.ok) {
      const { url } = await res.json();
      window.location.href = url;
    } else {
      alert("エラーが発生しました。再度お試しください。");
      setLoading(null);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">プランをアップグレード</h1>
      <p className="text-gray-500 text-sm mb-8">7日間は無料でお試しいただけます</p>

      <div className="grid md:grid-cols-2 gap-5 max-w-2xl">
        {PLANS.map((plan) => (
          <div
            key={plan.key}
            className={`rounded-2xl border p-6 ${
              plan.highlight
                ? "border-indigo-500 shadow-lg shadow-indigo-100"
                : "border-gray-200"
            }`}
          >
            {plan.highlight && (
              <span className="inline-flex px-2.5 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full mb-3">
                人気
              </span>
            )}
            <p className="font-bold text-gray-900 text-lg">{plan.name}</p>
            <div className="flex items-baseline gap-1 my-3">
              <span className="text-3xl font-extrabold text-gray-900">{plan.price}</span>
              <span className="text-sm text-gray-400">{plan.period}</span>
            </div>
            <ul className="space-y-2 mb-6">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => checkout(plan.key)}
              disabled={loading === plan.key}
              className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60 ${
                plan.highlight
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {loading === plan.key ? "処理中..." : "7日間無料で試す"}
            </button>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-400 mt-6">
        ※ トライアル終了後に自動で課金が始まります。いつでもキャンセル可能です。
      </p>
    </div>
  );
}

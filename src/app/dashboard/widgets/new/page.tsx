"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function NewWidgetPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [layout, setLayout] = useState("grid");
  const [theme, setTheme] = useState("light");
  const [accentColor, setAccentColor] = useState("#6366f1");
  const [maxCount, setMaxCount] = useState(6);
  const [showRating, setShowRating] = useState(true);
  const [showAvatar, setShowAvatar] = useState(true);
  const [showDate, setShowDate] = useState(false);
  const [borderRadius, setBorderRadius] = useState(12);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) { setError("ウィジェット名を入力してください"); return; }
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/widgets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, layout, theme, accentColor, maxCount, showRating, showAvatar, showDate, borderRadius }),
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error); }
      const widget = await res.json();
      router.push(`/dashboard/widgets/${widget.id}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "保存に失敗しました");
      setSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-xl">
      <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ChevronLeft className="w-4 h-4" /> 戻る
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">ウィジェットを作成</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
          <h2 className="font-semibold text-gray-800">基本設定</h2>

          <Field label="ウィジェット名" required>
            <input value={name} onChange={(e) => setName(e.target.value)}
              placeholder="例: トップページ用 Wall of Love"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" />
          </Field>

          <Field label="レイアウト">
            <div className="grid grid-cols-2 gap-2">
              {[
                { val: "grid", label: "グリッド", desc: "2〜3列" },
                { val: "list", label: "リスト", desc: "1列" },
              ].map((l) => (
                <button key={l.val} type="button" onClick={() => setLayout(l.val)}
                  className={`p-3 rounded-xl border text-left transition-colors ${layout === l.val ? "border-indigo-500 bg-indigo-50" : "border-gray-200 hover:border-gray-300"}`}>
                  <p className="font-medium text-sm text-gray-900">{l.label}</p>
                  <p className="text-xs text-gray-400">{l.desc}</p>
                </button>
              ))}
            </div>
          </Field>

          <Field label="テーマ">
            <div className="flex gap-2">
              {["light", "dark"].map((t) => (
                <button key={t} type="button" onClick={() => setTheme(t)}
                  className={`flex-1 py-2 rounded-xl border text-sm font-medium transition-colors ${theme === t ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                  {t === "light" ? "ライト" : "ダーク"}
                </button>
              ))}
            </div>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="アクセントカラー">
              <div className="flex items-center gap-2">
                <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)}
                  className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5" />
                <input value={accentColor} onChange={(e) => setAccentColor(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm font-mono outline-none focus:border-indigo-400" />
              </div>
            </Field>
            <Field label="最大表示件数">
              <input type="number" min={1} max={50} value={maxCount} onChange={(e) => setMaxCount(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-indigo-400" />
            </Field>
          </div>

          <Field label="角丸（px）">
            <input type="range" min={0} max={24} value={borderRadius} onChange={(e) => setBorderRadius(Number(e.target.value))}
              className="w-full" />
            <p className="text-xs text-gray-400 mt-1">{borderRadius}px</p>
          </Field>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-3">
          <h2 className="font-semibold text-gray-800">表示オプション</h2>
          {[
            { state: showRating, set: setShowRating, label: "星評価を表示" },
            { state: showAvatar, set: setShowAvatar, label: "アバター（名前の頭文字）を表示" },
            { state: showDate, set: setShowDate, label: "投稿日を表示" },
          ].map(({ state, set, label }) => (
            <label key={label} className="flex items-center gap-3 cursor-pointer">
              <div onClick={() => set(!state)}
                className={`relative w-10 h-5 rounded-full transition-colors ${state ? "bg-indigo-600" : "bg-gray-200"}`}>
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${state ? "translate-x-5" : "translate-x-0.5"}`} />
              </div>
              <span className="text-sm text-gray-700">{label}</span>
            </label>
          ))}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button type="submit" disabled={saving}
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-60 transition-colors">
          {saving ? "作成中..." : "ウィジェットを作成"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Copy, Check, Eye } from "lucide-react";
import Link from "next/link";

interface Widget {
  id: string;
  name: string;
  layout: string;
  theme: string;
  accentColor: string;
  testimonials: { testimonialId: string; testimonial: { id: string; authorName: string; status: string } | null }[];
}

interface Testimonial {
  id: string;
  authorName: string;
  content: string;
  rating: number | null;
}

export default function WidgetDetailClient({
  widget,
  approvedTestimonials,
  widgetUrl,
}: {
  widget: Widget;
  approvedTestimonials: Testimonial[];
  widgetUrl: string;
}) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(widget.testimonials.map((wt) => wt.testimonialId))
  );
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  const embedCode = `<iframe
  src="${widgetUrl}"
  width="100%"
  height="600"
  frameborder="0"
  scrolling="auto"
  style="border:none;"
></iframe>`;

  const copyCode = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const toggleTestimonial = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const saveSelection = async () => {
    setSaving(true);
    await fetch(`/api/widgets/${widget.id}/testimonials`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ testimonialIds: Array.from(selectedIds) }),
    });
    setSaving(false);
    setSaveMsg("保存しました");
    setTimeout(() => setSaveMsg(""), 2000);
  };

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-6">
        <p className="text-xs text-gray-400 mb-1">ウィジェット</p>
        <h1 className="text-2xl font-bold text-gray-900">{widget.name}</h1>
        <p className="text-sm text-gray-500 mt-1">
          レイアウト: {widget.layout} / テーマ: {widget.theme}
        </p>
      </div>

      {/* プレビュー */}
      <div className="mb-6">
        <a
          href={`${widgetUrl}?theme=${widget.theme}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 transition-colors"
        >
          <Eye className="w-4 h-4" />
          プレビューを開く
        </a>
      </div>

      {/* 埋め込みコード */}
      <div className="bg-gray-900 rounded-2xl p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-gray-300">埋め込みコード</p>
          <button
            onClick={copyCode}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-700 text-gray-200 text-xs rounded-lg hover:bg-gray-600 transition-colors"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedCode ? "コピー済み" : "コピー"}
          </button>
        </div>
        <pre className="text-xs text-green-400 font-mono overflow-x-auto whitespace-pre-wrap">
          {embedCode}
        </pre>
      </div>

      {/* 設置手順 */}
      <div className="bg-indigo-50 rounded-xl p-4 mb-6 text-sm text-indigo-800">
        <p className="font-semibold mb-2">設置方法</p>
        <ol className="list-decimal list-inside space-y-1 text-indigo-700">
          <li>上のコードをコピー</li>
          <li>WordPressなら「カスタムHTML」ブロックに貼り付け</li>
          <li>STUDIOなら「埋め込み」→「コードを埋め込む」に貼り付け</li>
          <li>ページを更新して口コミが表示されれば完了</li>
        </ol>
      </div>

      {/* 表示する口コミを選択 */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800">表示する口コミを選択</h2>
          <button
            onClick={saveSelection}
            disabled={saving}
            className="px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-60 transition-colors"
          >
            {saving ? "保存中..." : saveMsg || "保存"}
          </button>
        </div>

        {approvedTestimonials.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-6">
            承認済みの口コミがありません。
            <Link href="/dashboard/testimonials" className="text-indigo-600 hover:underline ml-1">
              口コミを承認する →
            </Link>
          </p>
        ) : (
          <div className="space-y-2">
            {approvedTestimonials.map((t) => (
              <label
                key={t.id}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  selectedIds.has(t.id)
                    ? "border-indigo-300 bg-indigo-50"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedIds.has(t.id)}
                  onChange={() => toggleTestimonial(t.id)}
                  className="mt-0.5 rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{t.authorName}</p>
                  <p className="text-xs text-gray-500 line-clamp-1">{t.content}</p>
                </div>
                {t.rating && (
                  <span className="text-amber-400 text-sm flex-shrink-0">
                    {"★".repeat(t.rating)}
                  </span>
                )}
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

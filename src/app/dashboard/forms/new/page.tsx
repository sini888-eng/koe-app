"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, ChevronLeft } from "lucide-react";
import Link from "next/link";

interface Question {
  id: string;
  label: string;
  type: "text" | "textarea" | "select";
  required: boolean;
  options?: string;
}

export default function NewFormPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thankYouMsg, setThankYouMsg] = useState("ありがとうございました！");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState("");

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      { id: crypto.randomUUID(), label: "", type: "text", required: false },
    ]);
  };

  const updateQuestion = (id: string, patch: Partial<Question>) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  };

  const removeQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !title) { setError("フォーム名とタイトルは必須です"); return; }
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, title, description, thankYouMsg,
          questions: questions.map((q) => ({
            id: q.id, label: q.label, type: q.type, required: q.required,
            options: q.type === "select" ? q.options?.split(",").map((s) => s.trim()).filter(Boolean) : undefined,
          })),
        }),
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error); }
      const form = await res.json();
      router.push(`/dashboard/forms/${form.id}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "保存に失敗しました");
      setSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl">
      <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ChevronLeft className="w-4 h-4" /> 戻る
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">収集フォームを作成</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 基本設定 */}
        <section className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
          <h2 className="font-semibold text-gray-800">基本設定</h2>
          <Field label="管理用フォーム名" required>
            <input value={name} onChange={(e) => setName(e.target.value)}
              placeholder="例: サービスAの口コミフォーム"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" />
          </Field>
          <Field label="フォームのタイトル（顧客に表示）" required>
            <input value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="例: サービスのご感想をお聞かせください"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" />
          </Field>
          <Field label="説明文（任意）">
            <textarea value={description} onChange={(e) => setDescription(e.target.value)}
              rows={2} placeholder="お客様へのメッセージを入力..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 resize-none" />
          </Field>
          <Field label="送信後のメッセージ">
            <input value={thankYouMsg} onChange={(e) => setThankYouMsg(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" />
          </Field>
        </section>

        {/* カスタム質問 */}
        <section className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">カスタム質問（任意）</h2>
            <button type="button" onClick={addQuestion}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
              <Plus className="w-3.5 h-3.5" /> 質問を追加
            </button>
          </div>
          {questions.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-4">質問なし（名前・コメント・星評価は標準で含まれています）</p>
          )}
          {questions.map((q, i) => (
            <div key={q.id} className="border border-gray-100 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500">質問 {i + 1}</span>
                <button type="button" onClick={() => removeQuestion(q.id)}
                  className="text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input value={q.label} onChange={(e) => updateQuestion(q.id, { label: e.target.value })}
                placeholder="質問文を入力..."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-400" />
              <div className="flex items-center gap-3">
                <select value={q.type} onChange={(e) => updateQuestion(q.id, { type: e.target.value as Question["type"] })}
                  className="px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-400">
                  <option value="text">テキスト（1行）</option>
                  <option value="textarea">テキスト（複数行）</option>
                  <option value="select">選択式</option>
                </select>
                <label className="flex items-center gap-1.5 text-sm text-gray-600 cursor-pointer">
                  <input type="checkbox" checked={q.required} onChange={(e) => updateQuestion(q.id, { required: e.target.checked })}
                    className="rounded" />
                  必須
                </label>
              </div>
              {q.type === "select" && (
                <input value={q.options ?? ""} onChange={(e) => updateQuestion(q.id, { options: e.target.value })}
                  placeholder="選択肢をカンマ区切りで入力（例: 良い,普通,悪い）"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-400" />
              )}
            </div>
          ))}
        </section>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button type="submit" disabled={saving}
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-60 transition-colors">
          {saving ? "作成中..." : "フォームを作成"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

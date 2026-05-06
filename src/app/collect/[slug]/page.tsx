"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Star } from "lucide-react";

interface FormData {
  id: string;
  title: string;
  description: string | null;
  thankYouMsg: string;
  questions: Question[];
  user: { name: string | null };
}

interface Question {
  id: string;
  label: string;
  type: "text" | "textarea" | "rating" | "select";
  required: boolean;
  options?: string[];
}

export default function CollectPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();

  const [form, setForm] = useState<FormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // フォームフィールド
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [authorRole, setAuthorRole] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch(`/api/collect/${slug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setForm)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!authorName.trim()) e.authorName = "お名前を入力してください";
    if (!content.trim()) e.content = "コメントを入力してください";
    if (content.trim().length < 10) e.content = "10文字以上入力してください";
    form?.questions.forEach((q) => {
      if (q.required && !answers[q.id]?.trim()) {
        e[q.id] = `${q.label}を入力してください`;
      }
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formSlug: slug,
          authorName: authorName.trim(),
          authorEmail: authorEmail.trim() || undefined,
          authorRole: authorRole.trim() || undefined,
          content: content.trim(),
          rating: rating || undefined,
          answers,
        }),
      });
      if (!res.ok) throw new Error();
      router.push(`/collect/${slug}/thank-you`);
    } catch {
      setErrors({ submit: "送信に失敗しました。再度お試しください。" });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (notFound || !form) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 text-lg">フォームが見つかりません</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 text-white text-2xl font-bold mb-4 shadow-lg">
            声
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{form.title}</h1>
          {form.description && (
            <p className="mt-2 text-gray-500 text-sm leading-relaxed">
              {form.description}
            </p>
          )}
        </div>

        {/* フォーム */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5"
        >
          {/* お名前 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              お名前 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="山田 太郎"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 ${
                errors.authorName ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.authorName && (
              <p className="text-red-500 text-xs mt-1">{errors.authorName}</p>
            )}
          </div>

          {/* 役職・肩書き */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              役職・肩書き
              <span className="text-gray-400 text-xs ml-1">（任意）</span>
            </label>
            <input
              type="text"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
              placeholder="経営コンサルタント / 主婦 / 会社員 など"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* メールアドレス */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              メールアドレス
              <span className="text-gray-400 text-xs ml-1">（任意・公開されません）</span>
            </label>
            <input
              type="email"
              value={authorEmail}
              onChange={(e) => setAuthorEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* 星評価 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              総合評価
              <span className="text-gray-400 text-xs ml-1">（任意）</span>
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star === rating ? 0 : star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= (hoverRating || rating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-200"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* カスタム質問 */}
          {form.questions.map((q) => (
            <div key={q.id}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {q.label}
                {q.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {q.type === "textarea" ? (
                <textarea
                  value={answers[q.id] ?? ""}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  rows={3}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 resize-none ${
                    errors[q.id] ? "border-red-400" : "border-gray-200"
                  }`}
                />
              ) : q.type === "select" ? (
                <select
                  value={answers[q.id] ?? ""}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 ${
                    errors[q.id] ? "border-red-400" : "border-gray-200"
                  }`}
                >
                  <option value="">選択してください</option>
                  {q.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={answers[q.id] ?? ""}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 ${
                    errors[q.id] ? "border-red-400" : "border-gray-200"
                  }`}
                />
              )}
              {errors[q.id] && (
                <p className="text-red-500 text-xs mt-1">{errors[q.id]}</p>
              )}
            </div>
          ))}

          {/* コメント */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              お声・コメント <span className="text-red-500">*</span>
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              placeholder="サービスや商品についてのご感想をお聞かせください..."
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 resize-none ${
                errors.content ? "border-red-400" : "border-gray-200"
              }`}
            />
            <div className="flex justify-between items-center mt-1">
              {errors.content ? (
                <p className="text-red-500 text-xs">{errors.content}</p>
              ) : (
                <span />
              )}
              <p className="text-gray-400 text-xs">{content.length} 文字</p>
            </div>
          </div>

          {errors.submit && (
            <p className="text-red-500 text-sm text-center">{errors.submit}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            {submitting ? "送信中..." : "送信する"}
          </button>

          <p className="text-center text-xs text-gray-400">
            送信された内容は管理者が確認後に公開されます
          </p>
        </form>

        {/* フッター */}
        <p className="text-center text-xs text-gray-300 mt-6">
          Powered by <span className="font-medium">声 Koe</span>
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Check, X, Trash2 } from "lucide-react";
import Link from "next/link";

interface Testimonial {
  id: string;
  authorName: string;
  authorRole: string | null;
  content: string;
  rating: number | null;
  status: string;
  featured: boolean;
  createdAt: Date | string;
  form: { name: string };
}

const STATUS_LABELS: Record<string, string> = {
  all: "すべて",
  pending: "承認待ち",
  approved: "公開中",
  rejected: "非公開",
};

export default function TestimonialsClient({
  testimonials,
  currentStatus,
}: {
  testimonials: Testimonial[];
  currentStatus: string;
}) {
  const router = useRouter();
  const [processing, setProcessing] = useState<string | null>(null);

  const updateStatus = async (id: string, status: string) => {
    setProcessing(id);
    await fetch(`/api/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setProcessing(null);
    router.refresh();
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm("この口コミを削除しますか？")) return;
    setProcessing(id);
    await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    setProcessing(null);
    router.refresh();
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">口コミ管理</h1>
      </div>

      {/* フィルタータブ */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
        {Object.entries(STATUS_LABELS).map(([key, label]) => (
          <Link
            key={key}
            href={`/dashboard/testimonials${key !== "all" ? `?status=${key}` : ""}`}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              currentStatus === key
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      {testimonials.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p>口コミがありません</p>
        </div>
      ) : (
        <div className="space-y-3">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {/* 著者 */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm flex-shrink-0">
                      {t.authorName[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{t.authorName}</p>
                      {t.authorRole && (
                        <p className="text-xs text-gray-400">{t.authorRole}</p>
                      )}
                    </div>
                    {/* 星評価 */}
                    {t.rating && (
                      <div className="flex gap-0.5 ml-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= t.rating! ? "fill-amber-400 text-amber-400" : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* コンテンツ */}
                  <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">
                    {t.content}
                  </p>

                  {/* メタ情報 */}
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-400">
                      {new Date(t.createdAt).toLocaleDateString("ja-JP")}
                    </span>
                    <span className="text-xs text-gray-400">フォーム: {t.form.name}</span>
                    <StatusBadge status={t.status} />
                  </div>
                </div>

                {/* アクションボタン */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  {t.status !== "approved" && (
                    <ActionButton
                      onClick={() => updateStatus(t.id, "approved")}
                      disabled={processing === t.id}
                      title="承認"
                      className="bg-green-50 text-green-600 hover:bg-green-100"
                    >
                      <Check className="w-4 h-4" />
                    </ActionButton>
                  )}
                  {t.status !== "rejected" && (
                    <ActionButton
                      onClick={() => updateStatus(t.id, "rejected")}
                      disabled={processing === t.id}
                      title="非公開"
                      className="bg-gray-50 text-gray-500 hover:bg-gray-100"
                    >
                      <X className="w-4 h-4" />
                    </ActionButton>
                  )}
                  <ActionButton
                    onClick={() => deleteTestimonial(t.id)}
                    disabled={processing === t.id}
                    title="削除"
                    className="bg-red-50 text-red-500 hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </ActionButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-gray-100 text-gray-500",
  };
  const labels: Record<string, string> = {
    pending: "承認待ち",
    approved: "公開中",
    rejected: "非公開",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${styles[status] ?? ""}`}>
      {labels[status] ?? status}
    </span>
  );
}

function ActionButton({
  onClick, disabled, title, className, children,
}: {
  onClick: () => void;
  disabled: boolean;
  title: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-2 rounded-lg transition-colors disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  );
}

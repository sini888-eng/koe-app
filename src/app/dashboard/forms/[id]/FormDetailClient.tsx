"use client";

import { useState } from "react";
import { Copy, Check, ExternalLink, QrCode } from "lucide-react";
import Link from "next/link";

interface Form {
  id: string;
  name: string;
  title: string;
  slug: string;
  isActive: boolean;
  _count: { testimonials: number };
}

export default function FormDetailClient({
  form,
  collectUrl,
}: {
  form: Form;
  collectUrl: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(collectUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-6">
        <p className="text-xs text-gray-400 mb-1">収集フォーム</p>
        <h1 className="text-2xl font-bold text-gray-900">{form.name}</h1>
        <p className="text-sm text-gray-500 mt-1">「{form.title}」</p>
      </div>

      {/* 統計 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-xs text-gray-400 mb-1">投稿された口コミ</p>
          <p className="text-2xl font-bold text-gray-900">{form._count.testimonials}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-xs text-gray-400 mb-1">ステータス</p>
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
            form.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
          }`}>
            {form.isActive ? "受付中" : "停止中"}
          </span>
        </div>
      </div>

      {/* 収集URL */}
      <div className="bg-indigo-50 rounded-2xl p-5 mb-6">
        <p className="text-sm font-semibold text-indigo-900 mb-3">
          このURLをお客様に送ってください
        </p>
        <div className="flex gap-2">
          <input
            readOnly
            value={collectUrl}
            className="flex-1 px-3 py-2 bg-white rounded-xl border border-indigo-200 text-sm text-gray-700 outline-none font-mono"
          />
          <button
            onClick={copy}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "コピー済み" : "コピー"}
          </button>
        </div>
        <div className="flex gap-3 mt-3">
          <a
            href={collectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:underline"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            フォームを確認
          </a>
        </div>
      </div>

      {/* 埋め込み方法ヒント */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <h2 className="font-semibold text-gray-800 mb-3 text-sm">共有方法</h2>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-indigo-500 mt-0.5">✓</span>
            <span><strong>LINE</strong>: URLをコピーして顧客に送信</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-500 mt-0.5">✓</span>
            <span><strong>メール</strong>: 件名「ご感想をお聞かせください」でURL記載</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-500 mt-0.5">✓</span>
            <span><strong>QRコード</strong>: URLをQR化して名刺・チラシに印刷</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-500 mt-0.5">✓</span>
            <span><strong>サイト埋め込み</strong>: リンクボタンやiframeとして設置</span>
          </li>
        </ul>
      </div>

      <div className="mt-4">
        <Link
          href="/dashboard/testimonials"
          className="text-sm text-indigo-600 hover:underline"
        >
          届いた口コミを確認する →
        </Link>
      </div>
    </div>
  );
}

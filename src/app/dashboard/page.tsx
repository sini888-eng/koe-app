import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPlan } from "@/lib/plans";
import Link from "next/link";
import { MessageSquare, LayoutGrid, TrendingUp, Plus } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session!.user!.id!;

  const [user, totalTestimonials, pendingCount, approvedCount, formCount, widgetCount] =
    await Promise.all([
      prisma.user.findUnique({ where: { id: userId }, select: { plan: true } }),
      prisma.testimonial.count({ where: { userId } }),
      prisma.testimonial.count({ where: { userId, status: "pending" } }),
      prisma.testimonial.count({ where: { userId, status: "approved" } }),
      prisma.form.count({ where: { userId } }),
      prisma.widget.count({ where: { userId } }),
    ]);

  const plan = getPlan(user?.plan ?? "free");

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">ダッシュボード</h1>
        <p className="text-gray-500 text-sm mt-1">
          現在のプラン:{" "}
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
            {plan.name}
          </span>
        </p>
      </div>

      {/* 統計カード */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="総口コミ数"
          value={totalTestimonials}
          limit={plan.maxTestimonials}
          icon={<TrendingUp className="w-5 h-5 text-indigo-600" />}
          color="indigo"
        />
        <StatCard
          title="承認待ち"
          value={pendingCount}
          icon={<MessageSquare className="w-5 h-5 text-amber-600" />}
          color="amber"
          href="/dashboard/testimonials?status=pending"
        />
        <StatCard
          title="公開中"
          value={approvedCount}
          icon={<MessageSquare className="w-5 h-5 text-green-600" />}
          color="green"
        />
        <StatCard
          title="ウィジェット"
          value={widgetCount}
          limit={plan.maxWidgets}
          icon={<LayoutGrid className="w-5 h-5 text-purple-600" />}
          color="purple"
        />
      </div>

      {/* クイックアクション */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <QuickAction
          title="収集フォームを作成"
          description="お客様にURLを送るだけで口コミを集められます"
          href="/dashboard/forms/new"
          icon="📋"
          disabled={formCount >= plan.maxForms}
          disabledMsg={`現在のプランでは${plan.maxForms}フォームまで`}
        />
        <QuickAction
          title="ウィジェットを作成"
          description="サイトに埋め込むウォールオブラブを作成"
          href="/dashboard/widgets/new"
          icon="🎨"
          disabled={widgetCount >= plan.maxWidgets}
          disabledMsg={`現在のプランでは${plan.maxWidgets}ウィジェットまで`}
        />
      </div>

      {/* 承認待ちがあれば通知 */}
      {pendingCount > 0 && (
        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-amber-800">
              {pendingCount}件の口コミが承認待ちです
            </p>
            <p className="text-xs text-amber-600 mt-0.5">
              承認することでウィジェットに表示されます
            </p>
          </div>
          <Link
            href="/dashboard/testimonials?status=pending"
            className="text-sm font-medium text-amber-700 hover:text-amber-900 underline"
          >
            確認する →
          </Link>
        </div>
      )}

      {/* アップグレード案内（freeの場合） */}
      {user?.plan === "free" && (
        <div className="mt-6 p-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl text-white">
          <h3 className="font-bold mb-1">スタータープランにアップグレード</h3>
          <p className="text-sm text-indigo-100 mb-3">
            口コミ100件・ウィジェット5個・ブランド非表示 — 月額¥980
          </p>
          <Link
            href="/dashboard/upgrade"
            className="inline-flex items-center gap-1 px-4 py-2 bg-white text-indigo-600 text-sm font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
          >
            <Plus className="w-4 h-4" />
            アップグレード
          </Link>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title, value, limit, icon, color, href,
}: {
  title: string;
  value: number;
  limit?: number;
  icon: React.ReactNode;
  color: string;
  href?: string;
}) {
  const card = (
    <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-gray-500">{title}</p>
        {icon}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {limit !== undefined && limit !== Infinity && (
        <p className="text-xs text-gray-400 mt-1">上限 {limit}</p>
      )}
    </div>
  );
  return href ? <Link href={href}>{card}</Link> : card;
}

function QuickAction({
  title, description, href, icon, disabled, disabledMsg,
}: {
  title: string;
  description: string;
  href: string;
  icon: string;
  disabled?: boolean;
  disabledMsg?: string;
}) {
  if (disabled) {
    return (
      <div className="p-4 bg-gray-50 border border-dashed border-gray-200 rounded-xl opacity-60">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <p className="font-medium text-gray-600 text-sm">{title}</p>
            <p className="text-xs text-gray-400">{disabledMsg}</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <Link
      href={href}
      className="p-4 bg-white border border-gray-100 rounded-xl hover:border-indigo-200 hover:shadow-sm transition-all group"
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <p className="font-medium text-gray-900 text-sm group-hover:text-indigo-700 transition-colors">
            {title}
          </p>
          <p className="text-xs text-gray-400">{description}</p>
        </div>
      </div>
    </Link>
  );
}

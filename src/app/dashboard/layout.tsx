import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { MessageSquare, LayoutGrid, Settings, LogOut, Star } from "lucide-react";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* サイドバー */}
      <aside className="w-56 bg-white border-r border-gray-100 flex flex-col">
        <div className="p-5 border-b border-gray-100">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm">声</span>
            <span className="font-bold text-gray-900">Koe</span>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <NavItem href="/dashboard" icon={<Star className="w-4 h-4" />} label="概要" />
          <NavItem href="/dashboard/testimonials" icon={<MessageSquare className="w-4 h-4" />} label="口コミ管理" />
          <NavItem href="/dashboard/widgets" icon={<LayoutGrid className="w-4 h-4" />} label="ウィジェット" />
          <NavItem href="/dashboard/settings" icon={<Settings className="w-4 h-4" />} label="設定" />
        </nav>

        <div className="p-3 border-t border-gray-100">
          <p className="text-xs text-gray-400 px-3 mb-2 truncate">{session.user.email}</p>
          <form action="/api/auth/signout" method="POST">
            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-500 rounded-lg hover:bg-gray-50 transition-colors">
              <LogOut className="w-4 h-4" />
              ログアウト
            </button>
          </form>
        </div>
      </aside>

      {/* メインコンテンツ */}
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 text-sm text-gray-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
    >
      {icon}
      {label}
    </Link>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPlan } from "@/lib/plans";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const widgets = await prisma.widget.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { testimonials: true } },
    },
  });
  return NextResponse.json(widgets);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  const plan = getPlan(user?.plan ?? "free");
  const count = await prisma.widget.count({ where: { userId: session.user.id } });
  if (count >= plan.maxWidgets) {
    return NextResponse.json({ error: "プランのウィジェット上限に達しています" }, { status: 403 });
  }

  const body = await req.json();
  const { name, layout, theme, accentColor, maxCount, showRating, showAvatar, showDate, borderRadius, minRating } = body;
  if (!name) return NextResponse.json({ error: "名前は必須です" }, { status: 400 });

  const widget = await prisma.widget.create({
    data: {
      userId: session.user.id,
      name: name.trim(),
      layout: layout ?? "grid",
      theme: theme ?? "light",
      accentColor: accentColor ?? "#6366f1",
      maxCount: maxCount ?? 6,
      showRating: showRating ?? true,
      showAvatar: showAvatar ?? true,
      showDate: showDate ?? false,
      borderRadius: borderRadius ?? 12,
      minRating: minRating ?? 1,
    },
  });
  return NextResponse.json(widget, { status: 201 });
}

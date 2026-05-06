import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPlan } from "@/lib/plans";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const forms = await prisma.form.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      title: true,
      slug: true,
      isActive: true,
      createdAt: true,
      _count: { select: { testimonials: true } },
    },
  });
  return NextResponse.json(forms);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  const plan = getPlan(user?.plan ?? "free");
  const count = await prisma.form.count({ where: { userId: session.user.id } });
  if (count >= plan.maxForms) {
    return NextResponse.json({ error: "プランのフォーム上限に達しています" }, { status: 403 });
  }

  const body = await req.json();
  const { name, title, description, thankYouMsg, questions } = body;
  if (!name || !title) return NextResponse.json({ error: "名前とタイトルは必須です" }, { status: 400 });

  const form = await prisma.form.create({
    data: {
      userId: session.user.id,
      name: name.trim(),
      title: title.trim(),
      description: description?.trim() || null,
      thankYouMsg: thankYouMsg?.trim() || "ありがとうございました！",
      questions: questions ?? [],
    },
  });
  return NextResponse.json(form, { status: 201 });
}

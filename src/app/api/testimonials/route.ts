import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPlan } from "@/lib/plans";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { formSlug, authorName, authorEmail, authorRole, content, rating } = body;

  if (!formSlug || !authorName || !content) {
    return NextResponse.json({ error: "必須項目が不足しています" }, { status: 400 });
  }
  if (content.trim().length < 10) {
    return NextResponse.json({ error: "コメントは10文字以上必要です" }, { status: 400 });
  }

  const form = await prisma.form.findUnique({
    where: { slug: formSlug, isActive: true },
    include: { user: { select: { id: true, plan: true } } },
  });
  if (!form) {
    return NextResponse.json({ error: "フォームが見つかりません" }, { status: 404 });
  }

  const plan = getPlan(form.user.plan);
  const count = await prisma.testimonial.count({ where: { userId: form.user.id } });
  if (count >= plan.maxTestimonials) {
    return NextResponse.json(
      { error: "このアカウントの口コミ上限に達しています" },
      { status: 403 }
    );
  }

  const testimonial = await prisma.testimonial.create({
    data: {
      userId: form.user.id,
      formId: form.id,
      authorName: authorName.trim(),
      authorEmail: authorEmail?.trim() || null,
      authorRole: authorRole?.trim() || null,
      content: content.trim(),
      rating: rating ? Number(rating) : null,
      status: "pending",
    },
  });

  return NextResponse.json({ id: testimonial.id }, { status: 201 });
}

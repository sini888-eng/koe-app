import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  const widget = await prisma.widget.findFirst({ where: { id, userId: session.user.id } });
  if (!widget) return NextResponse.json({ error: "not found" }, { status: 404 });

  const { testimonialIds }: { testimonialIds: string[] } = await req.json();

  // 一旦全削除して再登録
  await prisma.widgetTestimonial.deleteMany({ where: { widgetId: id } });
  if (testimonialIds.length > 0) {
    await prisma.widgetTestimonial.createMany({
      data: testimonialIds.map((testimonialId, order) => ({
        widgetId: id,
        testimonialId,
        order,
      })),
    });
  }

  return NextResponse.json({ success: true });
}

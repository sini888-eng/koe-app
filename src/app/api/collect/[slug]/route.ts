import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const form = await prisma.form.findUnique({
    where: { slug, isActive: true },
    select: {
      id: true,
      title: true,
      description: true,
      thankYouMsg: true,
      questions: true,
      user: { select: { name: true } },
    },
  });
  if (!form) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(form);
}

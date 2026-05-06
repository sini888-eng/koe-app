import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function getOwnedTestimonial(id: string, userId: string) {
  return prisma.testimonial.findFirst({ where: { id, userId } });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const { status, featured } = body;

  const existing = await getOwnedTestimonial(id, session.user.id);
  if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });

  const updated = await prisma.testimonial.update({
    where: { id },
    data: {
      ...(status !== undefined ? { status } : {}),
      ...(featured !== undefined ? { featured } : {}),
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  const existing = await getOwnedTestimonial(id, session.user.id);
  if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });

  await prisma.testimonial.delete({ where: { id } });
  return new NextResponse(null, { status: 204 });
}

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const widget = await prisma.widget.findUnique({
    where: { id },
    include: {
      testimonials: {
        orderBy: { order: "asc" },
        include: {
          testimonial: {
            select: {
              id: true,
              authorName: true,
              authorRole: true,
              authorPhoto: true,
              content: true,
              rating: true,
              createdAt: true,
              featured: true,
              status: true,
            },
          },
        },
      },
      user: { select: { plan: true } },
    },
  });
  if (!widget) return NextResponse.json({ error: "not found" }, { status: 404 });

  const testimonials = widget.testimonials
    .map((wt) => wt.testimonial)
    .filter((t) => t && t.status === "approved")
    .slice(0, widget.maxCount);

  return NextResponse.json({
    id: widget.id,
    layout: widget.layout,
    theme: widget.theme,
    accentColor: widget.accentColor,
    showRating: widget.showRating,
    showAvatar: widget.showAvatar,
    showDate: widget.showDate,
    borderRadius: widget.borderRadius,
    removeBranding: widget.user.plan !== "free",
    testimonials,
  });
}

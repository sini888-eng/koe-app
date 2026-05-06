import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import WidgetDetailClient from "./WidgetDetailClient";

export default async function WidgetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const userId = session!.user!.id!;
  const { id } = await params;

  const widget = await prisma.widget.findFirst({
    where: { id, userId },
    include: {
      testimonials: {
        include: { testimonial: { select: { id: true, authorName: true, status: true } } },
      },
    },
  });
  if (!widget) notFound();

  // 承認済み口コミ一覧
  const approved = await prisma.testimonial.findMany({
    where: { userId, status: "approved" },
    select: { id: true, authorName: true, content: true, rating: true },
    orderBy: { createdAt: "desc" },
  });

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001";
  const widgetUrl = `${appUrl}/widget/${widget.id}`;

  return (
    <WidgetDetailClient
      widget={widget}
      approvedTestimonials={approved}
      widgetUrl={widgetUrl}
    />
  );
}

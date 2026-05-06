import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import TestimonialsClient from "./TestimonialsClient";

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const session = await auth();
  const userId = session!.user!.id!;
  const { status } = await searchParams;

  const testimonials = await prisma.testimonial.findMany({
    where: {
      userId,
      ...(status && status !== "all" ? { status } : {}),
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      authorName: true,
      authorRole: true,
      content: true,
      rating: true,
      status: true,
      featured: true,
      createdAt: true,
      form: { select: { name: true } },
    },
  });

  return <TestimonialsClient testimonials={testimonials} currentStatus={status ?? "all"} />;
}

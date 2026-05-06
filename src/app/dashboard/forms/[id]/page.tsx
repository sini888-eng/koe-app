import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import FormDetailClient from "./FormDetailClient";

export default async function FormDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const userId = session!.user!.id!;
  const { id } = await params;

  const form = await prisma.form.findFirst({
    where: { id, userId },
    include: {
      _count: { select: { testimonials: true } },
    },
  });
  if (!form) notFound();

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001";
  const collectUrl = `${appUrl}/collect/${form.slug}`;

  return <FormDetailClient form={form} collectUrl={collectUrl} />;
}

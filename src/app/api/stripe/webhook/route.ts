import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  const planByPrice: Record<string, string> = {
    [process.env.STRIPE_PRICE_STARTER!]: "starter",
    [process.env.STRIPE_PRICE_PRO!]: "pro",
  };

  if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sub = event.data.object as any;
    const priceId = sub.items?.data[0]?.price?.id as string | undefined;
    const plan = planByPrice[priceId ?? ""] ?? "free";
    const periodEnd = sub.current_period_end as number | undefined;
    await prisma.user.updateMany({
      where: { stripeCustomerId: sub.customer as string },
      data: {
        plan,
        stripeSubscriptionId: sub.id as string,
        stripePriceId: priceId ?? null,
        planExpiresAt: periodEnd ? new Date(periodEnd * 1000) : null,
      },
    });
  }

  if (event.type === "customer.subscription.deleted") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sub = event.data.object as any;
    await prisma.user.updateMany({
      where: { stripeCustomerId: sub.customer as string },
      data: { plan: "free", stripeSubscriptionId: null, stripePriceId: null, planExpiresAt: null },
    });
  }

  return NextResponse.json({ received: true });
}

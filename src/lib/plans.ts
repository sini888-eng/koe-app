export const PLANS = {
  free: {
    name: "フリー",
    maxTestimonials: 10,
    maxForms: 1,
    maxWidgets: 1,
    videoUpload: false,
    removeBranding: false,
    price: 0,
  },
  starter: {
    name: "スターター",
    maxTestimonials: 100,
    maxForms: 3,
    maxWidgets: 5,
    videoUpload: false,
    removeBranding: true,
    price: 980,
  },
  pro: {
    name: "プロ",
    maxTestimonials: Infinity,
    maxForms: Infinity,
    maxWidgets: Infinity,
    videoUpload: true,
    removeBranding: true,
    price: 3980,
  },
} as const;

export type PlanKey = keyof typeof PLANS;

export function getPlan(plan: string): (typeof PLANS)[PlanKey] {
  return PLANS[(plan as PlanKey) ?? "free"] ?? PLANS.free;
}

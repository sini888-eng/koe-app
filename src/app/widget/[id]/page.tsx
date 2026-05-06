import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";

interface WidgetData {
  id: string;
  layout: string;
  theme: string;
  accentColor: string;
  showRating: boolean;
  showAvatar: boolean;
  showDate: boolean;
  borderRadius: number;
  removeBranding: boolean;
  testimonials: Testimonial[];
}

interface Testimonial {
  id: string;
  authorName: string;
  authorRole: string | null;
  authorPhoto: string | null;
  content: string;
  rating: number | null;
  createdAt: Date;
  featured: boolean;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return { title: "口コミウィジェット" };
}

export default async function WidgetPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ theme?: string }>;
}) {
  const { id } = await params;
  const { theme: themeOverride } = await searchParams;

  const widget = await prisma.widget.findUnique({
    where: { id },
    include: {
      testimonials: {
        orderBy: { order: "asc" },
        include: {
          testimonial: true,
        },
      },
      user: { select: { plan: true } },
    },
  });

  if (!widget) notFound();

  const theme = themeOverride ?? widget.theme;
  const isDark = theme === "dark";
  const testimonials = widget.testimonials
    .map((wt) => wt.testimonial)
    .filter((t) => t && t.status === "approved")
    .slice(0, widget.maxCount);

  const removeBranding = widget.user.plan !== "free";

  const bg = isDark ? "#111827" : "#ffffff";
  const cardBg = isDark ? "#1f2937" : "#f9fafb";
  const textColor = isDark ? "#f9fafb" : "#111827";
  const subColor = isDark ? "#9ca3af" : "#6b7280";
  const borderColor = isDark ? "#374151" : "#e5e7eb";

  return (
    <html>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>{`
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Noto Sans JP', sans-serif;
            background: ${bg};
            color: ${textColor};
            padding: 16px;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 16px;
          }
          .list { display: flex; flex-direction: column; gap: 12px; }
          .card {
            background: ${cardBg};
            border: 1px solid ${borderColor};
            border-radius: ${widget.borderRadius}px;
            padding: 18px;
          }
          .author { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
          .avatar {
            width: 36px; height: 36px; border-radius: 50%;
            background: ${widget.accentColor}22;
            color: ${widget.accentColor};
            display: flex; align-items: center; justify-content: center;
            font-weight: 700; font-size: 14px; flex-shrink: 0;
          }
          .author-name { font-weight: 600; font-size: 14px; }
          .author-role { font-size: 12px; color: ${subColor}; }
          .stars { display: flex; gap: 2px; margin-bottom: 8px; }
          .star-filled { color: #fbbf24; }
          .star-empty { color: ${borderColor}; }
          .content { font-size: 14px; line-height: 1.6; color: ${textColor}; }
          .date { font-size: 11px; color: ${subColor}; margin-top: 8px; }
          .branding {
            text-align: center; margin-top: 16px;
            font-size: 11px; color: ${subColor};
          }
          .branding a { color: ${widget.accentColor}; text-decoration: none; }
        `}</style>
      </head>
      <body>
        <div className={widget.layout === "list" ? "list" : "grid"}>
          {testimonials.map((t) => (
            <div key={t.id} className="card">
              {widget.showAvatar && (
                <div className="author">
                  <div className="avatar">{t.authorName[0]}</div>
                  <div>
                    <div className="author-name">{t.authorName}</div>
                    {t.authorRole && (
                      <div className="author-role">{t.authorRole}</div>
                    )}
                  </div>
                </div>
              )}

              {widget.showRating && t.rating && (
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className={s <= t.rating! ? "star-filled" : "star-empty"}>
                      ★
                    </span>
                  ))}
                </div>
              )}

              <p className="content">&ldquo;{t.content}&rdquo;</p>

              {widget.showDate && (
                <p className="date">
                  {new Date(t.createdAt).toLocaleDateString("ja-JP")}
                </p>
              )}
            </div>
          ))}
        </div>

        {!removeBranding && (
          <div className="branding">
            Powered by <a href="https://koe.jp" target="_blank" rel="noopener">声 Koe</a>
          </div>
        )}
      </body>
    </html>
  );
}

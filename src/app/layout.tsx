import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Koe（声）| お客様の声を5分でサイトに埋め込む",
    template: "%s | Koe",
  },
  description:
    "URLを送るだけで口コミを収集。承認したものだけをiframeで自社サイトに自動表示。コーチ・士業・サロン向け日本語SaaS。",
  openGraph: {
    title: "Koe（声）| お客様の声を5分でサイトに埋め込む",
    description: "URLを送るだけで口コミを収集・自動表示。国産テスティモニアルSaaS。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}

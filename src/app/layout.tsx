import type { Metadata, Viewport } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/settings";
import { SITE_URL } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#0b0b0c", width: "device-width", initialScale: 1 };

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: s.seoTitle, template: `%s | ${s.siteName}` },
    description: s.seoDescription,
    keywords: s.seoKeywords.split(",").map((k) => k.trim()).filter(Boolean),
    applicationName: s.siteName,
    icons: { icon: s.favicon, apple: s.favicon },
    openGraph: {
      type: "website",
      siteName: s.siteName,
      title: s.seoTitle,
      description: s.seoDescription,
      images: [{ url: s.ogImage }],
      locale: "en_PK",
    },
    twitter: { card: "summary_large_image", title: s.seoTitle, description: s.seoDescription, images: [s.ogImage] },
    alternates: { canonical: "/" },
    verification: s.googleVerification ? { google: s.googleVerification } : undefined,
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${barlow.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Mulish, Poppins } from "next/font/google";
import { site } from "./data/site";
import "./globals.css";

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://harikrishnan-t-portfolio.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${site.name} | ${site.role}`,
  description: site.heroIntro,
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.heroIntro,
    url: "/",
    siteName: `${site.name} Portfolio`,
    type: "website",
    images: [
      {
        url: "/assets/img/og-profile.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role}`,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.role}`,
    description: site.heroIntro,
    images: ["/assets/img/og-profile.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mulish.variable} ${poppins.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

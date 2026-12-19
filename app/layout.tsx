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

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.heroIntro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mulish.variable} ${poppins.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

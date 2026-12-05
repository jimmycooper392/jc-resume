import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Jimmy Copper | Senior Technical & Growth SEO Specialist",
  description:
    "Data-driven SEO Specialist with 6+ years of experience scaling organic search traffic, qualified leads, and domain authority for B2B SaaS and high-volume e-commerce brands.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="paper-texture font-sans antialiased selection:bg-amber-200 selection:text-navy-900">
        {children}
      </body>
    </html>
  );
}

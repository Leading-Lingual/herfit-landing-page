import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HerFit – Your health. Your safety. Your growth.",
  description:
    "Track your health, stay safe, grow your career and build your income, with an experience that adapts to your life stage and needs.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className=" font-sans leading-relaxed text-ink">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

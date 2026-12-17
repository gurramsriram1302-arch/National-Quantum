import type { Metadata, Viewport } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "National Symposium on Quantum Computing, Applications and Algorithms 2026",
  description:
    "Official website for the National Symposium on Quantum Computing, Applications and Algorithms (28–29 December 2026) organized by Vignan's Foundation for Science, Technology & Research.",
  keywords: [
    "Quantum Computing",
    "National Symposium",
    "Vignan's Foundation for Science, Technology & Research",
    "Quantum Algorithms",
    "Quantum Hardware",
    "QEC",
    "Quantum Machine Learning",
    "Quantum Cryptography",
    "December 2026"
  ],
  authors: [{ name: "Vignan's Foundation for Science, Technology & Research" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white text-[#14264d] font-sans selection:bg-[#2563eb]/15 selection:text-[#0b1f4d] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { DM_Sans, Outfit, Noto_Sans_JP } from "next/font/google";
import QueryProvider from "@/components/QueryProvider";
import AuthSessionProvider from "@/components/AuthSessionProvider";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "J learning | Learn Japanese step by step",
  description: "A simple, friendly place to learn Japanese words, sounds, sentences, and kanji.",
  keywords: ["learn japanese", "JLPT N1", "kanji origins", "romaji", "hiragana", "katakana", "japanese spaced repetition", "japanese grammar"],
  other: {
    google: 'notranslate',
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FAF8F3",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${outfit.variable} ${notoSansJp.variable} notranslate`} translate="no">
      <head>
        <meta name="google" content="notranslate" />
        <meta name="color-scheme" content="light" />
      </head>
      <body className="min-h-screen bg-[#FAF8F3] text-[#1C1B18] antialiased notranslate">
        <a className="skip-link" href="#main-content">Skip to learning</a>
        <AuthSessionProvider>
          <QueryProvider>{children}</QueryProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}

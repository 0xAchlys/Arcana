import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
  adjustFontFallback: false,
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
});

const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://0xachlys.github.io/Arcana"),
  title: {
    default: "Arcana",
    template: "%s | Arcana",
  },
  description: "My personal field archive of security notes, lab walkthroughs, and things I break and document along the way.",
  keywords: [
    "Arcana",
    "Cybersecurity",
    "Offensive Security",
    "Red Team",
    "Cloud Security",
    "Vulnerability Research",
    "0xachlys",
  ],
  authors: [{ name: "Arcana", url: "https://0xachlys.github.io/Arcana" }],
  creator: "Arcana",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://0xachlys.github.io/Arcana",
    siteName: "Arcana | Security Codex",
    title: "Arcana",
    description: "My personal field archive of security notes, lab walkthroughs, and things I break and document along the way.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arcana",
    description: "My personal field archive of security notes, lab walkthroughs, and things I break and document along the way.",
  },
  icons: {
    icon: [
      { url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/icon-32.png?v=2`, type: "image/png", sizes: "32x32" },
      { url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.ico?v=2`, sizes: "any" },
      {
        url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/icon-192.png?v=2`,
        type: "image/png",
        sizes: "192x192",
      },
    ],
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/apple-touch-icon.png?v=2`,
  },
};

import Script from "next/script";
import { Providers } from "@/providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sansFont.variable} ${monoFont.variable} ${serifFont.variable} dark`} suppressHydrationWarning>

      <body className="min-h-screen overflow-x-hidden bg-bg text-text-primary antialiased font-sans terminal-scrollbar">
        <Script
          id="theme-boot-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme') || 'dark';
                  var resolved = stored;
                  if (stored === 'system') {
                    resolved = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
                  }
                  var doc = document.documentElement;
                  doc.classList.remove('dark', 'light');
                  doc.classList.add(resolved);
                  doc.setAttribute('data-theme', resolved);
                  doc.setAttribute('data-mode', stored);
                } catch (e) {}
              })();
            `,
          }}
        />
        <Providers>
          <div id="page-content-wrapper" className="min-h-screen w-full flex flex-col">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}

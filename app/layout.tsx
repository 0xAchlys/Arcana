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
  metadataBase: new URL("https://0xRaiven.github.io/Arcana"),
  title: {
    default: "Arcana",
    template: "%s | Arcana",
  },
  description: "Arcana: Security codex, offensive security research, writeups, and technical knowledge archive.",
  keywords: [
    "Arcana",
    "Cybersecurity",
    "Offensive Security",
    "Red Team",
    "Cloud Security",
    "Vulnerability Research",
    "0xraiven",
  ],
  authors: [{ name: "Arcana", url: "https://0xRaiven.github.io/Arcana" }],
  creator: "Arcana",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://0xRaiven.github.io/Arcana",
    siteName: "Arcana | Security Codex",
    title: "Arcana",
    description: "Arcana: Security codex, offensive security research, writeups, and technical knowledge archive.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arcana",
    description: "Arcana: Security codex, offensive security research, writeups, and technical knowledge archive.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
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

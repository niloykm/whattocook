import "./globals.css";
import { ReactNode } from "react";
import { Fraunces, DM_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "../components/ThemeProvider";
import { ScrollCaptureProvider } from "../components/ScrollCaptureProvider";
import MotionProvider from "../components/MotionProvider";
import ChatBot from "../components/ChatBot";
import MovableLinkButton from "../components/MovableLinkButton";
import CookingTracker from "../components/CookingTracker";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: "WhatToCook — Modern Spice & Cookbook Kitchen",
  description:
    "Discover 230+ verified recipes from Bangladeshi classics to global favorites, matched instantly to what is already in your pantry.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var shouldDark = stored === 'dark' || ((!stored || stored === 'system') && prefersDark);
    if (shouldDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <meta name="theme-color" content="#b83a18" />
      </head>
      <body suppressHydrationWarning className="antialiased bg-[var(--color-surface)] text-[var(--color-ink)]">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="theme"
          disableTransitionOnChange
        >
          <MotionProvider>
            <ScrollCaptureProvider>
              <div className="hidden md:block">
                <MovableLinkButton />
              </div>
              {children}
              <ChatBot />
              <CookingTracker />
            </ScrollCaptureProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

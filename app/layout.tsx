import "./globals.css";
import { ReactNode } from "react";
import { Fraunces, Inter, Hind_Siliguri } from "next/font/google";
import { LanguageProvider } from "../components/LanguageProvider";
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

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata = {
  title: "WhatToCook — Editorial Kitchen Studio",
  description:
    "Find practical bilingual recipes based on what you already have in your kitchen.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${hindSiliguri.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !(function() {
                document.documentElement.classList.remove('dark');
              })();
            `,
          }}
        />
        <link rel="icon" href="/favicon.v2.png" type="image/png" sizes="any" />
        <link rel="icon" href="/favicon-16.v2.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96" />
        <link rel="icon" href="/favicon-256.png" type="image/png" sizes="256x256" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.v2.png" />
        <meta name="theme-color" content="#c2410c" />
      </head>
      <body suppressHydrationWarning={true} className="antialiased">
        <MotionProvider>
          <ScrollCaptureProvider>
            <LanguageProvider>
              <MovableLinkButton />
              {children}
              <ChatBot />
              <CookingTracker />
            </LanguageProvider>
          </ScrollCaptureProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

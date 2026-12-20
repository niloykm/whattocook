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

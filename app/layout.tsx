import type { Metadata } from "next";
import { Suspense } from "react";
import SmoothScroll from "@/components/providers/SmoothScroll";
import ScrollReset from "@/components/providers/ScrollReset";
import Header from "@/components/layout/Header";
import Preloader from "@/components/layout/Preloader";
import { site } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import { tweaksBootScript } from "@/lib/tweaks";
import { bootScript } from "@/lib/cardColours";
import "./globals.css";


export const metadata: Metadata = {
  title: `${site.name} | ${site.title}`,
  description: site.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontVariables} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: tweaksBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Suspense fallback={null}>
            <ScrollReset />
          </Suspense>
          <Preloader />
          <Header />
          <main id="main">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}

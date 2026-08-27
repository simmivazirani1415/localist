import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { DemoModalProvider } from "@/components/DemoModal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://kratya.ai"),
  title: {
    default: "Kratya — AI-native customer experience",
    template: "%s · Kratya",
  },
  description: site.description,
  openGraph: {
    title: "Kratya — AI-native customer experience",
    description: site.description,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/*
          Fonts are loaded over a <link> rather than next/font so the build does
          not depend on network access. Stacks degrade to system UI faces.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* The pages-router warning does not apply: this layout wraps every route. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Inter+Tight:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <DemoModalProvider>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </DemoModalProvider>
      </body>
    </html>
  );
}

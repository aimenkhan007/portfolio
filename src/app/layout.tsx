import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile, site } from "@/data/profile";
import Intro from "@/components/Intro";
import Cursor from "@/components/Cursor";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: profile.name,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Plays the intro curtain once per tab session: marks <html data-intro="done"> before first paint on later loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('intro'))document.documentElement.dataset.intro='done';else sessionStorage.setItem('intro','1')}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Intro />
        <div className="progress" aria-hidden="true" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-fg focus:text-canvas focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:px-3 focus:py-2"
        >
          Skip to content
        </a>

        {/* Background: flat canvas, faint grid fading out, grain */}
        <div className="site-bg" aria-hidden="true">
          <div className="site-bg-grid" />
          <div className="site-bg-spot" />
          <div className="site-bg-noise" />
        </div>

        {children}
        <Cursor />
      </body>
    </html>
  );
}

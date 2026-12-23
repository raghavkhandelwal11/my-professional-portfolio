import type { Metadata, Viewport } from "next";
import { Archivo, Literata } from "next/font/google";
import Link from "next/link";
import { Header } from "@/components/header";
import { motionScript } from "@/lib/motion-script";
import { paper } from "@/lib/palette";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans" });
const serif = Literata({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, locale: "en_GB", images: [{ url: "/og.png", width: 1200, height: 630, alt: site.title }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: paper.ground };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <footer className="foot" data-tone="dark">
          <div className="wrap">
            <p>{site.name}. Built with Next.js, plain canvas and Claude Code, one line at a time.</p>
            <p><Link href="/#top">Back to the start</Link></p>
          </div>
        </footer>
      </body>
    </html>
  );
}

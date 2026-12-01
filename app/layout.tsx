import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const siteUrl = "https://yousan-nim.com";
const themeScript = `
  (function () {
    try {
      var theme = localStorage.getItem("yousan-theme") === "light" ? "light" : "dark";
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch (_) {}
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Yousan — Product Engineering Studio",
  description: "An independent software studio building web platforms, mobile products, and AI experiences from strategy to production.",
  keywords: ["software studio", "product engineering", "web development", "AI development", "Bangkok software developer"],
  authors: [{ name: "Pongchanok Nuamteam", url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Yousan — Product Engineering Studio",
    description: "Strategy, design, and engineering for ambitious digital products.",
    url: siteUrl,
    siteName: "Yousan",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Yousan — Product Engineering Studio",
    description: "Strategy, design, and engineering for ambitious digital products.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Yousan",
  url: siteUrl,
  description: "An independent product engineering studio for web, mobile, and AI products.",
  founder: { "@type": "Person", name: "Pongchanok Nuamteam", alternateName: "Yousan Nim" },
  areaServed: "Worldwide",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${sans.variable} ${mono.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}

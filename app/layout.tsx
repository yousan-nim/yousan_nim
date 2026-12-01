import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://yousan-nim.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Yousan — Product Engineering Studio",
    template: "%s | Yousan",
  },
  description:
    "An independent software studio building web platforms, mobile products, and AI experiences from strategy to production.",
  keywords: [
    "software studio",
    "product engineering",
    "web application development",
    "AI development",
    "Next.js developer",
    "Bangkok software developer",
  ],
  authors: [{ name: "Pongchanok Nuamteam", url: siteUrl }],
  creator: "Pongchanok Nuamteam",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Yousan — Product Engineering Studio",
    description: "Strategy, design, and engineering for ambitious digital products.",
    url: siteUrl,
    siteName: "Yousan",
    locale: "en_US",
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
  description:
    "An independent product engineering studio for web, mobile, and AI products.",
  founder: {
    "@type": "Person",
    name: "Pongchanok Nuamteam",
    alternateName: "Yousan Nim",
    jobTitle: "Full-stack Developer & AI Engineer",
  },
  areaServed: "Worldwide",
  sameAs: [
    "https://github.com/yousan-nim",
    "https://www.linkedin.com/in/yousan-nim/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { Header } from "@/components/site/Header";
import { LocalizedSkipLink } from "@/components/site/LocalizedSkipLink";
import { SiteFooter } from "@/components/site/SiteFooter";
import { site } from "@/data/site";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const themeScript = `
  (function () {
    try {
      var theme = localStorage.getItem("yousan-theme") === "light" ? "light" : "dark";
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch (_) {}
  })();
`;
const languageScript = `
  (function () {
    var path = window.location.pathname;
    document.documentElement.lang = path === "/th" || path.indexOf("/th/") === 0 ? "th" : "en";
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Software Consulting & Development in Thailand | Yousan",
    template: "%s | Yousan",
  },
  description: site.description,
  applicationName: site.companyName,
  authors: [{ name: site.founder, url: `${site.url}/about` }],
  creator: site.founder,
  publisher: site.companyName,
  category: "Software consulting and development",
  alternates: { canonical: "/", languages: { en: "/", th: "/th", "x-default": "/" } },
  openGraph: {
    title: "Software Consulting & Development in Thailand | Yousan",
    description: site.description,
    url: site.url,
    siteName: site.companyName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Consulting & Development in Thailand | Yousan",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.companyName,
      alternateName: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      description: site.description,
      email: site.email,
      founder: { "@id": `${site.url}/#founder` },
      areaServed: ["Thailand", "Worldwide"],
      sameAs: [site.linkedin, site.github],
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#founder`,
      name: site.founder,
      alternateName: "Yousan Nim",
      jobTitle: "Founder & Lead Software Engineer",
      url: `${site.url}/about`,
      sameAs: [site.linkedin, site.github],
      worksFor: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.companyName,
      url: site.url,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: ["en", "th"],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${sans.variable} ${mono.variable}`}>
        <JsonLd data={structuredData} />
        <LocalizedSkipLink />
        <Header />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

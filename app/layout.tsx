import type { Metadata, Viewport } from "next";
import { Barlow } from "next/font/google";
import { BackToTop, Footer, Header, ScrollProgress, WhatsAppButton } from "@/components/chrome";
import { CookieNotice } from "@/components/cookie-notice";
import { contactEmail, siteDescription, siteTitle, siteUrl, socials } from "@/lib/site";
import "./globals.css";

const barlow = Barlow({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s – Berry Studio",
  },
  description: siteDescription,
  applicationName: "Berry Studio",
  authors: [{ name: "Berry", url: siteUrl }],
  creator: "Berry Studio",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Berry Studio",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

const studioJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Berry Studio",
      url: siteUrl,
      description: siteDescription,
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      name: "Berry Studio",
      url: siteUrl,
      description: siteDescription,
      slogan: "Websites with a bit of flavor.",
      email: contactEmail,
      image: `${siteUrl}/opengraph-image.png`,
      areaServed: "Worldwide",
      availableLanguage: ["English", "French", "Arabic"],
      sameAs: socials.map((social) => social.href).filter((href) => href.startsWith("https://")),
      contactPoint: {
        "@type": "ContactPoint",
        email: contactEmail,
        contactType: "customer support",
        url: `${siteUrl}/contact`,
        availableLanguage: ["English", "French", "Arabic"],
      },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#E8202A",
};

const themeBoot = `(function(){try{if(localStorage.getItem("bs-theme")==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${barlow.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-base leading-[1.6] text-ink">
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studioJsonLd) }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main" className="min-w-0 max-w-full flex-1">
          {children}
        </main>
        <Footer />
        <aside aria-label="Quick actions">
          <WhatsAppButton />
          <BackToTop />
        </aside>
        <CookieNotice />
      </body>
    </html>
  );
}

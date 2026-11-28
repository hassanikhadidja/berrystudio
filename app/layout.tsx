import type { Metadata, Viewport } from "next";
import { Barlow } from "next/font/google";
import { BackToTop, Footer, Header, ScrollProgress, WhatsAppButton } from "@/components/chrome";
import "./globals.css";

const barlow = Barlow({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: {
    default: "Berry Studio",
    template: "%s – Berry Studio",
  },
  description:
    "Berry Studio builds fast, polished online stores and web apps for local shops and growing brands.",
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
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main" className="min-w-0 max-w-full flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}

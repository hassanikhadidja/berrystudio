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

const themeBoot = `(function(){try{var t=localStorage.getItem("bs-theme");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light")}catch(e){document.documentElement.setAttribute("data-theme","light")}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${barlow.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden bg-bg text-base leading-[1.6] text-ink">
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}

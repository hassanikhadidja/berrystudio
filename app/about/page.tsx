import type { Metadata } from "next";
import Link from "next/link";
import { aboutSheet, mascot } from "@/lib/site";
import { PixelImage, PixelLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Berry is the developer and designer behind Berry Studio, a public web studio for websites, online stores, and web apps.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-[760px] px-[18px] py-10 pb-14">
      <Link href="/" className="mb-6 inline-block text-sm font-bold text-berry-text">
        ← BACK TO HOME
      </Link>
      <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-berry-text uppercase">About</span>
      <h1 className="mb-6 text-[clamp(32px,6vw,48px)]">
        About <span className="text-berry-text">me</span>
      </h1>
      <div className="mb-2.5 grid items-center gap-6 text-center sm:grid-cols-[200px_1fr] sm:text-left">
        <PixelImage
          src={mascot.src}
          alt={mascot.alt}
          width={mascot.width}
          height={mascot.height}
          className="float-y mx-auto h-auto w-[200px]"
          style={{ height: "auto" }}
        />
        <div>
          <p className="mb-3.5">
            Hi, I&apos;m Berry, the developer and designer behind Berry Studio. I build websites
            and apps with React, Next.js, Node.js and MongoDB, and I design the look that goes with
            them: logos, brand identity and mockups.
          </p>
          <p>
            Berry Studio is where code meets pixel art. The strawberry is my avatar on social media,
            and here it is the mascot that guides you through the site.
          </p>
        </div>
      </div>
      <p className="mb-3.5">
        I like projects that feel alive: online stores, AI apps and animated invitations. If you have
        an idea, I will help you turn it into something people enjoy using.
      </p>
      <dl className="card my-6">
        {aboutSheet.map(([label, value], index) => (
          <div
            key={label}
            className={`grid gap-2.5 px-4 py-3 text-[15px] sm:grid-cols-[140px_1fr] ${index ? "border-t border-line" : ""}`}
          >
            <dt className="text-xs font-bold tracking-[0.08em] text-berry-text uppercase">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3.5">
        <PixelLink href="/contact">WORK WITH ME</PixelLink>
        <PixelLink href="/#projects" tone="red">
          SEE MY PROJECTS
        </PixelLink>
      </div>
    </article>
  );
}

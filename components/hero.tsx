"use client";

import { useState } from "react";
import { mascot, mascotLines, marquee } from "@/lib/site";
import { PixelImage, PixelLink } from "@/components/ui";

export function Hero() {
  const [clicks, setClicks] = useState(0);
  const [quote, setQuote] = useState("");
  const [bubble, setBubble] = useState(false);

  function pokeBerry() {
    const next = clicks + 1;
    setClicks(next);
    setQuote(mascotLines[(next - 1) % mascotLines.length]);
    setBubble(true);
    window.setTimeout(() => setBubble(false), 1800);
  }

  return (
    <header className="hero-stage flex flex-1 flex-col" id="top">
      <div className="relative mx-auto flex w-full max-w-[1000px] flex-1 flex-col items-center px-4 pt-6 pb-3 text-center sm:pt-12">
        <p className="status-pill mb-5">
          <span className="status-dot" aria-hidden="true" />
          Open for new projects
        </p>
        <h1 className="mb-4 text-[clamp(34px,9.2vw,56px)] text-white">
          Websites with a bit of
          <br />
          <span className="text-berry-text">flavor</span>.
        </h1>
        <p className="mb-6 max-w-[34rem] text-base leading-relaxed text-[#c5cad3]">
          I&apos;m Berry, a full stack developer. I build fast, polished online stores and web apps
          for local shops and growing brands.
        </p>
        <div className="mb-2 flex flex-wrap items-center justify-center gap-3">
          <PixelLink href="/#projects">See my work</PixelLink>
          <PixelLink href="/contact" tone="red" flat>
            CONTACT
          </PixelLink>
        </div>
        <div className="relative mt-2 flex min-h-0 w-full max-w-[440px] flex-1 items-center justify-center">
          <div
            className={`pointer-events-none absolute top-2 left-1/2 z-[3] -translate-x-1/2 rounded-xl bg-white px-3 py-2 text-sm font-semibold whitespace-nowrap text-[#111] transition ${bubble ? "opacity-100" : "opacity-0"}`}
          >
            {quote}
          </div>
          <button
            type="button"
            onClick={pokeBerry}
            className="mx-auto flex h-full max-h-full w-fit cursor-pointer items-center bg-transparent"
            aria-label="Talk to Berry"
          >
            <PixelImage
              src={mascot.src}
              alt={mascot.alt}
              width={mascot.width}
              height={mascot.height}
              priority
              sizes="(max-width: 480px) 58vw, 228px"
              className="float-y mx-auto block h-auto max-h-[min(100%,300px)] w-auto max-w-[min(228px,58vw)]"
              style={{ height: "auto" }}
            />
          </button>
        </div>
      </div>
    </header>
  );
}

export function Marquee() {
  const line = `${marquee.join("  ·  ")}  ·  `;
  return (
    <div className="marquee">
      <div className="marquee-track">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  );
}

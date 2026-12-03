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
      <div className="relative mx-auto flex w-full max-w-[1100px] flex-1 flex-col items-center px-4 pt-6 pb-3 text-center lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-8 lg:px-6 lg:pt-10 lg:pb-6 lg:text-left">
        <div className="flex w-full max-w-[34rem] flex-col items-center lg:max-w-none lg:items-start">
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
            I build fast, modern websites and online stores that help businesses stand out, look
            professional, and turn visitors into customers.
          </p>
          <div className="mb-2 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <PixelLink href="/#services">See services</PixelLink>
            <PixelLink href="/#projects" tone="red" flat>
              See my work
            </PixelLink>
          </div>
        </div>

        <div className="relative mt-2 flex min-h-0 w-full max-w-[440px] flex-1 items-center justify-center lg:mt-0 lg:max-w-none lg:justify-end">
          <div
            className={`pointer-events-none absolute top-2 left-1/2 z-[3] -translate-x-1/2 rounded-xl bg-white px-3 py-2 text-sm font-semibold whitespace-nowrap text-[#111] transition lg:left-auto lg:right-[18%] lg:translate-x-0 ${bubble ? "opacity-100" : "opacity-0"}`}
          >
            {quote}
          </div>
          <button
            type="button"
            onClick={pokeBerry}
            className="mx-auto flex h-full max-h-full w-fit cursor-pointer items-center bg-transparent lg:mx-0 lg:mr-2"
            aria-label="Talk to Berry"
          >
            <PixelImage
              src={mascot.src}
              alt={mascot.alt}
              width={mascot.width}
              height={mascot.height}
              priority
              sizes="(max-width: 1023px) 58vw, 320px"
              className="float-y mx-auto block h-auto max-h-[min(100%,300px)] w-auto max-w-[min(228px,58vw)] lg:max-h-[min(100%,420px)] lg:max-w-[min(320px,34vw)]"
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

"use client";

import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { createContext, useContext, useState, type ReactNode } from "react";

export function PixelImage({ className = "", alt, ...props }: ImageProps) {
  return <Image {...props} alt={alt} unoptimized className={`pixelated ${className}`} />;
}

export function PixelLink({
  href,
  tone = "blue",
  children,
  external = false,
  flat = false,
}: {
  href: string;
  tone?: "blue" | "red";
  children: ReactNode;
  external?: boolean;
  flat?: boolean;
}) {
  const className = `btn${tone === "red" ? " ghost" : ""}${flat && tone === "red" ? " on-dark" : ""}`;
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

export function Section({
  id,
  level,
  title,
  sub,
  wash,
  children,
}: {
  id: string;
  level: string;
  title: ReactNode;
  sub: string;
  toast?: string;
  wash?: "blue" | "red";
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-3${wash === "red" ? " section-berry" : ""}`}>
      <div className="mx-auto max-w-[1000px] px-[18px]">
        <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-berry uppercase">
          {level}
        </span>
        <h2 className="mb-2 text-[clamp(26px,6.4vw,36px)] [&_em]:text-berry [&_em]:not-italic">
          {title}
        </h2>
        <p className="mb-6 max-w-[40rem] text-mut">{sub}</p>
        {children}
      </div>
    </section>
  );
}

const ChipSelection = createContext<{
  picked: string | null;
  toggle: (item: string) => void;
} | null>(null);

export function ChipSet({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState<string | null>(null);
  const toggle = (item: string) => setPicked((current) => (current === item ? null : item));
  return <ChipSelection.Provider value={{ picked, toggle }}>{children}</ChipSelection.Provider>;
}

export function Chips({ items }: { items: string[] }) {
  const shared = useContext(ChipSelection);
  const [local, setLocal] = useState<string | null>(null);
  const picked = shared ? shared.picked : local;
  const toggle = shared
    ? shared.toggle
    : (item: string) => setLocal((current) => (current === item ? null : item));

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const on = picked === item;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={on}
            className={`chip${on ? " is-on" : ""}`}
            onClick={() => toggle(item)}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}

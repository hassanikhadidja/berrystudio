"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, whatsappUrl } from "@/lib/site";
import { Logo } from "@/components/logo";

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      const target = event.target;
      if (target instanceof Element && target.closest("nav")) return;
      setOpenPath(null);
    }
    document.addEventListener("click", onPointerDown);
    return () => document.removeEventListener("click", onPointerDown);
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="relative mx-auto flex h-16 max-w-[1100px] items-center justify-between gap-4 px-[18px]">
        <Link
          href="/#top"
          className="text-ink"
          aria-label="Berry Studio"
          onClick={(event) => {
            setOpenPath(null);
            if (pathname === "/") {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              window.history.pushState(null, "", "/#top");
            }
          }}
        >
          <Logo className="h-[34px] w-auto" />
        </Link>
        <ul
          className={`${open ? "menu-pop flex" : "hidden"} absolute top-[calc(100%+8px)] right-3 z-50 w-[min(260px,calc(100%-24px))] flex-col rounded-[14px] border border-line bg-card p-2 shadow-[0_16px_40px_#00000022] min-[980px]:static min-[980px]:flex min-[980px]:w-auto min-[980px]:flex-row min-[980px]:items-center min-[980px]:gap-5 min-[980px]:border-0 min-[980px]:bg-transparent min-[980px]:p-0 min-[980px]:shadow-none`}
        >
          {navLinks.map((link) => {
            const onPage = link.href === pathname;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpenPath(null)}
                  className={`nav-link block rounded-lg px-3 py-3 min-[980px]:px-0 min-[980px]:py-0 ${onPage ? "active" : ""}`}
                  style={link.tone === "red" ? { color: "var(--berry-text)" } : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="px-2 py-2 min-[980px]:px-0 min-[980px]:py-0">
            <ThemeToggle />
          </li>
        </ul>
        <button
          type="button"
          className="rounded-[10px] border border-ink px-3 py-1.5 text-lg min-[980px]:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    const value = next ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", value);
    localStorage.setItem("bs-theme", value);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-full border border-line px-3 py-1.5 text-[13px] font-semibold text-ink"
    >
      {dark ? "☀ Light mode" : "☾ Dark mode"}
    </button>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1100px] gap-8 px-[18px] py-10 sm:grid-cols-3">
        <div>
          <Logo className="mb-3 h-8 w-auto text-ink" />
          <p className="text-sm text-mut">Websites with a bit of flavor.</p>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.14em] text-mut uppercase">Explore</p>
          <ul className="grid gap-2 text-sm font-semibold">
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/#projects">Projects</Link>
            </li>
            <li>
              <Link href="/#services">Services</Link>
            </li>
            <li>
              <Link href="/#faq">FAQ</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.14em] text-mut uppercase">Contact</p>
          <ul className="grid gap-2 text-sm font-semibold">
            <li>
              <Link href="/contact">Start a project</Link>
            </li>
            <li>
              <a href={whatsappUrl}>WhatsApp</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-line px-[18px] py-4 text-center text-xs text-mut">
        © 2026 Berry Studio
      </p>
    </footer>
  );
}

export function WhatsAppButton() {
  const pathname = usePathname();
  const onContact = pathname.startsWith("/contact");

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa ${onContact ? "right-3 bottom-[calc(72px+env(safe-area-inset-bottom))]" : "bottom-[calc(16px+env(safe-area-inset-bottom))] left-3"}`}
    >
      WhatsApp
    </a>
  );
}

export function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    function onScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setWidth(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div className="xp" style={{ width: `${width}%` }} />;
}

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 700);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      className="back-top"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}

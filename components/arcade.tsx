"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function Arcade() {
  const [boot, setBoot] = useState<"run" | "out" | "gone">("run");
  const [bar, setBar] = useState(0);
  const [xp, setXp] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const pathname = usePathname();
  const seen = useRef(new Set<string>());

  useEffect(() => {
    const fill = window.setTimeout(() => setBar(100), 30);
    const fade = window.setTimeout(() => setBoot("out"), 1300);
    const done = window.setTimeout(() => setBoot("gone"), 1800);
    return () => {
      window.clearTimeout(fill);
      window.clearTimeout(fade);
      window.clearTimeout(done);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      setXp(max > 0 ? (root.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    let hideToast = 0;
    const show = (message: string) => {
      setToast(message);
      window.clearTimeout(hideToast);
      hideToast = window.setTimeout(() => setToast(null), 2600);
    };

    const onSecret = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) show(detail);
    };
    window.addEventListener("berry-achievement", onSecret);

    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal], [data-toast]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          if (element.hasAttribute("data-reveal")) element.classList.add("is-in");
          const message = element.dataset.toast;
          if (message && !seen.current.has(message)) {
            seen.current.add(message);
            show(message);
          }
        });
      },
      { threshold: 0.28 },
    );
    nodes.forEach((node) => observer.observe(node));

    return () => {
      window.removeEventListener("berry-achievement", onSecret);
      observer.disconnect();
      window.clearTimeout(hideToast);
    };
  }, [pathname]);

  return (
    <>
      <div
        className="pointer-events-none fixed top-0 left-0 z-20 h-[5px] pt-[env(safe-area-inset-top)]"
        style={{
          width: `${xp}%`,
          background: "linear-gradient(90deg,#E8202A,#FFC933,#3FAE3F,#1A7BFF)",
        }}
      />
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-30 max-w-[78vw] border-[3px] border-coin bg-[#0A0A12] px-3.5 py-3 font-pixel text-[9px] leading-[1.6] text-white transition duration-300 ${toast ? "translate-x-0" : "translate-x-[130%]"}`}
      >
        🏆 ACHIEVEMENT UNLOCKED
        <br />
        <span className="text-coin">{toast}</span>
      </div>
      {boot !== "gone" ? (
        <div
          className={`boot-screen fixed inset-0 z-[99] grid place-content-center gap-4 bg-[#0A0A12] text-center font-pixel text-[11px] leading-[1.6] text-term transition-opacity duration-500 ${boot === "out" ? "pointer-events-none opacity-0" : ""}`}
        >
          <span>LOADING BERRY STUDIO...</span>
          <div className="mx-auto h-4 w-[220px] border-[3px] border-term p-0.5">
            <i
              className="block h-full bg-term transition-[width] duration-1000"
              style={{ width: `${bar}%`, transitionTimingFunction: "steps(10, end)" }}
            />
          </div>
          <span className="text-[8px] text-white">PLAYER 1 READY</span>
        </div>
      ) : null}
    </>
  );
}

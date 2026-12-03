"use client";

import { useEffect, useState } from "react";

const storageKey = "bs-notice";

export function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(storageKey)) setShow(true);
    } catch {
      setShow(false);
    }
  }, []);

  function dismiss() {
    try {
      localStorage.setItem(storageKey, "seen");
    } catch {
      // Storage is blocked; the notice simply reappears on the next visit.
    }
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-[calc(16px+env(safe-area-inset-bottom))] left-3 z-[70] w-[min(280px,calc(100vw-24px))] rounded-2xl border border-line bg-[#12141c] p-3.5 text-ink shadow-[0_12px_36px_#00000055]"
    >
      <div className="mb-2.5 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[color-mix(in_srgb,var(--berry)_50%,transparent)] text-berry-text"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12.8 3.2c.3 1.6 1.6 2.9 3.2 3.2.4 2.4 2.2 4.2 4.5 4.8-.2 4.8-4.2 8.6-9.1 8.6-5.1 0-9.2-4.1-9.2-9.2 0-4.8 3.7-8.7 8.4-9.1.5.6 1.4 1.1 2.2 1.7Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="10.5" r="1" fill="currentColor" />
            <circle cx="13.2" cy="13.8" r="1" fill="currentColor" />
            <circle cx="8.2" cy="15.2" r="0.85" fill="currentColor" />
          </svg>
        </span>

        <p className="min-w-0 flex-1 font-mono text-[13px] font-bold tracking-tight text-ink">
          Cookie Consent
        </p>

        <button
          type="button"
          onClick={dismiss}
          aria-label="Close cookie notice"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-mut transition hover:bg-white/5 hover:text-ink"
        >
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <p className="mb-3 text-[12px] leading-snug text-mut">
        No tracking or ad cookies. Only your theme choice is saved on this device. Contact messages go to
        Berry Studio by email.
      </p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={dismiss}
          className="flex-1 rounded-full bg-berry px-3 py-2 text-[12px] font-bold text-white transition hover:brightness-110"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={dismiss}
          className="flex-1 rounded-full border border-line bg-transparent px-3 py-2 text-[12px] font-semibold text-mut transition hover:border-mut hover:text-ink"
        >
          Reject
        </button>
      </div>
    </div>
  );
}

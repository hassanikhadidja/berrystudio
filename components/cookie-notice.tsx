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
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-line bg-card px-[18px] py-3 text-sm text-ink shadow-[0_-8px_24px_#00000033]"
    >
      <div className="mx-auto flex max-w-[1100px] flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-mut">
          This site uses no tracking or advertising cookies. It only saves your light or dark mode choice on
          this device. Messages sent through the contact form are emailed to Berry Studio.
        </p>
        <button type="button" onClick={dismiss} className="btn shrink-0 px-4 py-2 text-sm">
          GOT IT
        </button>
      </div>
    </div>
  );
}

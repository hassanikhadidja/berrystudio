"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { businessTypes } from "@/lib/site";
import { PixelImage, PixelLink } from "@/components/ui";

const emailPattern = /^\S+@\S+\.\S+$/;

export function ContactForm() {
  const params = useSearchParams();
  const presetType = params.get("type") ?? "";
  const idea = params.get("idea") ?? "";
  return <ContactFields key={`${presetType}:${idea}`} presetType={presetType} idea={idea} />;
}

function ContactFields({ presetType, idea }: { presetType: string; idea: string }) {
  const validType = businessTypes.some((item) => item.value === presetType) ? presetType : "";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState(validType);
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState(idea ? `I would like a ${idea}.` : "");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !emailPattern.test(email.trim()) || !business || !message.trim()) {
      setError("> Please fill in your name, a valid email, a business type and a message.");
      return;
    }
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          business,
          budget: budget.trim(),
          message: message.trim(),
        }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setError(data?.error ?? "The message could not be sent. Please try again in a moment.");
        return;
      }
      setSent(true);
    } catch {
      setError("The message could not be sent. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="card border-leaf p-6 text-center">
        <h2 className="mb-3 text-2xl text-leaf">QUEST ACCEPTED!</h2>
        <p className="mb-4 text-[13px]">
          Your message was sent. I&apos;ll reply to the email you gave.
        </p>
        <PixelLink href="/" tone="red">
          BACK TO HOME
        </PixelLink>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <Field label="YOUR NAME *" htmlFor="name">
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          required
          className={inputClass}
        />
      </Field>
      <Field label="YOUR EMAIL *" htmlFor="email">
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          className={inputClass}
        />
      </Field>
      <div className="mb-5">
        <b className="mb-2 block text-xs font-bold tracking-[0.08em] uppercase">Business type *</b>
        <div className="flex flex-wrap gap-2.5">
          {businessTypes.map((item) => (
            <label key={item.value} className="cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="business"
                value={item.value}
                checked={business === item.value}
                onChange={() => setBusiness(item.value)}
              />
              <span className="choice peer-focus-visible:outline-2 peer-focus-visible:outline-berry">
                <PixelImage src={item.icon.src} alt={`${item.label} icon`} width={96} height={96} className="h-6 w-6" />
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>
      <Field label="BUDGET" hint="(optional)" htmlFor="budget">
        <input
          id="budget"
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
          placeholder="e.g. 500 € or $500"
          className={inputClass}
        />
      </Field>
      <Field label="YOUR MESSAGE *" htmlFor="message">
        <textarea
          id="message"
          rows={6}
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="What would you like to build?"
          className={inputClass}
        />
      </Field>
      <p className="mb-2 min-h-[18px] text-xs text-berry-text">{error}</p>
      <button className="btn" type="submit" disabled={sending}>
        {sending ? "SENDING..." : "SEND →"}
      </button>
    </form>
  );
}

const inputClass = "field placeholder:text-mut";

function Field({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-5">
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-bold tracking-[0.08em] uppercase">
        {label} {hint ? <em className="text-[11px] font-semibold tracking-normal text-mut not-italic normal-case">{hint}</em> : null}
      </label>
      {children}
    </div>
  );
}

"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { businessTypes, contactEmail } from "@/lib/site";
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
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !emailPattern.test(email.trim()) || !business || !message.trim()) {
      setError("> Please fill in your name, a valid email, a business type and a message.");
      return;
    }
    setError("");
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nBusiness type: ${business}\nBudget: ${budget.trim() || "not specified"}\n\n${message.trim()}`;
    const subject = `New project: ${business} - ${name.trim()}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="card border-leaf p-6 text-center">
        <h2 className="mb-3 text-2xl text-leaf">QUEST ACCEPTED!</h2>
        <p className="mb-4 text-[13px]">
          Your email app should open with your message ready to send. If it didn&apos;t, write to{" "}
          <b>{contactEmail}</b>.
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
                <PixelImage src={item.icon.src} alt="" width={96} height={96} className="h-6 w-6" />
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
      <p className="mb-2 min-h-[18px] text-xs text-berry">{error}</p>
      <button
        className="btn"
        type="submit"
      >
        SEND →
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

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Start your project",
  description: "Contact Berry Studio about a website, online store, or web app. Email contact@berrystudio.shop.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-[640px] px-[18px] py-10 pb-14">
      <Link href="/" className="mb-6 inline-block text-sm font-bold text-berry-text">
        ← BACK TO HOME
      </Link>
      <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-berry-text uppercase">Contact</span>
      <h1 className="mb-2 text-[clamp(32px,6vw,48px)]">
        Start your <span className="text-berry-text">project</span>
      </h1>
      <p className="mb-6 text-mut">Tell me about it and I&apos;ll get back to you.</p>
      <Suspense fallback={<p className="text-sm font-semibold text-berry-text">Loading...</p>}>
        <ContactForm />
      </Suspense>
    </article>
  );
}

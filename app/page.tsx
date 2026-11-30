import type { Metadata } from "next";
import { HomePage } from "@/components/home";
import { siteDescription } from "@/lib/site";

export const metadata: Metadata = {
  description: siteDescription,
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}

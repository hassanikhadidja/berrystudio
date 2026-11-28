import type { Metadata } from "next";
import { HomePage } from "@/components/home";

export const metadata: Metadata = {
  description:
    "I'm Berry, a full stack developer. I build online stores and React / Next.js apps with a bit of flavor.",
};

export default function Page() {
  return <HomePage />;
}

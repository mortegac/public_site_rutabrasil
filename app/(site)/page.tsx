import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { HOME_LANGUAGES } from "@/lib/locales";

export const metadata: Metadata = { alternates: { canonical: "/", languages: HOME_LANGUAGES } };

export default function Home() {
  return <HomePage />;
}

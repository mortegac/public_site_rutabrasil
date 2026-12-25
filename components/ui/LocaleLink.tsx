"use client";

// <Link> que conserva el locale de la página actual: en /es-cl/... el enlace a /blog va a /es-cl/blog.
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { localHref } from "@/lib/locales";

export default function LocaleLink({ href, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  return <Link {...props} href={typeof href === "string" ? localHref(href, pathname) : href} />;
}

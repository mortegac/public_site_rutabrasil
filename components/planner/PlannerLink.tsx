"use client";

import Link from "@/components/ui/LocaleLink";
import type { ReactNode } from "react";
import { trackPlanner, type PlannerIntent, type PlannerPlacement } from "@/lib/plannerAnalytics";

interface Props {
  href: string;
  placement: PlannerPlacement;
  intent: PlannerIntent;
  destinationId?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onNavigate?: () => void;
}

/** Enlace a RutaPlanner (misma pestaña) que emite planner_cta_click. Rutas internas usan <Link>; la PWA, <a>. */
export default function PlannerLink({ href, placement, intent, destinationId, className, children, ariaLabel, onNavigate }: Props) {
  const onClick = () => {
    trackPlanner({ name: "planner_cta_click", placement, intent, destination_id: destinationId });
    onNavigate?.();
  };
  if (href.startsWith("/")) {
    return <Link href={href} className={className} aria-label={ariaLabel} onClick={onClick}>{children}</Link>;
  }
  return <a href={href} className={className} aria-label={ariaLabel} onClick={onClick}>{children}</a>;
}

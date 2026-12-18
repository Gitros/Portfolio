import { upcoming } from "@/data/journey";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/locales";

/**
 * Stacje trasy projektów: najpierw projekty, potem ten w budowie,
 * a na końcu stacja końcowa z podsumowaniem całej trasy.
 */
export type RouteStop = {
  key: string;
  title: string;
  /** null: stacja jeszcze bez strony (projekt w budowie) */
  href: string | null;
  kind: "project" | "building" | "end";
};

export const SUMMARY_KEY = "summary";

export function summaryHref(locale: Locale) {
  return `/${locale}/projects/${SUMMARY_KEY}`;
}

export function routeStops(locale: Locale): RouteStop[] {
  return [
    ...projects.map((p) => ({
      key: p.id,
      title: p.title,
      href: `/${locale}/projects/${p.id}`,
      kind: "project" as const,
    })),
    { key: "upcoming", title: upcoming.title, href: null, kind: "building" },
    {
      key: SUMMARY_KEY,
      title: locale === "pl" ? "Podsumowanie" : "Summary",
      href: summaryHref(locale),
      kind: "end",
    },
  ];
}

/** Odcinek liny do stacji w budowie i od niej jest przerywany: tor jeszcze nie gotowy. */
export function isDashedSegment(stops: RouteStop[], from: number) {
  return stops[from]?.kind === "building" || stops[from + 1]?.kind === "building";
}

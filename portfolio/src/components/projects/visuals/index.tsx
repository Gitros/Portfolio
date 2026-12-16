import type { ReactNode } from "react";
import type { Locale } from "@/i18n/locales";
import AuditTrail from "./AuditTrail";
import MetaSync from "./MetaSync";
import SplitBill from "./SplitBill";
import StockRace from "./StockRace";

/** Małe schematy zamiast zrzutów ekranu: każdy pokazuje główny mechanizm projektu. */
const visuals: Record<string, (props: { locale: Locale }) => ReactNode> = {
  "restaurant-ordering-app": SplitBill,
  "supplement-store": StockRace,
  activityguard: AuditTrail,
  dbmetatool: MetaSync,
};

export default function ProjectVisual({
  id,
  locale,
}: Readonly<{ id: string; locale: Locale }>) {
  const Visual = visuals[id];
  return Visual ? <Visual locale={locale} /> : null;
}

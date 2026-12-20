"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

/** OrderingApp: jeden stolik, rozliczenie osobno dla każdego gościa (dane przykładowe). */

const guests = [
  { color: "#5b21b6", seat: "left-1/2 top-0 -translate-x-1/2" },
  { color: "#b23a0a", seat: "right-0 top-1/2 -translate-y-1/2" },
  { color: "#0f6b5c", seat: "bottom-0 left-1/2 -translate-x-1/2" },
];

const items = [
  { guest: 0, pl: "Pierogi ruskie", en: "Pierogi", price: 32 },
  { guest: 0, pl: "Lemoniada", en: "Lemonade", price: 14 },
  { guest: 1, pl: "Burger z frytkami", en: "Burger and fries", price: 42 },
  { guest: 2, pl: "Rosół", en: "Chicken soup", price: 18 },
  { guest: 2, pl: "Sernik", en: "Cheesecake", price: 19 },
];

export default function SplitBill({ locale }: Readonly<{ locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  // null = cały stolik
  const [picked, setPicked] = useState<number | null>(1);

  const total = items
    .filter((i) => picked === null || i.guest === picked)
    .reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="flex h-full flex-col justify-between gap-6 bg-[#ff9233] p-6 text-coal sm:p-9">
      <p className="text-base font-bold leading-snug">
        {t(
          "Jeden stolik, kilka rachunków: każdy gość może zapłacić za swoje.",
          "One table, several bills: each guest can pay for their own.",
        )}
      </p>
      <div className="grid flex-1 items-center gap-5 sm:gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* stolik widziany z góry */}
        <div className="relative mx-auto aspect-square w-full max-w-[11.5rem] sm:max-w-[14.375rem]">
          <button
            type="button"
            onClick={() => setPicked(null)}
            aria-pressed={picked === null}
            className="absolute inset-[19%] cursor-pointer rounded-full border-4 border-coal bg-white text-center font-bold leading-tight shadow-[0_10px_0_#d96f12]"
          >
            <span className="display block text-3xl">
              {t("Stolik 4", "Table 4")}
            </span>
            <span className="text-[0.875rem]">
              {t("cały rachunek", "whole bill")}
            </span>
          </button>
          {guests.map((g, i) => (
            <button
              key={g.color}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={picked === i}
              aria-label={t(`Gość ${i + 1}`, `Guest ${i + 1}`)}
              style={{ background: g.color }}
              className={cn(
                "absolute grid h-12 w-12 cursor-pointer place-items-center rounded-2xl border-[3px] border-coal text-xl font-bold text-white",
                picked === i && "ring-4 ring-white",
                g.seat,
              )}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* rachunek */}
        <div
          aria-live="polite"
          className="zigzag mx-auto w-full max-w-[18.75rem] rotate-2 bg-white px-5 pb-8 pt-5 font-mono text-[0.875rem]"
        >
          <ul className="space-y-1.5">
            {items.map((i) => (
              <li
                key={i.pl}
                className={cn(
                  "flex items-center gap-2 transition-opacity",
                  picked !== null && i.guest !== picked && "opacity-35",
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ background: guests[i.guest].color }}
                />
                <span className="min-w-0 flex-1">{i[locale]}</span>
                <span>{i.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t-2 border-dashed border-coal pt-3 text-base font-bold">
            <span>
              {picked === null
                ? t("Razem", "Total")
                : t(`Gość ${picked + 1}`, `Guest ${picked + 1}`)}
            </span>
            <span>{total} zł</span>
          </p>
        </div>
      </div>
      <p className="text-[0.9375rem] font-bold">
        {t(
          "Kliknij gościa, żeby rozliczyć go osobno. Dane przykładowe.",
          "Click a guest to settle their share. Sample data.",
        )}
      </p>
    </div>
  );
}

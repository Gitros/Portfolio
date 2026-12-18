"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

/** Supplement Store: ośmiu klientów naraz zamawia ostatnią sztukę, tak jak w teście integracyjnym. */

const CLIENTS = 8;

export default function StockRace({ locale }: Readonly<{ locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  // run = klucz animacji; przy każdym kliknięciu wygrywa losowy klient
  const [race, setRace] = useState({ run: 0, winner: 2 });

  const raceAgain = () => {
    // przesunięcie o 1..7, więc zawsze wygrywa ktoś inny niż poprzednio
    const shift = 1 + Math.floor(Math.random() * (CLIENTS - 1));
    setRace((r) => ({ run: r.run + 1, winner: (r.winner + shift) % CLIENTS }));
  };

  return (
    <div className="flex h-full flex-col justify-between gap-6 bg-[#5b21b6] p-6 text-white sm:p-9">
      <p className="text-base font-bold leading-snug">
        {t(
          "Wyścig o ostatnią sztukę, jak w teście integracyjnym: 8 klientów zamawia naraz, a na stanie jest 1.",
          "A race for the last item, as in the integration test: 8 customers order at once, with 1 in stock.",
        )}
      </p>
      <ul
        key={race.run}
        className="flex flex-1 flex-col justify-center gap-1.5"
      >
        {Array.from({ length: CLIENTS }, (_, i) => {
          const won = i === race.winner;
          return (
            <li
              key={i}
              className="grid grid-cols-[4.75rem_minmax(0,1fr)_6rem] items-center gap-3 text-[0.9375rem]"
            >
              <span>{t(`Klient ${i + 1}`, `Client ${i + 1}`)}</span>
              <span aria-hidden="true" className="relative h-3.5">
                <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-white/25" />
                <span
                  className={cn(
                    "racer absolute top-0 h-3.5 w-3.5 rounded-full",
                    won ? "bg-[#ff9233]" : "bg-white",
                  )}
                  style={{
                    animationDelay: won ? "0s" : `${60 + ((i * 37) % 90)}ms`,
                  }}
                />
              </span>
              <span
                className={cn(
                  "verdict rounded-md px-2 py-0.5 text-center font-mono text-[0.875rem] font-bold",
                  won ? "bg-[#ff9233] text-coal" : "bg-white/15",
                )}
              >
                {won ? t("kupione", "bought") : "409"}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[34ch] text-[0.9375rem] font-bold">
          {t(
            "Wygrywa jeden, reszta dostaje 409 Conflict. Stan nigdy nie spada poniżej zera.",
            "One wins, the rest get 409 Conflict. Stock never drops below zero.",
          )}
        </p>
        <button
          type="button"
          className="btn cursor-pointer bg-white text-coal hover:bg-[#ff9233]"
          onClick={raceAgain}
        >
          {t("Powtórz wyścig", "Race again")}
        </button>
      </div>
    </div>
  );
}

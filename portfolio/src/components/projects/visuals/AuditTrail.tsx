"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

/** ActivityGuard: log requestu i zdarzenie domenowe spięte tym samym correlationId. */

const pairs = [
  { id: "7f3a", demo: "PING", status: 200, user: "anna" },
  { id: "c21e", demo: "FAIL", status: 500, user: "anna" },
  { id: "90bd", demo: "ADMIN-ONLY", status: 403, user: "marek" },
];

// zdarzenia pokazujemy w innej kolejności niż requesty: łączy je tylko id
const eventOrder = [2, 0, 1];

// wysokość wiersza + odstęp, wspólne dla list i linii między nimi
const ROW = 64;
const STEP = ROW + 8;

export default function AuditTrail({ locale }: Readonly<{ locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const [picked, setPicked] = useState(1);
  const p = pairs[picked];

  const row = (index: number, label: string | number) => (
    <li key={pairs[index].id}>
      <button
        type="button"
        aria-pressed={picked === index}
        onClick={() => setPicked(index)}
        style={{ height: ROW }}
        className={cn(
          "flex w-full cursor-pointer flex-col justify-center border-[3px] border-coal px-3 text-left font-mono text-[0.875rem] leading-snug text-coal transition-colors sm:px-4",
          picked === index ? "bg-[#ff9233]" : "bg-white hover:bg-[#f3edfb]",
        )}
      >
        <span className="font-bold">{label}</span>
        <span>{pairs[index].id}</span>
      </button>
    </li>
  );

  return (
    <div className="flex h-full flex-col justify-between gap-6 bg-[#cdb6f7] p-6 text-coal sm:p-9">
      <p className="text-base font-bold leading-snug">
        {t(
          "Żądanie HTTP (log) i to, co zrobiło w systemie (zdarzenie), łączy wspólne correlationId. Kliknij wiersz.",
          "An HTTP request (log) and what it did in the system (event) share one correlationId. Click a row.",
        )}
      </p>
      <div className="grid flex-1 grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] content-center sm:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)]">
        <p className="pb-3 font-bold">Audit Logs</p>
        <span />
        <p className="pb-3 font-bold">Audit Events</p>

        <ul className="space-y-2">
          {pairs.map((pair, i) => row(i, pair.status))}
        </ul>

        <svg
          aria-hidden="true"
          viewBox={`0 0 100 ${STEP * 3 - 8}`}
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {pairs.map((pair, i) => {
            const y1 = ROW / 2 + i * STEP;
            const y2 = ROW / 2 + eventOrder.indexOf(i) * STEP;
            return (
              <path
                key={pair.id}
                d={`M0 ${y1}C50 ${y1} 50 ${y2} 100 ${y2}`}
                fill="none"
                stroke={picked === i ? "#1c1030" : "#ffffff"}
                strokeWidth={picked === i ? 4 : 2}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        <ul className="space-y-2">
          {eventOrder.map((i) => row(i, pairs[i].demo))}
        </ul>
      </div>

      <p className="text-[0.9375rem] font-bold" aria-live="polite">
        {t(
          `correlationId ${p.id}: ${p.demo}, użytkownik ${p.user}, odpowiedź ${p.status}. Dane przykładowe.`,
          `correlationId ${p.id}: ${p.demo}, user ${p.user}, response ${p.status}. Sample data.`,
        )}
      </p>
    </div>
  );
}

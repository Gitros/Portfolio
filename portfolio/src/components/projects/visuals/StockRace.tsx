"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

/**
 * Supplement Store: ośmiu klientów zamawia ostatnią sztukę, tak jak w teście integracyjnym.
 * Zabezpieczenia da się wyłączyć i zobaczyć, co wtedy zapisze baza.
 */

const CLIENTS = 8;
const LATE = 2;
/** czas przejazdu całej osi; musi zgadzać się z .race-track w globals.css */
const RACE_MS = 2400;

type Mode = "none" | "check" | "xmin";

/** momenty odczytu i zapisu na osi czasu, w procentach jej szerokości */
type Timing = { read: number; write: number };

type Outcome = Timing & {
  seen: number;
  verdict: "bought" | "oversold" | "rejected";
};

const modes: { id: Mode; label: Record<Locale, string> }[] = [
  { id: "none", label: { pl: "Bez ochrony", en: "No protection" } },
  { id: "check", label: { pl: "Sam if", en: "Just an if" } },
  { id: "xmin", label: { pl: "if + xmin", en: "if + xmin" } },
];

/** pierwszy przejazd jest stały, żeby serwer i przeglądarka wyrenderowały to samo */
const firstRun: Timing[] = [
  { read: 14, write: 62 },
  { read: 6, write: 51 },
  { read: 10, write: 40 },
  { read: 58, write: 90 },
  { read: 19, write: 70 },
  { read: 4, write: 56 },
  { read: 53, write: 85 },
  { read: 23, write: 75 },
];

function randomRun(): Timing[] {
  const between = (min: number, max: number) =>
    min + Math.random() * (max - min);
  // większość odczytuje stan przed pierwszym zapisem (najwcześniej 38), spóźnieni już po nim
  const run = Array.from({ length: CLIENTS }, (_, i) =>
    i < LATE
      ? { read: between(52, 62), write: between(84, 93) }
      : { read: between(3, 26), write: between(46, 78) },
  );
  run[LATE].write = between(38, 44);

  for (let i = run.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [run[i], run[j]] = [run[j], run[i]];
  }
  return run;
}

/** Odtwarza odczyty i zapisy po kolei, tak jak zobaczyłaby je baza z jedną sztuką na stanie. */
function simulate(run: Timing[], mode: Mode) {
  let stock = 1;
  let version = 0;
  let sold = 0;
  const seen: { stock: number; version: number }[] = [];
  const verdicts: Outcome["verdict"][] = [];

  const events = run
    .flatMap(({ read, write }, client) => [
      { at: read, client, type: "read" as const },
      { at: write, client, type: "write" as const },
    ])
    .sort((a, b) => a.at - b.at);

  for (const { client, type } of events) {
    if (type === "read") {
      seen[client] = { stock, version };
      continue;
    }
    const mine = seen[client];
    const noStock = mode !== "none" && mine.stock < 1;
    const conflict = mode === "xmin" && mine.version !== version;
    if (noStock || conflict) {
      verdicts[client] = "rejected";
      continue;
    }
    // zapis wartości policzonej z własnego odczytu, stąd zgubione aktualizacje
    stock = mine.stock - 1;
    version++;
    sold++;
    verdicts[client] = sold === 1 ? "bought" : "oversold";
  }

  const clients: Outcome[] = run.map((timing, i) => ({
    ...timing,
    seen: seen[i].stock,
    verdict: verdicts[i],
  }));
  return { clients, stock, sold };
}

export default function StockRace({ locale }: Readonly<{ locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const [mode, setMode] = useState<Mode>("xmin");
  // id = klucz animacji; zmiana trybu puszcza te same czasy, więc wyniki da się porównać
  const [race, setRace] = useState({ id: 0, run: firstRun });

  const { clients, stock, sold } = simulate(race.run, mode);
  const firstWrite = Math.min(...race.run.map((c) => c.write));

  const pickMode = (next: Mode) => {
    setMode(next);
    setRace((r) => ({ ...r, id: r.id + 1 }));
  };
  const raceAgain = () =>
    setRace((r) => ({ id: r.id + 1, run: randomRun() }));

  const verdictLabel = {
    bought: t("kupione", "bought"),
    oversold: t("ponad stan", "oversold"),
    rejected: "409",
  };

  const summary = {
    none: t(
      `Sprzedane: ${sold}, a była 1 sztuka. Stan w bazie: ${stock}.`,
      `Sold: ${sold}, with 1 in stock. Stock in the database: ${stock}.`,
    ),
    check: t(
      `Sprzedane: ${sold}, a stan w bazie to ${stock}, więc wygląda poprawnie. if zatrzymał tylko spóźnionych.`,
      `Sold: ${sold}, yet stock in the database is ${stock}, so it looks fine. The if only stopped latecomers.`,
    ),
    xmin: t(
      `Sprzedane: ${sold}, stan w bazie: ${stock}. Reszta dostaje 409 Conflict.`,
      `Sold: ${sold}, stock in the database: ${stock}. The rest get 409 Conflict.`,
    ),
  }[mode];

  return (
    <div className="flex h-full flex-col justify-between gap-5 bg-[#5b21b6] p-6 text-white sm:p-8">
      <div>
        <p className="text-base font-bold leading-snug">
          {t(
            "8 klientów zamawia ostatnią sztukę. Wyłącz zabezpieczenia i zobacz, ile sklep sprzeda.",
            "8 customers order the last item. Turn off the safeguards and see how many the store sells.",
          )}
        </p>
        <div
          role="group"
          aria-label={t("Zabezpieczenie", "Safeguard")}
          className="mt-3 flex flex-wrap gap-2"
        >
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => pickMode(m.id)}
              className={cn(
                "min-h-11 cursor-pointer border-[3px] border-coal px-3 text-[0.9375rem] font-bold transition-colors",
                mode === m.id
                  ? "bg-white text-coal"
                  : "bg-white/15 hover:bg-white/30",
              )}
            >
              {m.label[locale]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <ul key={race.id} className="flex flex-col">
          {clients.map((c, i) => (
            <li
              key={i}
              className="grid grid-cols-[4.25rem_minmax(0,1fr)_6.25rem] items-center gap-3 text-[0.9375rem] leading-none"
            >
              <span>{t(`Klient ${i + 1}`, `Client ${i + 1}`)}</span>
              <span className="sr-only">
                {t(`odczytany stan: ${c.seen}`, `stock read: ${c.seen}`)}
              </span>
              <span aria-hidden="true" className="relative h-7">
                <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-white/20" />
                <span className="race-track absolute inset-0">
                  {/* pierwszy zapis: kto odczytał stan przed tą linią, widział jeszcze 1 */}
                  <span
                    className="absolute inset-y-0 border-l-2 border-dashed border-[#ff9233]"
                    style={{ left: `${firstWrite}%` }}
                  />
                  <span
                    className="absolute top-1/2 h-1 -translate-y-1/2 bg-white"
                    style={{ left: `${c.read}%`, width: `${c.write - c.read}%` }}
                  />
                  <span
                    className="absolute top-1/2 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-mono text-[0.8125rem] font-bold text-coal"
                    style={{ left: `${c.read}%` }}
                  >
                    {c.seen}
                  </span>
                  <span
                    className={cn(
                      "absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 border-2 border-white",
                      c.verdict === "bought" && "bg-[#ff9233]",
                      c.verdict === "oversold" && "bg-[#b3123c]",
                      c.verdict === "rejected" && "bg-[#5b21b6]",
                    )}
                    style={{ left: `${c.write}%` }}
                  />
                </span>
              </span>
              <span
                className={cn(
                  "verdict rounded-md px-1 py-1 text-center font-mono text-[0.875rem] font-bold",
                  c.verdict === "bought" && "bg-[#ff9233] text-coal",
                  c.verdict === "oversold" && "bg-[#b3123c]",
                  c.verdict === "rejected" && "bg-white/15",
                )}
                style={{ animationDelay: `${(c.write / 100) * RACE_MS}ms` }}
              >
                {verdictLabel[c.verdict]}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[0.875rem] leading-snug text-white/85">
          {t(
            "Kółko: odczytany stan. Kwadrat: próba zapisu. Linia przerywana: pierwszy zapis.",
            "Circle: stock read. Square: write attempt. Dashed line: first write.",
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p
          aria-live="polite"
          className="min-w-[13rem] max-w-[38ch] flex-1 text-[0.9375rem] font-bold leading-snug"
        >
          {/* wynik pojawia się dopiero na mecie */}
          <span
            key={race.id}
            className="verdict block"
            style={{ animationDelay: `${RACE_MS}ms` }}
          >
            {summary}
          </span>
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

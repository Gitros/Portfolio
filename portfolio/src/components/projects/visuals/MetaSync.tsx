"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

/** DbMetaTool: trzy komendy i kierunek, w którym płyną metadane. */

const commands = [
  {
    name: "build-db",
    toDb: true,
    pl: "Buduje nową bazę ze skryptów.",
    en: "Builds a new database from scripts.",
  },
  {
    name: "export-scripts",
    toDb: false,
    pl: "Zapisuje metadane bazy jako skrypty SQL.",
    en: "Saves database metadata as SQL scripts.",
  },
  {
    name: "update-db",
    toDb: true,
    pl: "Aktualizuje bazę i niczego z niej nie usuwa.",
    en: "Updates the database and never deletes from it.",
  },
];

export default function MetaSync({ locale }: Readonly<{ locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const [picked, setPicked] = useState(0);
  const cmd = commands[picked];

  return (
    <div className="flex h-full flex-col justify-between gap-6 bg-[#2d0d63] p-6 text-white sm:p-9">
      <p className="text-base font-bold leading-snug">
        {t(
          "Trzy komendy narzędzia i kierunek, w którym płyną metadane między skryptami a bazą.",
          "The tool's three commands and which way metadata flows between scripts and the database.",
        )}
      </p>
      <div className="grid flex-1 grid-cols-[auto_minmax(2rem,0.7fr)_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_minmax(2.5rem,0.7fr)_minmax(0,1fr)] items-center gap-3 sm:gap-5">
        {/* katalog skryptów */}
        <div className="font-mono text-[0.875rem] leading-8 sm:text-base sm:leading-9">
          <p className="font-bold text-[#ff9233]">scripts/</p>
          <ul className="ml-1.5 border-l-2 border-white/30">
            {["domains", "tables", "procedures"].map((dir) => (
              <li
                key={dir}
                className="flex items-center gap-1.5 before:h-0.5 before:w-2 before:shrink-0 before:bg-white/30 sm:gap-2 sm:before:w-3"
              >
                {dir}
              </li>
            ))}
          </ul>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 120 40"
          className={cn(
            "w-full transition-transform duration-500",
            !cmd.toDb && "-scale-x-100",
          )}
        >
          <path d="M0 14H78V0L120 20L78 40V26H0z" fill="#ff9233" />
        </svg>

        {/* baza */}
        <svg
          viewBox="0 0 150 170"
          role="img"
          aria-label="Firebird 5.0"
          className="mx-auto w-full max-w-[10.625rem]"
        >
          <path d="M0 26V144c0 34 150 34 150 0V26z" fill="#cdb6f7" />
          <path d="M96 26V168c32-3 54-11 54-24V26z" fill="#a987ea" />
          <ellipse cx="75" cy="26" rx="75" ry="25" fill="#f3edfb" />
          <path
            d="M0 66c0 34 150 34 150 0M0 105c0 34 150 34 150 0"
            fill="none"
            stroke="#2d0d63"
            strokeWidth="3"
          />
          <text
            x="75"
            y="32"
            textAnchor="middle"
            fontSize="19"
            fontWeight="700"
            fill="#1c1030"
          >
            .fdb
          </text>
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2 font-mono text-[0.9375rem]">
          {commands.map((c, i) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "min-h-11 cursor-pointer border-[3px] border-coal px-3 font-bold transition-colors",
                picked === i
                  ? "bg-white text-coal"
                  : "bg-white/15 hover:bg-white/30",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[0.9375rem] font-bold" aria-live="polite">
          {cmd[locale]}
        </p>
      </div>
    </div>
  );
}

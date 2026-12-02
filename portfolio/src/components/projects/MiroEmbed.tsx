"use client";

import { useMemo } from "react";

export default function MiroEmbed({
  embedUrl,
  title = "Miro board",
}: {
  embedUrl: string;
  title?: string;
}) {
  // prosta walidacja żeby ktoś nie wstrzyknął ci dziwnych URLi
  const safeUrl = useMemo(() => {
    try {
      const u = new URL(embedUrl);
      if (u.hostname !== "miro.com") return null;
      return u.toString();
    } catch {
      return null;
    }
  }, [embedUrl]);

  if (!safeUrl) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <p className="text-stone-700 dark:text-stone-200">
          Nie udało się załadować osadzenia.
        </p>
      </div>
    );
  }

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          {title}
        </h3>
        <a
          href={safeUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300"
        >
          Otwórz w nowej karcie →
        </a>
      </div>

      {/* 16:9 responsywnie */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800">
        <div className="aspect-video w-full">
          <iframe
            className="h-full w-full"
            src={safeUrl}
            title={title}
            frameBorder="0"
            scrolling="no"
            allow="fullscreen; clipboard-read; clipboard-write"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

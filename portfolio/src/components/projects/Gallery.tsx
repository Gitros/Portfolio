"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

/** Zrzuty z prawdziwej aplikacji; kliknięcie otwiera zrzut w pełnym rozmiarze. */
export default function Gallery({
  gallery,
  locale,
}: Readonly<{ gallery: NonNullable<Project["gallery"]>; locale: Locale }>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const { images, caption } = gallery;
  const shown = images[index];

  return (
    <figure>
      {/* przy trzech zrzutach: duży po lewej, dwa mniejsze jeden pod drugim */}
      <div
        className={cn(
          "grid gap-6",
          images.length === 2 && "md:grid-cols-2",
          images.length === 3 && "grid-cols-2 md:grid-cols-[2fr_1fr]",
        )}
      >
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => {
              setIndex(i);
              dialogRef.current?.showModal();
            }}
            className={cn(
              "cursor-zoom-in overflow-hidden border-4 border-coal bg-panel shadow-[0_0_0_3px_var(--gutter),7px_7px_0_3px_var(--drop)]",
              images.length === 3 &&
                (i === 0
                  ? "col-span-2 md:col-span-1 md:row-span-2"
                  : "relative"),
            )}
          >
            <Image
              src={img.src}
              alt={img.alt[locale]}
              width={img.width}
              height={img.height}
              sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "50vw"}
              className={cn(
                "w-full",
                // wysokość wyznacza duży zrzut, mniejsze wypełniają resztę
                images.length === 3 &&
                  i > 0 &&
                  "md:absolute md:inset-0 md:h-full md:object-cover md:object-top",
              )}
              preload={i === 0}
            />
          </button>
        ))}
      </div>
      <figcaption className="mt-7 text-soft">{caption[locale]}</figcaption>

      <dialog
        ref={dialogRef}
        // klik w tło obok zrzutu też zamyka
        onClick={() => dialogRef.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent p-4 backdrop:bg-[#0e0521]/90"
      >
        <button
          type="button"
          aria-label={locale === "pl" ? "Zamknij" : "Close"}
          className="fixed right-4 top-4 grid h-12 w-12 cursor-pointer place-items-center rounded-xl bg-white text-coal hover:bg-orange"
        >
          <X className="h-6 w-6" />
        </button>
        <Image
          src={shown.src}
          alt={shown.alt[locale]}
          width={shown.width}
          height={shown.height}
          sizes="95vw"
          className="h-auto max-h-[92svh] w-auto max-w-[95vw] cursor-zoom-out rounded-xl"
        />
      </dialog>
    </figure>
  );
}

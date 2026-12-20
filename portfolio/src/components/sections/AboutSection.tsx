import Image from "next/image";
import { aboutContent as c } from "@/data/about";
import type { Locale } from "@/i18n/locales";

export default function AboutSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section
      id="about"
      className="@container mt-24 grid border-y-4 border-coal bg-panel lg:mt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
    >
      {/* lewy margines równa tekst do Containera, a zdjęcie dochodzi do krawędzi ekranu */}
      <div className="px-5 py-16 sm:px-8 lg:py-28 lg:pl-[max(2rem,calc((100cqw-82.5rem)/2+2rem))] lg:pr-16">
        <h2 className="display text-5xl sm:text-6xl lg:text-7xl">
          {c.title[locale]}
        </h2>
        <div className="mt-8 max-w-xl space-y-5 text-lg">
          {c.paragraphs[locale].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-8 max-w-xl text-soft">
          <span className="font-bold text-ink">
            {c.interestsTitle[locale]}:{" "}
          </span>
          {c.interests.map((i) => i.text[locale]).join(", ")}
        </p>
      </div>

      {/* ukośne cięcie kadru: biała ramka, tusz, zdjęcie */}
      <div className="slant relative min-h-[21.25rem] bg-[var(--gutter)] sm:min-h-[28.75rem]">
        <div className="slant absolute inset-0 bg-coal max-lg:top-1.5 lg:left-2">
          <div className="slant absolute inset-0 max-lg:top-1.5 lg:left-2">
            <Image
              src={c.image.src}
              alt={c.image.alt[locale]}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-[58%_50%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import Container from "@/components/layout/Container";
import Image from "next/image";
import { aboutContent } from "@/data/about";
import type { Locale } from "@/i18n/locales";

export default function AboutSection({ locale }: Readonly<{ locale: Locale }>) {
  const c = aboutContent;

  return (
    <section id="about" className="scroll-mt-[84px] py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100">
            {c.title[locale]}
          </h2>
          <p className="mt-3 text-stone-600 dark:text-stone-300">
            {c.subtitle[locale]}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* tekst + zainteresowania */}
          <div className="flex flex-col rounded-3xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                {c.cardTitle[locale]}
              </h3>
            </div>

            <div className="mt-5 space-y-4 leading-relaxed text-stone-600 dark:text-stone-300">
              {c.paragraphs[locale].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                {c.interestsTitle[locale]}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {c.interests.map((tag) => (
                  <span
                    key={tag.text[locale]}
                    className="rounded-lg border border-stone-200 px-3 py-1.5 text-sm font-semibold text-stone-700 dark:border-stone-700 dark:text-stone-200"
                  >
                    {tag.text[locale]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* zdjęcie */}
          <div className="overflow-hidden rounded-3xl border border-stone-200 shadow-sm dark:border-stone-800">
            <Image
              src={c.image.src}
              alt={c.image.alt[locale]}
              width={1400}
              height={900}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

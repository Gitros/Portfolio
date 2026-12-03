import Container from "@/components/layout/Container";
import Image from "next/image";
import { aboutContent, type AboutTag } from "@/data/about";
import type { Locale } from "@/i18n/locales";
import { Code2, Coffee, Gamepad2, Heart, Mountain, Zap } from "lucide-react";

const tagIcon = {
  code: Code2,
  game: Gamepad2,
  mountain: Mountain,
  coffee: Coffee,
} as const;

function toneClasses(tone: AboutTag["tone"]) {
  switch (tone) {
    case "accent":
      return "bg-accent-50 text-accent-700 border-accent-100 dark:bg-accent-500/10 dark:text-accent-300 dark:border-accent-400/30";
    case "rose":
      return "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-400/30";
    case "green":
      return "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-400/30";
    case "amber":
      return "bg-amber-50 text-amber-800 border-amber-100 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-400/30";
  }
}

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
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
                <Heart className="h-5 w-5" />
              </span>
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
              <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
                <Zap className="h-4 w-4 text-accent-600 dark:text-accent-400" />
                {c.interestsTitle[locale]}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {c.interests.map((tag) => {
                  const Icon = tagIcon[tag.icon];
                  return (
                    <span
                      key={tag.text[locale]}
                      className={[
                        "inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-semibold",
                        toneClasses(tag.tone),
                      ].join(" ")}
                    >
                      <Icon className="h-4 w-4" />
                      {tag.text[locale]}
                    </span>
                  );
                })}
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

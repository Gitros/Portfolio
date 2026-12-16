import Link from "next/link";
import Container from "@/components/layout/Container";
import SectionHead from "@/components/layout/SectionHead";
import type { Locale } from "@/i18n/locales";
import {
  certificates,
  education,
  experience,
  type TimelineEntry,
} from "@/data/experience";
import { cn } from "@/lib/cn";

const t = {
  title: { pl: "Doświadczenie", en: "Experience" },
  subtitle: {
    pl: "Gdzie pracuję, czego się nauczyłem i w którą stronę idę.",
    en: "Where I work, what I've learned and where I'm heading.",
  },
  education: { pl: "Edukacja", en: "Education" },
  certificates: {
    pl: "Certyfikaty, stacja po stacji",
    en: "Certificates, stop by stop",
  },
};

export default function ExperienceSection({
  locale,
}: Readonly<{ locale: Locale }>) {
  return (
    <section id="experience" className="pt-24 lg:pt-36">
      <Container>
        <SectionHead title={t.title[locale]} subtitle={t.subtitle[locale]} />

        <div className="mt-12 lg:mt-16">
          {experience.map((e) => (
            <Entry key={e.id} entry={e} locale={locale} />
          ))}
        </div>

        <h3 className="display mt-16 text-4xl sm:text-5xl">
          {t.education[locale]}
        </h3>
        <div className="mt-8">
          {education.map((e) => (
            <Entry key={e.id} entry={e} locale={locale} />
          ))}
        </div>
      </Container>

      <CertificateRoute locale={locale} />
    </section>
  );
}

function Entry({
  entry: e,
  locale,
}: Readonly<{ entry: TimelineEntry; locale: Locale }>) {
  return (
    <article className="grid gap-x-10 gap-y-3 border-t-2 border-line py-8 lg:grid-cols-[200px_minmax(0,4fr)_minmax(0,6fr)] lg:py-10">
      <p className="flex items-start gap-2.5 font-bold">
        {e.current && (
          <span
            aria-hidden="true"
            className="mt-2 h-3 w-3 shrink-0 rounded-full bg-orange"
          />
        )}
        {e.date[locale]}
      </p>

      <div>
        <h4 className="display text-2xl sm:text-3xl">{e.title[locale]}</h4>
        <p className="mt-2 font-bold text-soft">{e.org[locale]}</p>
        {e.note && <p className="text-[15px] text-soft">{e.note[locale]}</p>}
      </div>

      <div>
        <p>{e.description[locale]}</p>
        {e.bullets && (
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-soft marker:text-orange">
            {e.bullets[locale].map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {e.tags && (
          <p className="mt-4 text-[15px] text-soft">
            <span className="font-bold text-ink">Stack: </span>
            {e.tags.join(", ")}
          </p>
        )}
        {e.link && (
          <p className="mt-4">
            <Link href={`/${locale}${e.link.href}`} className="link">
              {e.link.label[locale]}
            </Link>
          </p>
        )}
      </div>
    </article>
  );
}

/** Certyfikaty jako kolejne stacje; odcinek do tego, którego się uczę, jest przerywany. */
function CertificateRoute({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <div className="mt-16 bg-sky py-16 text-white lg:mt-24 lg:py-20">
      <Container>
        <h3 className="display text-4xl sm:text-5xl">
          {t.certificates[locale]}
        </h3>
        <ol className="mt-12 lg:grid lg:grid-cols-4">
          {certificates.map((c, i) => {
            const next = certificates[i + 1];
            return (
              <li
                key={c.id}
                className="relative pb-10 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-12"
              >
                {next && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-3 left-[9px] top-5 border-l-4 border-white lg:bottom-auto lg:left-2.5 lg:right-0 lg:top-2 lg:border-l-0 lg:border-t-4",
                      next.inProgress && "border-dashed border-white/60",
                    )}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-2.5 h-[22px] w-[22px] rounded-full border-4 lg:-top-px",
                    c.inProgress
                      ? "border-white bg-sky"
                      : "border-orange bg-orange",
                  )}
                />
                <p className="display text-4xl xl:text-5xl">{c.code}</p>
                <p className="mt-2 font-bold text-orange">{c.date[locale]}</p>
                <p className="mt-2 max-w-md text-[15px] leading-snug text-white/90">
                  {c.name[locale]}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </div>
  );
}

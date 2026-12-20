import type { ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import SectionHead from "@/components/layout/SectionHead";
import type { Locale } from "@/i18n/locales";
import {
  certificates,
  education,
  experience,
  type Certificate,
  type TimelineEntry,
} from "@/data/experience";
import { cn } from "@/lib/cn";

const t = {
  title: { pl: "Doświadczenie", en: "Experience" },
  subtitle: {
    pl: "Praca i nauka szły u mnie równolegle. Poniżej praca, edukacja i certyfikaty.",
    en: "I've worked and studied in parallel. Below: work, education and certificates.",
  },
  work: { pl: "Praca", en: "Work" },
  education: { pl: "Edukacja", en: "Education" },
  now: { pl: "Dziś", en: "Now" },
  certificates: { pl: "Certyfikaty", en: "Certificates" },
};

/*
  Wiersze osi czasu na desktopie: od góry dziś, 2026, 2023.
  Studia (2023-2027) zajmują dwa wiersze, obok obu prac z tego okresu.
*/
const workRow: Record<string, string> = {
  ideo: "lg:row-start-2",
  piccolo: "lg:row-start-3",
  esports: "lg:row-start-4",
};
const educationRow: Record<string, string> = {
  uni: "lg:row-start-2 lg:row-span-2",
  tech: "lg:row-start-4",
};

export default function ExperienceSection({
  locale,
}: Readonly<{ locale: Locale }>) {
  return (
    <section id="experience" className="pt-20 lg:pt-28">
      <Container>
        <SectionHead title={t.title[locale]} subtitle={t.subtitle[locale]} />

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,1.15fr)_7rem_minmax(0,1fr)] lg:gap-x-8">
          <ColumnTitle className="lg:col-start-1">{t.work[locale]}</ColumnTitle>
          {experience.map((e) => (
            <Entry
              key={e.id}
              entry={e}
              locale={locale}
              className={cn("lg:col-start-1", workRow[e.id])}
              framed={e.current}
            />
          ))}

          <ColumnTitle className="mt-6 lg:col-start-3 lg:row-start-1 lg:mt-0">
            {t.education[locale]}
          </ColumnTitle>
          {education.map((e) => (
            <Entry
              key={e.id}
              entry={e}
              locale={locale}
              className={cn("lg:col-start-3", educationRow[e.id])}
            />
          ))}

          <Station className="lg:row-start-2" label={t.now[locale]} current />
          <Station className="lg:row-start-3" label="2026" />
          <Station className="lg:row-start-4" label="2023" last />
        </div>
      </Container>

      <Certificates locale={locale} />
    </section>
  );
}

function ColumnTitle({
  className,
  children,
}: Readonly<{ className: string; children: ReactNode }>) {
  return (
    <h3 className={cn("display pb-6 text-4xl sm:text-5xl lg:pb-10", className)}>
      {children}
    </h3>
  );
}

/** Odcinek osi czasu między pracą a edukacją (tylko desktop; daty są też we wpisach). */
function Station({
  label,
  className,
  current,
  last,
}: Readonly<{
  label: string;
  className: string;
  current?: boolean;
  last?: boolean;
}>) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative hidden lg:col-start-2 lg:block", className)}
    >
      <span
        className={cn(
          "absolute inset-y-0 left-1/2 w-1 -translate-x-1/2",
          last ? "bg-gradient-to-b from-link to-transparent" : "bg-link",
        )}
      />
      <span
        className={cn(
          "relative mx-auto block w-fit border-[3px] border-coal px-3 py-1.5 text-lg font-bold leading-tight text-coal",
          current ? "bg-orange" : "bg-[#ffe3bf]",
        )}
      >
        {label}
      </span>
    </div>
  );
}

function Entry({
  entry: e,
  locale,
  className,
  framed,
}: Readonly<{
  entry: TimelineEntry;
  locale: Locale;
  className: string;
  framed?: boolean;
}>) {
  return (
    <article className={cn("pb-12 lg:pb-20", className)}>
      {/* studia trwają obok dwóch prac, więc na desktopie wpis jedzie razem ze scrollem */}
      {/* kadr ma tylko obecna praca */}
      <div className={cn("lg:sticky lg:top-28", framed && "frame bg-paper p-5 sm:p-7")}>
        <p className="flex items-center gap-2.5 font-bold text-link">
          {e.current && (
            <span
              aria-hidden="true"
              className="h-3 w-3 shrink-0 rounded-full bg-orange"
            />
          )}
          {e.date[locale]}
        </p>
        <h4 className="display mt-2 text-3xl sm:text-4xl">{e.title[locale]}</h4>
        <p className="mt-2 font-bold">{e.org[locale]}</p>
        {e.note && (
          <p className="text-[0.95rem] text-soft">{e.note[locale]}</p>
        )}

        <p className="mt-4">{e.description[locale]}</p>
        {e.bullets && (
          <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-orange">
            {e.bullets[locale].map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {e.tags && (
          <p className="mt-4 text-[0.95rem] text-soft">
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

function Certificates({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <div className="relative isolate mt-10 border-y-4 border-coal bg-sky py-16 text-white lg:mt-12 lg:py-24">
      <div aria-hidden="true" className="halftone absolute inset-0 -z-10" />
      <Container>
        <h3 className="display text-5xl sm:text-6xl">
          {t.certificates[locale]}
        </h3>
        <ul className="mt-10 grid gap-7 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {certificates.map((c) => (
            <CertificateCard key={c.id} certificate={c} locale={locale} />
          ))}
        </ul>
      </Container>
    </div>
  );
}

function CertificateCard({
  certificate: c,
  locale,
}: Readonly<{ certificate: Certificate; locale: Locale }>) {
  return (
    <li
      className={cn(
        "flex flex-col justify-between gap-8 p-6 sm:p-7",
        c.main && "frame dots-corner bg-orange text-coal sm:col-span-2 lg:col-span-12 lg:flex-row lg:items-end lg:p-10",
        !c.main && "lg:col-span-4",
        !c.main && (c.inProgress ? "border-2 border-dashed border-white/60" : "bg-white text-coal"),
      )}
    >
      <p
        className={cn(
          "display",
          c.main ? "text-7xl sm:text-8xl lg:text-9xl" : "text-5xl",
        )}
      >
        {c.code}
      </p>
      <div className={cn(c.main && "lg:max-w-md lg:text-right")}>
        <p className={cn("text-balance font-bold leading-snug", c.main ? "text-lg sm:text-xl" : "text-[0.9375rem]")}>
          {c.name[locale]}
        </p>
        <p className="mt-2">{c.date[locale]}</p>
      </div>
    </li>
  );
}

import Container from "@/components/layout/Container";
import type { Locale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { contact } from "@/data/contact";
import { getCvHref } from "@/lib/site";
import { ArrowDown, Download } from "lucide-react";
import Image from "next/image";
import Skyline from "./Skyline";

export default function Hero({ locale }: Readonly<{ locale: Locale }>) {
  const m = getMessages(locale).hero;
  const cvHref = getCvHref(locale);

  return (
    <section
      id="start"
      className="relative isolate overflow-hidden bg-sky text-white lg:min-h-[min(calc(100svh-5rem),60rem)]"
    >
      <Clouds />
      <Skyline className="absolute inset-x-0 bottom-0 -z-10 h-[14.375rem] w-full lg:h-[18.75rem]" />

      <Container className="grid gap-x-12 lg:min-h-[inherit] lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,27.5rem)]">
        <div className="relative z-10 pt-10 sm:pt-16 lg:pb-40 lg:pt-36">
          {/* pierwsze zdanie (powitanie) w osobnej linii, reszta pod nim */}
          <h1 className="display max-w-[15ch] text-[clamp(2.6rem,6vw,5.25rem)]">
            {m.title.split(/(?<=\.) /).map((part, i) => (
              <span key={part} className={i > 0 ? "block" : undefined}>
                {i > 0 && " "}
                {part}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-white/90 sm:text-xl">
            {m.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
            <div className="flex flex-wrap gap-3.5">
              <a href="#projects" className="btn-orange">
                {m.ctaProjects}
                <ArrowDown className="h-5 w-5" />
              </a>
              {cvHref && (
                <a href={cvHref} download className="btn-sky">
                  <Download className="h-5 w-5" />
                  {m.ctaCv}
                </a>
              )}
            </div>

            <p className="flex flex-wrap gap-x-6 text-base font-bold">
              {[
                ["GitHub", contact.githubUrl],
                ["LinkedIn", contact.linkedinUrl],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 underline decoration-orange decoration-2 underline-offset-4 hover:decoration-4"
                >
                  {label}
                </a>
              ))}
            </p>
          </div>
        </div>

        <div className="relative mx-auto mt-16 w-full max-w-[20.625rem] pb-28 sm:max-w-[23.75rem] lg:mt-14 lg:max-w-none lg:pb-0">
          <div className="rope">
            <SmallCabin className="left-[calc(50%-20rem)] hidden lg:block" />
            <SmallCabin className="left-[calc(50%+18.75rem)]" />
          </div>

          <div className="gondola relative">
            {/* zaczep i ramię */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 76"
              className="relative mx-auto -mb-px block h-[4.75rem] w-[7.5rem]"
            >
              <rect x="32" y="-8" width="56" height="18" rx="6" fill="#1c1030" />
              <path d="M60 4v44" stroke="#1c1030" strokeWidth="12" />
              <path d="M18 76L46 44H74L102 76z" fill="#1c1030" />
            </svg>

            <div className="overflow-hidden rounded-[3.5rem] rounded-b-[4.5rem] border-[0.75rem] border-coal bg-coal">
              <Image
                src="/images/hero-london.webp"
                alt="Jakub Owczarek"
                width={1400}
                height={1463}
                sizes="(min-width: 1024px) 440px, 380px"
                quality={90}
                className="aspect-[10/11] w-full rounded-t-[2.625rem] object-cover object-[56%_22%]"
                priority
              />
              {/* dolny pas wagonika */}
              <div className="h-14 border-t-[0.625rem] border-coal bg-orange" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SmallCabin({ className }: Readonly<{ className: string }>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 54"
      className={`absolute top-0 h-[3.375rem] w-11 origin-top rotate-[4deg] ${className}`}
    >
      <path d="M22 0v16" stroke="#1c1030" strokeWidth="4" />
      <rect y="14" width="44" height="40" rx="12" fill="#1c1030" />
      <path d="M6 26a7 7 0 0 1 7-7h7v18H6zM24 19h7a7 7 0 0 1 7 7v11H24z" fill="#d9c6fb" />
      <path d="M6 41h32v1a7 7 0 0 1-7 7H13a7 7 0 0 1-7-7z" fill="var(--orange)" />
    </svg>
  );
}

function Clouds() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 620"
      preserveAspectRatio="xMaxYMin slice"
      className="clouds absolute inset-y-0 -left-16 -right-16 -z-10 h-[38.75rem] w-[calc(100%+8rem)]"
      fill="var(--cloud)"
    >
      <path d="M980 250a52 52 0 0 1 24-98a92 92 0 0 1 170-34a74 74 0 0 1 128 22a56 56 0 0 1 20 110z" />
      <path d="M1330 470a44 44 0 0 1 12-86a78 78 0 0 1 146-22a64 64 0 0 1 112 30V470z" />
      <path d="M470 470a36 36 0 0 1 14-70a60 60 0 0 1 112-18a48 48 0 0 1 80 18a36 36 0 0 1 10 70z" />
    </svg>
  );
}

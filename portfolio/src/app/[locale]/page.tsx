import Container from "@/components/layout/Container";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import type { Locale } from "@/i18n/locales";
import { isLocale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { getCvHref } from "@/lib/site";
import { Download, GithubIcon, Linkedin, MailIcon } from "lucide-react";
import Image from "next/image";

export default async function Home({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale: localeParam } = await params;

  const locale: Locale = isLocale(localeParam) ? (localeParam as Locale) : "pl";

  const m = getMessages(locale);
  const cvHref = getCvHref(locale);

  return (
    <main>
      {/* HERO */}
      {/* na desktopie hero wypełnia ekran (minus navbar) */}
      <section className="relative flex overflow-hidden pt-10 pb-14 md:min-h-[calc(100svh-4rem)] md:items-center md:py-10">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2">
            <div className="h-130 w-225 rounded-full blur-3xl bg-linear-to-r from-accent-200/60 via-indigo-200/40 to-sky-100/40 dark:from-accent-500/20 dark:via-indigo-500/10 dark:to-sky-500/10 gradient-float" />
          </div>
        </div>

        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            {/* LEFT */}
            <div className="flex flex-col justify-center">
              <div>
                <span className="inline-flex items-center rounded-full border border-accent-100 bg-accent-50 px-3 py-1 text-sm font-semibold text-accent-700 dark:border-accent-400/30 dark:bg-accent-500/10 dark:text-accent-300">
                  {m.hero.badge}
                </span>

                <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 lg:text-6xl">
                  {m.hero.title1}{" "}
                  <span className="text-accent-600 dark:text-accent-400">
                    {m.hero.title2}
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-lg leading-relaxed muted">
                  {m.hero.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href="#projects" className="btn-primary">
                    {m.hero.ctaProjects} →
                  </a>
                  {cvHref && (
                    <a
                      href={cvHref}
                      download
                      className="btn-ghost inline-flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      {m.hero.ctaCv}
                    </a>
                  )}
                </div>

                {/* social icons UNDER CTA */}
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href="https://github.com/Gitros"
                    target="_blank"
                    aria-label="GitHub"
                    className="h-10 w-10 rounded-full border border-zinc-200 bg-white/70 grid place-items-center hover:border-accent-200 hover:text-accent-700 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-accent-400 dark:hover:text-accent-300"
                  >
                    <GithubIcon className="h-5 w-5" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/jakub-owczarek47/"
                    target="_blank"
                    aria-label="LinkedIn"
                    className="h-10 w-10 rounded-full border border-zinc-200 bg-white/70 grid place-items-center hover:border-accent-200 hover:text-accent-700 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-accent-400 dark:hover:text-accent-300"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>

                  <a
                    href="mailto:jakubowczarek882@gmail.com"
                    aria-label="Email"
                    className="h-10 w-10 rounded-full border border-zinc-200 bg-white/70 grid place-items-center hover:border-accent-200 hover:text-accent-700 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-accent-400 dark:hover:text-accent-300"
                  >
                    <MailIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative">
              <div className="absolute -inset-10 -z-10 rounded-[2rem] bg-accent-200/50 blur-2xl dark:bg-accent-500/10" />

              <div className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <Image
                  src="/images/hero-london-v2.webp"
                  alt="Jakub Owczarek"
                  width={1020}
                  height={1140}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={90}
                  className="h-[420px] w-full object-cover object-[90%_30%] sm:h-[520px] md:h-[min(640px,calc(100svh-9rem))] md:min-h-[440px]"
                  priority
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ProjectsSection locale={locale} />

      <ExperienceSection locale={locale} />

      <SkillsSection locale={locale} />

      <AboutSection locale={locale} />

      <ContactSection locale={locale} />
    </main>
  );
}

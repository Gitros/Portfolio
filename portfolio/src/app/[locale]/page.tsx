import Container from "@/components/layout/Container";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import EducationSection from "@/components/sections/EducationSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import type { Locale } from "@/i18n/locales";
import { isLocale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { GithubIcon, Linkedin, Mail, MailIcon } from "lucide-react";
import Image from "next/image";

export default async function Home({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale: localeParam } = await params;

  const locale: Locale = isLocale(localeParam) ? (localeParam as Locale) : "pl";

  const m = getMessages(locale);

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-12 md:pb-20">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2">
            <div className="h-130 w-225 rounded-full blur-3xl bg-linear-to-r from-accent-200/60 via-orange-200/40 to-amber-100/40 dark:from-accent-500/20 dark:via-orange-500/10 dark:to-amber-500/10 gradient-float" />
          </div>
        </div>

        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            {/* LEFT */}
            <div className="flex flex-col justify-center">
              <div>
                <span className="inline-flex items-center rounded-full border border-accent-100 bg-accent-50 px-3 py-1 text-sm font-semibold text-accent-700 dark:border-accent-400/30 dark:bg-accent-500/10 dark:text-accent-300">
                  👋 {m.hero.badge}
                </span>

                <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100 lg:text-6xl">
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
                </div>

                {/* social icons UNDER CTA */}
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href="https://github.com/Gitros"
                    target="_blank"
                    aria-label="GitHub"
                    className="h-10 w-10 rounded-full border border-stone-200 bg-white/70 grid place-items-center hover:border-accent-200 hover:text-accent-700 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-100 dark:hover:border-accent-400 dark:hover:text-accent-300"
                  >
                    <GithubIcon className="h-5 w-5" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/jakub-owczarek47/"
                    target="_blank"
                    aria-label="LinkedIn"
                    className="h-10 w-10 rounded-full border border-stone-200 bg-white/70 grid place-items-center hover:border-accent-200 hover:text-accent-700 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-100 dark:hover:border-accent-400 dark:hover:text-accent-300"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>

                  <a
                    href="mailto:jakubowczarek882@gmail.com"
                    aria-label="Email"
                    className="h-10 w-10 rounded-full border border-stone-200 bg-white/70 grid place-items-center hover:border-accent-200 hover:text-accent-700 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-100 dark:hover:border-accent-400 dark:hover:text-accent-300"
                  >
                    <MailIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative">
              <div className="absolute -inset-10 -z-10 rounded-[2rem] bg-accent-200/50 blur-2xl dark:bg-accent-500/10" />

              <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
                <Image
                  src="/images/hero.webp"
                  alt="Jakub Owczarek"
                  width={1300}
                  height={1494}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={90}
                  className="h-[420px] w-full object-cover sm:h-[520px] md:h-[600px] lg:h-[640px]"
                  priority
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* PLACEHOLDERS pod sekcje jak w Figmie */}
      <ProjectsSection locale={locale} />

      <SkillsSection locale={locale} />

      <EducationSection locale={locale} />

      <AboutSection locale={locale === "pl" ? "pl" : "en"} />

      <ContactSection locale={locale} />
    </main>
  );
}

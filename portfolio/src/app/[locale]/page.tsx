import HomeScrollRestore from "@/components/helpers/HomeScrollRestore";
import Hero from "@/components/hero/Hero";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import type { Locale } from "@/i18n/locales";
import { isLocale } from "@/i18n/locales";

export default async function Home({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "pl";

  return (
    <main>
      <HomeScrollRestore />
      <Hero locale={locale} />
      <ExperienceSection locale={locale} />
      <ProjectsSection locale={locale} />
      <SkillsSection locale={locale} />
      <AboutSection locale={locale} />
      <ContactSection locale={locale} />
    </main>
  );
}

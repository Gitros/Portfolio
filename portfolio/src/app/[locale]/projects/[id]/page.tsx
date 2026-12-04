import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { localeAlternates, ogImage, siteName } from "@/lib/site";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/locales";
import { isLocale } from "@/i18n/locales";
import Container from "@/components/layout/Container";
import ProjectDetails from "@/components/projects/ProjectDetails";
import BackButton from "@/components/buttons/BackButton";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, id } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pl";
  const project = projects.find((p) => p.id === id);
  if (!project) return {};

  const description = project.short[locale];
  const images = project.image ? [project.image] : [ogImage];

  return {
    title: project.title,
    description,
    alternates: localeAlternates(`/projects/${id}`, locale),
    openGraph: {
      type: "article",
      siteName,
      title: `${project.title} | ${siteName}`,
      description,
      url: `/${locale}/projects/${id}`,
      locale: locale === "pl" ? "pl_PL" : "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteName}`,
      description,
      images: [project.image ?? ogImage.url],
    },
  };
}

export default async function ProjectPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string; id: string }>;
}>) {
  const { locale: rawLocale, id } = await params;
  const locale: Locale = isLocale(rawLocale) ? (rawLocale as Locale) : "pl";

  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <main className="py-16">
      <Container>
        <BackButton
          label={locale === "pl" ? "Wróć do projektów" : "Back to projects"}
        />

        <ProjectDetails project={project} locale={locale} />
      </Container>
    </main>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/layout/Container";
import type { Project } from "@/data/projects";
import { readingMinutes, type ProjectStory, type StoryBlock } from "@/data/story";
import type { Locale } from "@/i18n/locales";
import CodeBlock from "./article/CodeBlock";
import ReadingProgress from "./article/ReadingProgress";
import RichText from "./article/RichText";
import Toc from "./article/Toc";
import Gallery from "./Gallery";
import ProjectRoute from "./ProjectRoute";
import RouteRail from "./route/RouteRail";

/** Podstrona projektu jako wpis: nagłówek z tezą, tekst w wąskiej kolumnie, spis treści z boku. */
export default function ProjectArticle({
  project,
  story,
  locale,
}: Readonly<{ project: Project; story: ProjectStory; locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const minutes = readingMinutes(story, locale);

  const links = [
    { label: "GitHub", href: project.links.github },
    { label: "Demo", href: project.links.demo },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  const toc = story.sections.map((s) => ({ id: s.id, label: s.title[locale] }));

  const sidebarInfo = (
    <>
      <div>
        <p className="text-sm font-bold uppercase tracking-wider text-soft">Stack</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li
              key={s}
              className="border-2 border-ink px-2.5 py-1 text-[0.875rem] font-bold leading-tight"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
      {links.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="link">
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </>
  );

  return (
    <article>
      <ReadingProgress targetId="story" />

      <header className="relative isolate border-b-4 border-coal bg-sky pb-14 pt-8 text-white lg:pb-20 lg:pt-12">
        <div aria-hidden="true" className="halftone absolute inset-0 -z-10" />
        <Container>
          <Link
            href={`/${locale}#project-${project.id}`}
            className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-orange"
          >
            <ArrowLeft className="h-5 w-5" />
            {t("Wszystkie projekty", "All projects")}
          </Link>

          <p className="caption mt-8">
            {project.title}
          </p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(2.5rem,6.5vw,5.25rem)]">
            {story.headline[locale]}
          </h1>
          <p className="mt-6 max-w-3xl text-xl text-white/90">{story.lede[locale]}</p>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-white/85">
            <Meta label={t("Rok", "Year")} value={story.year} />
            <Meta label={t("Rola", "Role")} value={story.role[locale]} />
            <Meta
              label={t("Czytanie", "Reading")}
              value={t(`${minutes} min`, `${minutes} min read`)}
            />
          </dl>
        </Container>
      </header>

      <Container className="pt-12 lg:pt-16">
        {/* szeroki ekran: lina trasy po lewej, tekst, spis treści po prawej */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] xl:grid-cols-[10.5rem_minmax(0,1fr)_15rem] xl:gap-14 2xl:grid-cols-[11.5rem_minmax(0,1fr)_16rem]">
          <aside className="hidden xl:block">
            <div className="sticky top-28">
              <RouteRail currentKey={project.id} locale={locale} />
            </div>
          </aside>

          <div id="story" className="min-w-0 max-w-[43rem] text-[1.1875rem] leading-[1.75]">
            {story.sections.map((section, i) => (
              <section key={section.id} id={section.id} className="mt-16 first:mt-0">
                <p className="w-fit border-[3px] border-coal bg-orange px-2 font-mono text-[0.875rem] font-bold leading-relaxed text-coal">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="display mt-3 text-[clamp(1.875rem,3.5vw,2.5rem)]">
                  {section.title[locale]}
                </h2>
                <div className="mt-5">
                  {section.blocks.map((block, j) => (
                    <Block key={j} block={block} project={project} locale={locale} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-10">
              <Toc title={t("W tym wpisie", "In this post")} items={toc} />
              {sidebarInfo}
            </div>
          </aside>

          {/* na telefonie stack i linki pod tekstem */}
          <div className="space-y-8 border-t-2 border-line pt-10 lg:hidden">{sidebarInfo}</div>
        </div>
      </Container>

      <ProjectRoute currentId={project.id} locale={locale} />
    </article>
  );
}

function Meta({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="text-sm uppercase tracking-wider text-white/60">{label}</dt>
      <dd className="font-bold">{value}</dd>
    </div>
  );
}

function Block({
  block,
  project,
  locale,
}: Readonly<{ block: StoryBlock; project: Project; locale: Locale }>) {
  switch (block.type) {
    case "p":
      return (
        <p className="mt-5 first:mt-0">
          <RichText text={block.text[locale]} />
        </p>
      );
    case "quote":
      return (
        <blockquote className="frame my-12 bg-[#ffe3bf] px-6 py-5 text-[1.375rem] font-bold leading-snug text-coal sm:px-8 sm:py-6 sm:text-[1.625rem]">
          <RichText text={block.text[locale]} />
        </blockquote>
      );
    case "list":
      return (
        <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-orange">
          {block.items[locale].map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "code":
      return <CodeBlock block={block} locale={locale} />;
    case "gallery":
      return project.gallery ? (
        <div className="my-10 text-[1.0625rem] leading-normal lg:-mx-6">
          <Gallery gallery={project.gallery} locale={locale} />
        </div>
      ) : null;
  }
}
